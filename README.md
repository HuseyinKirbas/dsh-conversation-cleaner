# DSH Conversation Cleaner

![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-0.4.0--rc.2-4b78a8)
![License](https://img.shields.io/github/license/HuseyinKirbas/dsh-conversation-cleaner)
![Release](https://img.shields.io/github/v/release/HuseyinKirbas/dsh-conversation-cleaner)

Permanently delete conversations from the **DeepSeek Harness (DSH)** sidebar — one at a time or in bulk — with a clean interface that follows the language selected in DSH.

## Features

- **Trash button on every non-empty conversation row** — appears on hover and asks for confirmation before deleting.
- **Row menu action** — `Delete conversation permanently` in the `…` menu, useful on touch devices.
- **Bulk cleanup dialog** — open **Clean up old conversations** at the bottom of the sidebar, then select conversations individually, select all, select everything older than 30 days, or clear the selection.
- **Empty drafts included** — blank conversations that have no messages yet can be removed from the bulk dialog.
- **Safe confirmation** — clearly states that deletion is permanent and that files in the working folder are not touched.
- **Automatic replacement** — if the currently open conversation is deleted, a new conversation opens in the same workspace.
- **Follows DSH language** — English, Chinese (Simplified), Japanese, Spanish, French, German, Russian, Portuguese, and Turkish are built in.
- **No dependencies, no build step, no network access** — one small local DSH bundle.

## Requirements

- DeepSeek Harness `0.4.0-rc.2` (the bundle declares `engines.dsh: ^0.4.0-rc.2`).
- Tested on Windows with DSH `0.4.0-rc.2`.

## Installation

### Option 1 — Install the release package (recommended)

1. Download [`dsh-conversation-cleaner-1.1.1.tgz`](https://github.com/HuseyinKirbas/dsh-conversation-cleaner/releases/latest) from **Releases** and save it anywhere on your computer.
2. Open DSH and go to **Plugins** in the sidebar.
3. Click **Add plugin** at the top right.
4. Paste the full path to the downloaded file into the package field, for example:

   ```text
   C:\Users\YourName\Downloads\dsh-conversation-cleaner-1.1.1.tgz
   ```

5. Press **Enter** or click **Install**.
6. When installation finishes, click **Enable now** (or enable the bundle from the **Plugins** list). If it does not appear immediately, restart DSH.

You can also ask the DSH agent:

```text
Install the DSH plugin from C:\Users\YourName\Downloads\dsh-conversation-cleaner-1.1.1.tgz
```

### Option 2 — Install from source

Clone this repository, then add the cloned folder as a local plugin:

```bash
git clone https://github.com/HuseyinKirbas/dsh-conversation-cleaner.git
```

In DSH, open **Plugins → Add plugin** and paste the full path to the cloned folder (the folder that contains `package.json`), then press **Enter** / **Install** and **Enable now**.

## Usage

### Delete one conversation

1. Hover a non-empty conversation row in the sidebar.
2. Click the **trash** icon, or open the row's `…` menu and choose **Delete conversation permanently**.
3. Review the confirmation dialog and click **Delete permanently**.

The conversation, its history, and any subagent or side conversations under it are removed.

### Clean up several conversations

1. Click **Clean up old conversations** at the bottom of the sidebar.
2. Tick the conversations you want to remove. Use **Select all**, **Older than 30 days**, or **Clear selection** for shortcuts.
3. Click **Delete selected (N)** and wait for the progress indicator to finish.

The dialog shows the conversation title, last-updated time, and an **open** tag beside the currently open conversation.

### Good to know

- Deletion is permanent and cannot be undone.
- Files in the working folder are not deleted or modified.
- Deleting the currently open conversation opens a new conversation in the same workspace.
- DSH refuses to delete a session while another process holds its write lock; the dialog shows the returned error if that happens.
- Every visible action is localized through the DSH Client locale service and styled with DSH theme tokens.

## Interface languages

The plugin does not force a language. It registers dictionaries in its own namespace and DSH selects the active one:

| Language | Locale id |
| --- | --- |
| English | `en` |
| Chinese (Simplified) | `zh` |
| Japanese | `ja` |
| Spanish | `es` |
| French | `fr` |
| German | `de` |
| Russian | `ru` |
| Portuguese | `pt` |
| Turkish | `tr` |

The bundle also registers a selectable **Türkçe** (`tr`, fallback `en`) language definition, so Turkish can be chosen in DSH Settings → General → Language. Other DSH strings use the English fallback; the plugin’s own controls are fully translated.

## How it works

- **Host half** (`index.js`): exposes `conversationCleaner/deleteSession` to the Client and calls DSH's built-in `workspaceRegistry.deleteSession`. Before deleting, it releases the live Agent for the conversation (and its subagent/side descendants) so the active session writer is free. It uses DSH's source-mode Remote marker and needs no generated artifact.
- **Client half** (`client.js`): contributes the row action, legacy row-menu item, sidebar footer action, and dialog overlay through DSH slots. Deletion uses the same Host operation from both the single and bulk flows.
- **Localization**: `locale/*.json` provides Plugin Manager metadata, while the Client registers per-locale UI dictionaries.

No background service, telemetry, external requests, or extra packages are added.

## Project layout

```text
.
├── client.js             # Web Client plugin: buttons, dialogs, localization
├── index.js              # Host plugin: permanent deletion endpoint
├── cordis.patch.yml      # Bundle entry
├── package.json          # DSH bundle manifest
├── icon.svg              # Plugin icon
├── locale/               # Plugin Manager metadata (9 languages)
├── README.md
├── CHANGELOG.md
└── LICENSE
```

## License

[MIT](LICENSE) © 2026 Huseyin Kirbas
