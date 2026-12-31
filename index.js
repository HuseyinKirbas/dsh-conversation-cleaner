/**
 * Host half of the conversation cleaner bundle.
 *
 * `workspaceRegistry.deleteSession` already implements permanent Session
 * deletion, but the shipped Workspace Controller exposes no Remote endpoint
 * for it. This plain Service binds that operation to the Gateway's source
 * marker protocol so the Client half can call it as
 * `ctx.remote.conversationCleaner.deleteSession(sessionId)`.
 */

const SERVICE_KEY = 'conversationCleaner'
const NAMESPACE = 'conversationCleaner'
const REMOTE_METHOD_DESCRIPTOR = '@deepseek-ai/dsh-typert-protocol/remote-methods'
const CORDIS_EFFECT = Symbol.for('cordis.effect')
const CORDIS_ROOT = Symbol.for('cordis.root')

/** Every live Cordis fiber reachable from this plugin's context. */
function reachableFibers(ctx) {
  const fibers = []
  const seen = new Set()
  const add = (fiber) => {
    if (fiber !== undefined && fiber !== null && !seen.has(fiber)) {
      seen.add(fiber)
      fibers.push(fiber)
    }
  }
  add(ctx.fiber)
  const root = ctx[CORDIS_ROOT] ?? ctx
  add(root.fiber)
  const registry = ctx.registry ?? root.registry
  if (registry !== undefined && typeof registry.values === 'function') {
    for (const runtime of registry.values()) {
      const set = runtime?.fibers
      if (set === undefined || set === null || typeof set[Symbol.iterator] !== 'function') continue
      for (const fiber of set) add(fiber)
    }
  }
  return fibers
}

/**
 * Dispose one live Agent through the exact `agentLoop.lifecycle(<id>)` effect
 * that owns it. The AgentLoop factory keeps its AgentHandle private, and the
 * shipped workspace/session-stop listener only cancels turns, so the active
 * Session writer stays open; disposing this effect runs the same teardown as
 * AgentHandle.dispose() (cancel, scope unwind, data.close, registry detach).
 */
async function disposeLiveAgent(ctx, sessionId) {
  const label = `agentLoop.lifecycle(${sessionId})`
  const disposers = []
  for (const fiber of reachableFibers(ctx)) {
    const list = fiber?._disposables
    if (list === undefined || list === null || typeof list[Symbol.iterator] !== 'function') continue
    for (const disposer of list) {
      if (typeof disposer !== 'function') continue
      const meta = disposer[CORDIS_EFFECT]
      if (meta !== undefined && meta !== null && meta.label === label) disposers.push(disposer)
    }
  }
  for (const dispose of disposers) await dispose()
  return disposers.length > 0
}

/** Live Agents belonging to a Session's subagent/side deletion tree. */
function matchingLiveAgentIds(ctx, rootId) {
  const agents = ctx.get('agents')?.list() ?? []
  const headers = new Map()
  for (const agent of agents) {
    const header = agent.session?.header
    if (header !== undefined) headers.set(agent.id, header)
  }
  const sessions = ctx.get('sessions')
  const headerOf = (id) => headers.get(id) ?? sessions?.get(id)?.header
  const included = []
  for (const agent of agents) {
    if (agent.id === rootId) {
      included.push(agent.id)
      continue
    }
    let current = agent.id
    let guard = 0
    let belongs = false
    while (current !== rootId && guard < 1000) {
      guard += 1
      const header = headerOf(current)
      if (header === undefined) break
      if (header.origin !== 'subagent' && header.origin !== 'side') break
      if (header.parentSession === undefined) break
      current = header.parentSession
      if (current === rootId) belongs = true
    }
    if (belongs) included.push(agent.id)
  }
  return included
}

/**
 * Close a write handle whose Agent is already gone. A superseded blank
 * creation can leave such an orphan writer behind; the JSONL tracker exposes
 * the handle, and no live Agent means closing it is safe.
 */
async function releaseOrphanWriter(ctx, sessionId) {
  if (ctx.get('agents')?.get(sessionId) !== undefined) return false
  const tracker = ctx.get('sessionPersistence')?.tracker
  const writers = tracker?.writers
  if (writers === undefined || writers === null || typeof writers.get !== 'function') return false
  const handle = writers.get(sessionId)
  if (handle === undefined || handle === null || typeof handle.close !== 'function') return false
  try {
    await handle.close()
    return true
  } catch {
    return false
  }
}

class ConversationCleaner {
  constructor(ctx) {
    this.ctx = ctx
  }

  /**
   * Permanently delete one Session and its subagent/side descendants.
   * @param {string} sessionId
   * @returns {Promise<{ deletedSessionIds: string[] }>}
   */
  async deleteSession(sessionId) {
    const registry = this.ctx.get('workspaceRegistry')
    if (registry === undefined) throw new Error('workspaceRegistry service is unavailable')
    // Release the live Agents of the root and its deletable descendants first.
    // This mirrors AgentHandle.dispose() and frees the active Session writers
    // that the deletion reservation must claim.
    for (const liveId of matchingLiveAgentIds(this.ctx, sessionId)) {
      await disposeLiveAgent(this.ctx, liveId)
    }
    await releaseOrphanWriter(this.ctx, sessionId)
    let deleted
    let attempt = 0
    while (deleted === undefined) {
      try {
        deleted = await registry.deleteSession(sessionId)
      } catch (error) {
        attempt += 1
        const match = error instanceof Error && error.message.includes('active write handle')
          ? /session "([^"]+)"/.exec(error.message)
          : null
        if (attempt > 3 || match === null) throw error
        const stuckId = match[1]
        if (this.ctx.get('agents')?.get(stuckId) !== undefined) {
          await disposeLiveAgent(this.ctx, stuckId)
        }
        await releaseOrphanWriter(this.ctx, stuckId)
      }
    }
    return { deletedSessionIds: Array.from(deleted) }
  }
}

// Source-mode Gateway discovery reads the versioned marker directly from the
// Service prototype, then derives the wire signature from the method's source.
// No decorator transform is needed in this plain JavaScript package.
Object.defineProperty(ConversationCleaner.prototype, REMOTE_METHOD_DESCRIPTOR, {
  configurable: true,
  value: Object.freeze({
    version: 1,
    methods: Object.freeze([
      Object.freeze({
        method: 'deleteSession',
        invocation: Object.freeze({ kind: 'direct' }),
      }),
    ]),
  }),
})

export const inject = ['workspaceRegistry']

export function apply(ctx) {
  const cleaner = new ConversationCleaner(ctx)
  cleaner.typertRemote = Object.freeze({
    service: cleaner,
    serviceKey: SERVICE_KEY,
    namespace: NAMESPACE,
  })
  ctx.provide(SERVICE_KEY, cleaner)
}
