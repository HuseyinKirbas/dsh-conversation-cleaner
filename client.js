/* global window */

window.__ModuleLoader__.load({
  id: 'dsh-conversation-cleaner',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const PACKAGE = 'dsh-conversation-cleaner'
    const NS = 'conversationCleaner'
    const NAMESPACE = 'conversationCleaner'

    // Every DSH locale has its own dictionary; the Client locale service
    // selects the active language and falls back to en for other tags.
    const DICTS = {
      en: {
        delete: 'Delete conversation permanently',
        deleteMenu: 'Delete conversation permanently',
        cleanup: 'Clean up old conversations',
        newChat: 'New chat',
        untitled: 'Untitled conversation',
        blankTag: 'empty',
        close: 'Close',
        cancel: 'Cancel',
        confirmTitle: 'Permanently delete this conversation?',
        confirmDesc: '“{title}” and any subagent or side conversations under it will be permanently deleted. This cannot be undone. Files in the working folder are kept.',
        currentNote: 'This conversation is currently open. After it is deleted, a new conversation will open in the same workspace.',
        confirmAction: 'Delete permanently',
        deleting: 'Deleting…',
        bulkTitle: 'Clean up old conversations',
        bulkDesc: 'Select the conversations you want to delete. Deletion is permanent: the selected histories and any subagent or side conversations are removed. Files in the working folder are kept. If you select the open conversation too, a new conversation opens after deletion.',
        selectAll: 'Select all',
        selectOld: 'Older than 30 days',
        clearSelection: 'Clear selection',
        deleteSelected: 'Delete selected ({count})',
        noSessions: 'No conversations to delete.',
        progress: 'Deleting… {done}/{total}',
        someFailed: 'Some conversations could not be deleted: {message}',
        deleteFailed: 'Could not delete the conversation: {message}',
        rowCheckbox: 'Select for deletion',
        currentTag: 'open',
        total: '{count} conversations',
      },
      zh: {
        delete: '永久删除对话',
        deleteMenu: '永久删除对话',
        cleanup: '清理旧对话',
        newChat: '新对话',
        untitled: '未命名对话',
        blankTag: '空',
        close: '关闭',
        cancel: '取消',
        confirmTitle: '永久删除这个对话？',
        confirmDesc: '“{title}”及其下属的子代理或侧边对话将被永久删除。此操作不可撤销。工作文件夹中的文件会保留。',
        currentNote: '此对话当前处于打开状态。删除后，将在同一工作区打开一个新对话。',
        confirmAction: '永久删除',
        deleting: '正在删除…',
        bulkTitle: '清理旧对话',
        bulkDesc: '选择要删除的对话。删除是永久性的：所选对话的历史记录及其下属的子代理或侧边对话将被移除。工作文件夹中的文件会保留。如果也选中了当前打开的对话，删除后会打开一个新对话。',
        selectAll: '全选',
        selectOld: '早于 30 天',
        clearSelection: '清除选择',
        deleteSelected: '删除所选 ({count})',
        noSessions: '没有可删除的对话。',
        progress: '正在删除… {done}/{total}',
        someFailed: '部分对话无法删除：{message}',
        deleteFailed: '无法删除对话：{message}',
        rowCheckbox: '选择以删除',
        currentTag: '打开中',
        total: '{count} 个对话',
      },
      ja: {
        delete: '会話を完全に削除',
        deleteMenu: '会話を完全に削除',
        cleanup: '古い会話を整理',
        newChat: '新しい会話',
        untitled: '無題の会話',
        blankTag: '空',
        close: '閉じる',
        cancel: 'キャンセル',
        confirmTitle: 'この会話を完全に削除しますか？',
        confirmDesc: '「{title}」と、その配下のサブエージェントやサイド会話は完全に削除されます。この操作は元に戻せません。作業フォルダー内のファイルは残ります。',
        currentNote: 'この会話は現在開いています。削除後、同じワークスペースで新しい会話が開きます。',
        confirmAction: '完全に削除',
        deleting: '削除中…',
        bulkTitle: '古い会話を整理',
        bulkDesc: '削除する会話を選択してください。削除は完全で、選択した履歴と配下のサブエージェントやサイド会話が取り除かれます。作業フォルダー内のファイルは残ります。開いている会話も選択した場合、削除後に新しい会話が開きます。',
        selectAll: 'すべて選択',
        selectOld: '30 日より古い',
        clearSelection: '選択を解除',
        deleteSelected: '選択した会話を削除 ({count})',
        noSessions: '削除する会話がありません。',
        progress: '削除中… {done}/{total}',
        someFailed: '一部の会話を削除できませんでした: {message}',
        deleteFailed: '会話を削除できませんでした: {message}',
        rowCheckbox: '削除対象として選択',
        currentTag: '開いている',
        total: '{count} 件の会話',
      },
      es: {
        delete: 'Eliminar conversación permanentemente',
        deleteMenu: 'Eliminar conversación permanentemente',
        cleanup: 'Limpiar conversaciones antiguas',
        newChat: 'Nueva conversación',
        untitled: 'Conversación sin título',
        blankTag: 'vacía',
        close: 'Cerrar',
        cancel: 'Cancelar',
        confirmTitle: '¿Eliminar esta conversación permanentemente?',
        confirmDesc: '«{title}» y las conversaciones derivadas (subagentes o conversaciones laterales) se eliminarán permanentemente. Esta acción no se puede deshacer. Los archivos de la carpeta de trabajo se conservan.',
        currentNote: 'Esta conversación está abierta ahora mismo. Al eliminarla, se abrirá una nueva conversación en el mismo espacio de trabajo.',
        confirmAction: 'Eliminar permanentemente',
        deleting: 'Eliminando…',
        bulkTitle: 'Limpiar conversaciones antiguas',
        bulkDesc: 'Selecciona las conversaciones que quieras eliminar. La eliminación es permanente: se borran los historiales seleccionados y las conversaciones derivadas (subagentes o laterales). Los archivos de la carpeta de trabajo se conservan. Si también seleccionas la conversación abierta, se abrirá una nueva al terminar.',
        selectAll: 'Seleccionar todo',
        selectOld: 'Más de 30 días',
        clearSelection: 'Borrar selección',
        deleteSelected: 'Eliminar seleccionadas ({count})',
        noSessions: 'No hay conversaciones para eliminar.',
        progress: 'Eliminando… {done}/{total}',
        someFailed: 'Algunas conversaciones no se pudieron eliminar: {message}',
        deleteFailed: 'No se pudo eliminar la conversación: {message}',
        rowCheckbox: 'Seleccionar para eliminar',
        currentTag: 'abierta',
        total: '{count} conversaciones',
      },
      fr: {
        delete: 'Supprimer définitivement la conversation',
        deleteMenu: 'Supprimer définitivement la conversation',
        cleanup: 'Nettoyer les anciennes conversations',
        newChat: 'Nouvelle conversation',
        untitled: 'Conversation sans titre',
        blankTag: 'vide',
        close: 'Fermer',
        cancel: 'Annuler',
        confirmTitle: 'Supprimer définitivement cette conversation ?',
        confirmDesc: '« {title} » ainsi que ses éventuelles conversations dérivées (sous-agents ou conversations latérales) seront supprimées définitivement. Cette action est irréversible. Les fichiers du dossier de travail sont conservés.',
        currentNote: 'Cette conversation est actuellement ouverte. Après sa suppression, une nouvelle conversation s’ouvrira dans le même espace de travail.',
        confirmAction: 'Supprimer définitivement',
        deleting: 'Suppression…',
        bulkTitle: 'Nettoyer les anciennes conversations',
        bulkDesc: 'Sélectionnez les conversations à supprimer. La suppression est définitive : l’historique sélectionné et ses éventuelles conversations dérivées sont supprimés. Les fichiers du dossier de travail sont conservés. Si vous sélectionnez aussi la conversation ouverte, une nouvelle conversation s’ouvrira après la suppression.',
        selectAll: 'Tout sélectionner',
        selectOld: 'Plus de 30 jours',
        clearSelection: 'Effacer la sélection',
        deleteSelected: 'Supprimer la sélection ({count})',
        noSessions: 'Aucune conversation à supprimer.',
        progress: 'Suppression… {done}/{total}',
        someFailed: 'Certaines conversations n’ont pas pu être supprimées : {message}',
        deleteFailed: 'Impossible de supprimer la conversation : {message}',
        rowCheckbox: 'Sélectionner pour suppression',
        currentTag: 'ouverte',
        total: '{count} conversations',
      },
      de: {
        delete: 'Unterhaltung endgültig löschen',
        deleteMenu: 'Unterhaltung endgültig löschen',
        cleanup: 'Alte Unterhaltungen bereinigen',
        newChat: 'Neue Unterhaltung',
        untitled: 'Unbenannte Unterhaltung',
        blankTag: 'leer',
        close: 'Schließen',
        cancel: 'Abbrechen',
        confirmTitle: 'Diese Unterhaltung endgültig löschen?',
        confirmDesc: '„{title}“ und alle zugehörigen Unterhaltungen (Unteragenten oder Nebenunterhaltungen) werden endgültig gelöscht. Dies kann nicht rückgängig gemacht werden. Dateien im Arbeitsordner bleiben erhalten.',
        currentNote: 'Diese Unterhaltung ist gerade geöffnet. Nach dem Löschen wird im selben Arbeitsbereich eine neue Unterhaltung geöffnet.',
        confirmAction: 'Endgültig löschen',
        deleting: 'Wird gelöscht…',
        bulkTitle: 'Alte Unterhaltungen bereinigen',
        bulkDesc: 'Wähle die Unterhaltungen aus, die gelöscht werden sollen. Das Löschen ist endgültig: Die ausgewählten Verläufe und alle zugehörigen Unteragenten- oder Nebenunterhaltungen werden entfernt. Dateien im Arbeitsordner bleiben erhalten. Wenn du auch die geöffnete Unterhaltung auswählst, wird nach dem Löschen eine neue geöffnet.',
        selectAll: 'Alle auswählen',
        selectOld: 'Älter als 30 Tage',
        clearSelection: 'Auswahl aufheben',
        deleteSelected: 'Ausgewählte löschen ({count})',
        noSessions: 'Keine Unterhaltungen zum Löschen.',
        progress: 'Wird gelöscht… {done}/{total}',
        someFailed: 'Einige Unterhaltungen konnten nicht gelöscht werden: {message}',
        deleteFailed: 'Unterhaltung konnte nicht gelöscht werden: {message}',
        rowCheckbox: 'Zum Löschen auswählen',
        currentTag: 'geöffnet',
        total: '{count} Unterhaltungen',
      },
      ru: {
        delete: 'Удалить беседу навсегда',
        deleteMenu: 'Удалить беседу навсегда',
        cleanup: 'Очистить старые беседы',
        newChat: 'Новая беседа',
        untitled: 'Беседа без названия',
        blankTag: 'пусто',
        close: 'Закрыть',
        cancel: 'Отмена',
        confirmTitle: 'Удалить эту беседу навсегда?',
        confirmDesc: 'Беседа «{title}» и связанные с ней беседы субагентов или боковые беседы будут удалены навсегда. Это действие нельзя отменить. Файлы в рабочей папке сохранятся.',
        currentNote: 'Эта беседа сейчас открыта. После удаления в том же рабочем пространстве откроется новая беседа.',
        confirmAction: 'Удалить навсегда',
        deleting: 'Удаление…',
        bulkTitle: 'Очистить старые беседы',
        bulkDesc: 'Выберите беседы для удаления. Удаление необратимо: выбранная история и связанные с ней беседы субагентов или боковые беседы будут удалены. Файлы в рабочей папке сохранятся. Если выбрать и открытую беседу, после удаления откроется новая.',
        selectAll: 'Выбрать все',
        selectOld: 'Старше 30 дней',
        clearSelection: 'Снять выбор',
        deleteSelected: 'Удалить выбранные ({count})',
        noSessions: 'Нет бесед для удаления.',
        progress: 'Удаление… {done}/{total}',
        someFailed: 'Не удалось удалить некоторые беседы: {message}',
        deleteFailed: 'Не удалось удалить беседу: {message}',
        rowCheckbox: 'Выбрать для удаления',
        currentTag: 'открыта',
        total: 'Бесед: {count}',
      },
      pt: {
        delete: 'Excluir conversa permanentemente',
        deleteMenu: 'Excluir conversa permanentemente',
        cleanup: 'Limpar conversas antigas',
        newChat: 'Nova conversa',
        untitled: 'Conversa sem título',
        blankTag: 'vazia',
        close: 'Fechar',
        cancel: 'Cancelar',
        confirmTitle: 'Excluir esta conversa permanentemente?',
        confirmDesc: '“{title}” e as conversas derivadas (subagentes ou conversas laterais) serão excluídas permanentemente. Esta ação não pode ser desfeita. Os arquivos da pasta de trabalho são mantidos.',
        currentNote: 'Esta conversa está aberta no momento. Depois de excluí-la, uma nova conversa será aberta no mesmo espaço de trabalho.',
        confirmAction: 'Excluir permanentemente',
        deleting: 'Excluindo…',
        bulkTitle: 'Limpar conversas antigas',
        bulkDesc: 'Selecione as conversas que deseja excluir. A exclusão é permanente: os históricos selecionados e as conversas derivadas (subagentes ou laterais) são removidos. Os arquivos da pasta de trabalho são mantidos. Se você também selecionar a conversa aberta, uma nova conversa será aberta após a exclusão.',
        selectAll: 'Selecionar tudo',
        selectOld: 'Mais de 30 dias',
        clearSelection: 'Limpar seleção',
        deleteSelected: 'Excluir selecionadas ({count})',
        noSessions: 'Nenhuma conversa para excluir.',
        progress: 'Excluindo… {done}/{total}',
        someFailed: 'Algumas conversas não puderam ser excluídas: {message}',
        deleteFailed: 'Não foi possível excluir a conversa: {message}',
        rowCheckbox: 'Selecionar para excluir',
        currentTag: 'aberta',
        total: '{count} conversas',
      },
      tr: {
        delete: 'Sohbeti kalıcı olarak sil',
        deleteMenu: 'Sohbeti kalıcı olarak sil',
        cleanup: 'Eski sohbetleri temizle',
        newChat: 'Yeni sohbet',
        untitled: 'Adsız sohbet',
        blankTag: 'boş',
        close: 'Kapat',
        cancel: 'Vazgeç',
        confirmTitle: 'Sohbet kalıcı olarak silinsin mi?',
        confirmDesc: '“{title}” sohbeti ve ona bağlı alt konuşmalar kalıcı olarak silinecek. Bu işlem geri alınamaz. Çalışma klasöründeki dosyalar korunur.',
        currentNote: 'Bu sohbet şu an açık. Silindikten sonra aynı çalışma alanında yeni bir sohbet açılır.',
        confirmAction: 'Kalıcı olarak sil',
        deleting: 'Siliniyor…',
        bulkTitle: 'Eski sohbetleri temizle',
        bulkDesc: 'Silmek istediğin sohbetleri seç. Silme kalıcıdır; seçilen sohbetlerin geçmişi ve varsa alt konuşmaları kaldırılır. Çalışma klasöründeki dosyalar korunur. Açık sohbeti de seçersen, silindikten sonra yeni bir sohbet açılır.',
        selectAll: 'Tümünü seç',
        selectOld: '30 günden eski',
        clearSelection: 'Seçimi temizle',
        deleteSelected: 'Seçilenleri sil ({count})',
        noSessions: 'Silinecek sohbet bulunamadı.',
        progress: 'Siliniyor… {done}/{total}',
        someFailed: 'Bazı sohbetler silinemedi: {message}',
        deleteFailed: 'Sohbet silinemedi: {message}',
        rowCheckbox: 'Silmek için seç',
        currentTag: 'açık',
        total: '{count} sohbet',
      },
    }

    const identity = value => value

    function stringCodec(typeSymbol, description) {
      return {
        mode: 'strict',
        typeSymbol,
        create: () => ({
          parse(value) {
            if (typeof value !== 'string') throw new TypeError('Expected a string')
            return value
          },
        }),
        description,
        jsonSchema: { type: 'string' },
      }
    }

    function resultCodec() {
      return {
        mode: 'strict',
        typeSymbol: 'dsh-conversation-cleaner#DeleteSessionResult',
        create: () => ({
          parse(value) {
            if (value === null || typeof value !== 'object' || !Array.isArray(value.deletedSessionIds)) {
              throw new TypeError('Expected { deletedSessionIds: string[] }')
            }
            return value
          },
        }),
        description: 'Deleted Session identities, root first.',
        jsonSchema: {
          type: 'object',
          properties: { deletedSessionIds: { type: 'array', items: { type: 'string' } } },
          required: ['deletedSessionIds'],
          additionalProperties: false,
        },
      }
    }

    // Hand-authored strict Client descriptor for the Host's source-mode Remote
    // method. The Host side needs no generated ./typert artifact.
    const DELETE_DESCRIPTOR = {
      id: 'dsh-conversation-cleaner#conversationCleaner/deleteSession',
      service: NAMESPACE,
      namespace: NAMESPACE,
      method: 'deleteSession',
      description: 'Permanently delete one conversation and its subagent/side descendants.',
      invocation: { kind: 'direct' },
      parameters: [
        {
          name: 'sessionId',
          wire: 'sessionId',
          source: 'json',
          description: 'Session identity to delete.',
          codec: stringCodec('dsh-conversation-cleaner#SessionId', 'Session identity.'),
        },
      ],
      result: resultCodec(),
    }

    const dateFormatters = new Map()
    const dateFormatOptions = {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }

    function formatDate(ms, locale) {
      if (typeof ms !== 'number' || !Number.isFinite(ms)) return ''
      try {
        const key = typeof locale === 'string' && locale.length > 0 ? locale : 'en'
        let formatter = dateFormatters.get(key)
        if (formatter === undefined) {
          try {
            formatter = new Intl.DateTimeFormat(key, dateFormatOptions)
          } catch {
            formatter = new Intl.DateTimeFormat('en', dateFormatOptions)
          }
          dateFormatters.set(key, formatter)
        }
        return formatter.format(new Date(ms))
      } catch {
        return ''
      }
    }

    function errorMessage(error) {
      if (error !== null && typeof error === 'object' && typeof error.message === 'string' && error.message.length > 0) {
        return error.message
      }
      return String(error)
    }

    // Frame-wide dialog store: row buttons open it, the shell.overlay entry renders it.
    let dialogState = null
    let dialogSeq = 0
    const dialogListeners = new Set()

    function publishDialog(next) {
      dialogState = next
      for (const listener of dialogListeners) listener()
    }

    function openDialog(request) {
      dialogSeq += 1
      publishDialog({ ...request, seq: dialogSeq })
    }

    function closeDialog() {
      publishDialog(null)
    }

    function subscribeDialog(listener) {
      dialogListeners.add(listener)
      return () => { dialogListeners.delete(listener) }
    }

    function useDialogState() {
      const [state, setState] = React.useState(dialogState)
      React.useEffect(() => subscribeDialog(() => setState(dialogState)), [])
      return state
    }

    const S = {
      iconButton: {
        flex: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 24,
        height: 24,
        margin: -4,
        border: 'none',
        borderRadius: 'var(--dsw-radius-xs, 6px)',
        padding: 0,
        background: 'transparent',
        cursor: 'pointer',
        color: 'var(--dsw-alias-label-tertiary, var(--dsw-alias-label-secondary))',
      },
      iconButtonActive: {
        background: 'var(--dsw-alias-bg-layer-2)',
        color: 'var(--dsw-alias-label-primary)',
      },
      footerButton: {
        flex: 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: 8,
        width: '100%',
        height: 32,
        padding: '0 10px',
        border: 'none',
        borderRadius: 8,
        background: 'transparent',
        cursor: 'pointer',
        color: 'var(--dsw-alias-label-secondary)',
        fontFamily: 'inherit',
        fontSize: 13,
        lineHeight: '18px',
        textAlign: 'left',
      },
      footerButtonActive: {
        background: 'var(--dsw-alias-bg-layer-2)',
        color: 'var(--dsw-alias-label-primary)',
      },
      menuItem: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        width: '100%',
        padding: '7px 10px',
        border: 'none',
        borderRadius: 6,
        background: 'transparent',
        cursor: 'pointer',
        color: 'var(--dsw-alias-state-error-primary)',
        fontFamily: 'inherit',
        fontSize: 13,
        lineHeight: '18px',
        textAlign: 'left',
      },
      menuItemActive: {
        background: 'color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent)',
      },
    }

    function TrashIcon({ size = 14 }) {
      return h('svg', {
        viewBox: '0 0 24 24',
        width: size,
        height: size,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: 'false',
        style: { display: 'block', flex: 'none' },
      },
      h('path', { d: 'M4 7h16' }),
      h('path', { d: 'M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2' }),
      h('path', { d: 'M6.5 7l.8 11.2A2 2 0 0 0 9.3 20h5.4a2 2 0 0 0 2-1.8L17.5 7' }),
      h('path', { d: 'M10 11v5M14 11v5' }))
    }

    function BroomIcon({ size = 16 }) {
      return h('svg', {
        viewBox: '0 0 24 24',
        width: size,
        height: size,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.7,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: 'false',
        style: { display: 'block', flex: 'none' },
      },
      h('path', { d: 'M19.5 4.5L11 13' }),
      h('path', { d: 'M9.8 10.2l4 4' }),
      h('path', { d: 'M10.3 12.2c-2.1.5-3.9 2.1-4.8 4.4-.5 1.3-.7 2.4-.7 3.2 2.3-.2 4.5-.9 6.3-2.4 1.2-1 2-2.2 2.4-3.5' }),
      h('path', { d: 'M7.6 17.1l1.8 1.8' }))
    }

    function XIcon({ size = 14 }) {
      return h('svg', {
        viewBox: '0 0 24 24',
        width: size,
        height: size,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.8,
        strokeLinecap: 'round',
        'aria-hidden': true,
        focusable: 'false',
        style: { display: 'block', flex: 'none' },
      },
      h('path', { d: 'M6 6l12 12M18 6L6 18' }))
    }

    function IconButton({ label, onClick, children, style, disabled = false, buttonRef }) {
      const [hover, setHover] = React.useState(false)
      return h('button', {
        ref: buttonRef,
        type: 'button',
        'aria-label': label,
        title: label,
        disabled,
        onClick,
        onMouseEnter: () => setHover(true),
        onMouseLeave: () => setHover(false),
        onFocus: () => setHover(true),
        onBlur: () => setHover(false),
        style: {
          ...S.iconButton,
          ...(hover && !disabled ? S.iconButtonActive : null),
          ...(disabled ? { opacity: 0.5, cursor: 'default' } : null),
          ...style,
        },
      }, children)
    }

    function ActionButton({ tone = 'outline', disabled = false, onClick, children, buttonRef, style }) {
      const [hover, setHover] = React.useState(false)
      const toneStyle = tone === 'danger'
        ? { color: 'var(--dsw-alias-state-error-primary)', borderColor: 'var(--dsw-alias-state-error-primary)' }
        : tone === 'ghost'
          ? { color: 'var(--dsw-alias-label-secondary)', borderColor: 'transparent' }
          : { color: 'var(--dsw-alias-label-primary)', borderColor: 'var(--dsw-alias-border-l2)' }
      const hoverBackground = tone === 'danger'
        ? 'color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent)'
        : 'var(--dsw-alias-bg-layer-2)'
      return h('button', {
        ref: buttonRef,
        type: 'button',
        disabled,
        onClick,
        onMouseEnter: () => setHover(true),
        onMouseLeave: () => setHover(false),
        style: {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
          height: 32,
          padding: '0 12px',
          borderStyle: 'solid',
          borderWidth: 1,
          borderRadius: 8,
          background: 'transparent',
          cursor: disabled ? 'default' : 'pointer',
          fontFamily: 'inherit',
          fontSize: 13,
          lineHeight: '18px',
          whiteSpace: 'nowrap',
          ...toneStyle,
          ...(hover && !disabled ? { background: hoverBackground } : null),
          ...(disabled ? { opacity: 0.5 } : null),
          ...style,
        },
      }, children)
    }

    function DialogShell({ title, onClose, busy, children, footer, wide = false, t }) {
      const titleId = React.useId()
      const panelRef = React.useRef(null)
      React.useEffect(() => {
        const previous = document.activeElement
        return () => {
          try {
            if (previous !== null && previous !== document.body && previous.isConnected
              && typeof previous.focus === 'function') {
              previous.focus()
            } else {
              // A hover-only row button or its row may have left the DOM.
              const selectedRow = document.querySelector('[role="treeitem"][aria-selected="true"]')
              if (selectedRow !== null && typeof selectedRow.focus === 'function') selectedRow.focus()
            }
          } catch {
            // Focus restoration is best-effort after the dialog unmounts.
          }
        }
      }, [])
      const trapFocus = (event) => {
        if (event.key !== 'Tab') return
        const panel = panelRef.current
        if (panel === null) return
        const focusable = Array.from(panel.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        )).filter(element => element.getClientRects().length > 0)
        if (focusable.length === 0) {
          event.preventDefault()
          return
        }
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const active = document.activeElement
        if (!panel.contains(active)) {
          event.preventDefault()
          ;(event.shiftKey ? last : first).focus()
        } else if (event.shiftKey && active === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && active === last) {
          event.preventDefault()
          first.focus()
        }
      }
      return h('div', {
        style: {
          position: 'fixed',
          inset: 0,
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
          pointerEvents: 'auto',
          background: 'color-mix(in srgb, var(--dsw-alias-label-primary) 28%, transparent)',
          backdropFilter: 'blur(var(--dsw-mask-blur, 8px))',
          WebkitBackdropFilter: 'blur(var(--dsw-mask-blur, 8px))',
        },
        onMouseDown: (event) => {
          if (event.target === event.currentTarget && !busy) onClose()
        },
      },
      h('div', {
        ref: panelRef,
        role: 'dialog',
        'aria-modal': 'true',
        'aria-labelledby': titleId,
        onKeyDown: trapFocus,
        style: {
          width: '100%',
          maxWidth: wide ? 560 : 440,
          maxHeight: 'min(82vh, 680px)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          background: 'var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-overlay))',
          color: 'var(--dsw-alias-label-primary)',
          border: '1px solid var(--dsw-alias-border-l2)',
          borderRadius: 'var(--dsw-radius-panel, 12px)',
          boxShadow: 'var(--dsw-elevation-prominent, 0 12px 40px color-mix(in srgb, var(--dsw-alias-label-primary) 18%, transparent))',
          fontFamily: 'inherit',
        },
      },
      h('div', {
        style: {
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 12,
          padding: '18px 20px 8px',
        },
      },
      h('h2', {
        id: titleId,
        style: { margin: 0, fontSize: 16, lineHeight: '22px', fontWeight: 600 },
      }, title),
      h(IconButton, { label: t('close'), onClick: () => { if (!busy) onClose() }, disabled: busy }, h(XIcon))),
      h('div', {
        style: {
          padding: '0 20px 14px',
          overflowY: 'auto',
          fontSize: 13,
          lineHeight: '20px',
          color: 'var(--dsw-alias-label-secondary)',
        },
      }, children),
      h('div', {
        style: {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          flexWrap: 'wrap',
          gap: 8,
          padding: '12px 20px 16px',
          borderTop: '1px solid var(--dsw-alias-border-l1)',
        },
      }, footer)))
    }

    function ErrorLine({ text }) {
      return h('div', {
        role: 'alert',
        style: {
          marginTop: 10,
          color: 'var(--dsw-alias-state-error-primary)',
          fontSize: 12,
          lineHeight: '18px',
          overflowWrap: 'anywhere',
        },
      }, text)
    }

    return {
      inject: ['slots', 'remote', 'sessions', 'locale', 'uiWorkspace', 'workspaces'],
      apply(ctx) {
        ctx.effect(
          () => ctx.locale.addLanguage({ id: 'tr', label: 'Türkçe', fallback: 'en' }),
          'conversation-cleaner: Turkish language',
        )
        ctx.effect(() => ctx.locale.register(NS, DICTS), 'conversation-cleaner: dictionaries')

        const mounted = ctx.remote.$mount({
          package: PACKAGE,
          descriptors: [DELETE_DESCRIPTOR],
        })

        function mainSessionId() {
          const snapshot = ctx.sessions.list.getSnapshot()
          for (const row of Object.values(snapshot.byId)) {
            if ((row.retainedBy?.mainView ?? 0) > 0) return row.id
          }
          return undefined
        }

        function workspaceIdFor(sessionId) {
          const snapshot = ctx.workspaces.list.getSnapshot()
          const owner = snapshot.items.find(item => item.sessionIds.includes(sessionId))
          return owner === undefined ? undefined : owner.workspaceId
        }

        async function callDelete(sessionId) {
          await mounted
          // The namespace service is created by the mount above, after this
          // plugin's own inject phase; ctx.get reaches it without declaring a
          // dependency that did not exist when this fiber was admitted.
          const cleaner = ctx.get('remote:conversationCleaner')
          if (cleaner === undefined) throw new Error('conversation cleaner Remote is unavailable')
          const result = await cleaner.deleteSession(sessionId)
          if (!result.ok) throw result.error
          const deleted = result.value && Array.isArray(result.value.deletedSessionIds)
            ? result.value.deletedSessionIds
            : []
          return deleted.length > 0 ? deleted : [sessionId]
        }

        async function afterDeletion(deletedIds, currentId, currentWorkspaceId) {
          try {
            await ctx.sessions.refresh()
          } catch (error) {
            console.warn('[conversation-cleaner] refreshing the conversation list failed:', error)
          }
          if (currentId !== undefined && deletedIds.includes(currentId)) {
            try {
              ctx.uiWorkspace.startSession(currentWorkspaceId)
            } catch (error) {
              console.warn('[conversation-cleaner] opening a new conversation failed:', error)
            }
          }
        }

        async function runDeletion(sessionIds, onProgress) {
          const currentId = mainSessionId()
          const currentWorkspaceId = currentId === undefined ? undefined : workspaceIdFor(currentId)
          const deletedIds = []
          const failures = []
          for (let index = 0; index < sessionIds.length; index += 1) {
            if (typeof onProgress === 'function') onProgress(index, sessionIds.length)
            try {
              const deleted = await callDelete(sessionIds[index])
              deletedIds.push(...deleted)
            } catch (error) {
              failures.push({ sessionId: sessionIds[index], error })
            }
          }
          if (typeof onProgress === 'function') onProgress(sessionIds.length, sessionIds.length)
          if (deletedIds.length > 0) await afterDeletion(deletedIds, currentId, currentWorkspaceId)
          return { deletedIds, failures }
        }

        function useActiveLocale() {
          const [active, setActive] = React.useState(() => ctx.locale.getSnapshot().active)
          React.useEffect(() => ctx.locale.subscribe(() => setActive(ctx.locale.getSnapshot().active)), [])
          return active
        }

        function SingleDialog({ sessionId, title, t, onClose, isCurrent }) {
          const [busy, setBusy] = React.useState(false)
          const [error, setError] = React.useState(null)
          const cancelRef = React.useRef(null)
          React.useEffect(() => {
            if (cancelRef.current !== null) cancelRef.current.focus()
          }, [])
          React.useEffect(() => {
            const onKey = (event) => {
              if (event.key === 'Escape' && !busy) onClose()
            }
            window.addEventListener('keydown', onKey)
            return () => window.removeEventListener('keydown', onKey)
          }, [busy, onClose])
          const confirm = () => {
            if (busy) return
            setBusy(true)
            setError(null)
            runDeletion([sessionId]).then(({ deletedIds, failures }) => {
              setBusy(false)
              if (deletedIds.length > 0 || failures.length === 0) onClose()
              else setError(t('deleteFailed', { message: errorMessage(failures[0].error) }))
            }, (reason) => {
              setBusy(false)
              setError(t('deleteFailed', { message: errorMessage(reason) }))
            })
          }
          return h(DialogShell, {
            t,
            title: t('confirmTitle'),
            onClose,
            busy,
            footer: [
              h(ActionButton, { key: 'cancel', tone: 'outline', disabled: busy, onClick: onClose, buttonRef: cancelRef }, t('cancel')),
              h(ActionButton, { key: 'confirm', tone: 'danger', disabled: busy, onClick: confirm }, busy ? t('deleting') : t('confirmAction')),
            ],
          },
          h('p', { style: { margin: 0 } }, t('confirmDesc', { title })),
          isCurrent ? h('p', { style: { margin: '8px 0 0' } }, t('currentNote')) : null,
          busy ? h('div', {
            role: 'status',
            'aria-live': 'polite',
            style: { marginTop: 8, fontSize: 12, color: 'var(--dsw-alias-label-secondary)' },
          }, t('deleting')) : null,
          error === null ? null : h(ErrorLine, { text: error }))
        }

        function BulkDialog({ t, onClose, useSessions, locale }) {
          const sessions = useSessions(identity)
          const rows = React.useMemo(() => {
            const list = []
            for (const id of sessions.ids) {
              const summary = sessions.byId[id]
              if (summary === undefined) continue
              if (summary.origin === 'subagent' || summary.origin === 'side') continue
              list.push(summary)
            }
            list.sort((left, right) => (right.updatedAt ?? 0) - (left.updatedAt ?? 0))
            return list
          }, [sessions])
          const [selected, setSelected] = React.useState(() => new Set())
          const [busy, setBusy] = React.useState(false)
          const [progress, setProgress] = React.useState({ done: 0, total: 0 })
          const [error, setError] = React.useState(null)
          const cancelRef = React.useRef(null)
          const selectedCount = rows.reduce((count, row) => count + (selected.has(row.id) ? 1 : 0), 0)
          React.useEffect(() => {
            if (cancelRef.current !== null) cancelRef.current.focus()
          }, [])
          React.useEffect(() => {
            const onKey = (event) => {
              if (event.key === 'Escape' && !busy) onClose()
            }
            window.addEventListener('keydown', onKey)
            return () => window.removeEventListener('keydown', onKey)
          }, [busy, onClose])
          const toggle = (id) => {
            if (busy) return
            setSelected((previous) => {
              const next = new Set(previous)
              if (next.has(id)) next.delete(id)
              else next.add(id)
              return next
            })
          }
          const selectAll = () => {
            if (busy) return
            setSelected(new Set(rows.map(row => row.id)))
          }
          const selectOld = () => {
            if (busy) return
            const cutoff = Date.now() - 30 * 24 * 60 * 60 * 1000
            setSelected(new Set(rows.filter(row => (row.updatedAt ?? 0) < cutoff).map(row => row.id)))
          }
          const clearSelection = () => {
            if (busy) return
            setSelected(new Set())
          }
          const confirm = () => {
            if (busy) return
            const ids = rows.filter(row => selected.has(row.id)).map(row => row.id)
            if (ids.length === 0) return
            setBusy(true)
            setError(null)
            setProgress({ done: 0, total: ids.length })
            runDeletion(ids, (done, total) => setProgress({ done, total })).then(({ deletedIds, failures }) => {
              setBusy(false)
              const gone = new Set(deletedIds)
              setSelected(previous => new Set([...previous].filter(id => !gone.has(id))))
              if (failures.length === 0) {
                onClose()
              } else {
                setError(t('someFailed', {
                  message: failures.map(failure => errorMessage(failure.error)).join(' · '),
                }))
              }
            }, (reason) => {
              setBusy(false)
              setError(t('someFailed', { message: errorMessage(reason) }))
            })
          }
          const footer = [
            h(ActionButton, { key: 'cancel', tone: 'outline', disabled: busy, onClick: onClose, buttonRef: cancelRef }, t('cancel')),
            h(ActionButton, { key: 'delete', tone: 'danger', disabled: busy || selectedCount === 0, onClick: confirm },
              busy
                ? t('progress', { done: progress.done, total: progress.total })
                : t('deleteSelected', { count: selectedCount })),
          ]
          const tools = h('div', {
            style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 10 },
          },
          h(ActionButton, { tone: 'ghost', disabled: busy || rows.length === 0, onClick: selectAll, style: { height: 28, padding: '0 8px' } }, t('selectAll')),
          h(ActionButton, { tone: 'ghost', disabled: busy || rows.length === 0, onClick: selectOld, style: { height: 28, padding: '0 8px' } }, t('selectOld')),
          h(ActionButton, { tone: 'ghost', disabled: busy || selectedCount === 0, onClick: clearSelection, style: { height: 28, padding: '0 8px' } }, t('clearSelection')),
          h('span', { style: { marginLeft: 'auto', fontSize: 12, color: 'var(--dsw-alias-label-secondary)' } }, t('total', { count: rows.length })))
          const list = rows.length === 0
            ? h('p', { style: { margin: '8px 0' } }, t('noSessions'))
            : h('div', {
              role: 'group',
              'aria-label': t('bulkTitle'),
              style: {
                maxHeight: 280,
                overflowY: 'auto',
                border: '1px solid var(--dsw-alias-border-l1)',
                borderRadius: 8,
                padding: 4,
                background: 'var(--dsw-alias-bg-base)',
              },
            }, rows.map((row) => {
              const checked = selected.has(row.id)
              const isCurrent = (row.retainedBy?.mainView ?? 0) > 0
              const title = row.blank ? `${t('newChat')} (${t('blankTag')})` : (row.title || row.displayTitle || t('untitled'))
              return h('label', {
                key: row.id,
                style: {
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '7px 8px',
                  marginBottom: 2,
                  borderRadius: 6,
                  cursor: busy ? 'default' : 'pointer',
                  background: checked
                    ? 'color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent)'
                    : 'transparent',
                  color: 'var(--dsw-alias-label-primary)',
                },
              },
              h('input', {
                type: 'checkbox',
                checked,
                disabled: busy,
                'aria-label': t('rowCheckbox') + ' · ' + title,
                onChange: () => toggle(row.id),
                style: { flex: 'none', margin: 0, accentColor: 'var(--dsw-alias-brand-primary)' },
              }),
              h('span', {
                title,
                style: {
                  flex: '1 1 auto',
                  minWidth: 0,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  color: 'var(--dsw-alias-label-primary)',
                },
              }, title),
              isCurrent ? h('span', {
                style: {
                  flex: 'none',
                  fontSize: 11,
                  padding: '1px 6px',
                  borderRadius: 999,
                  border: '1px solid var(--dsw-alias-border-l2)',
                  color: 'var(--dsw-alias-label-secondary)',
                },
              }, t('currentTag')) : null,
              h('span', {
                style: { flex: 'none', fontSize: 11, color: 'var(--dsw-alias-label-secondary)' },
              }, formatDate(row.updatedAt, locale)))
            }))
          return h(DialogShell, {
            t,
            title: t('bulkTitle'),
            onClose,
            busy,
            wide: true,
            footer,
          },
          h('p', { style: { margin: '0 0 12px' } }, t('bulkDesc')),
          tools,
          list,
          busy ? h('div', {
            role: 'status',
            'aria-live': 'polite',
            style: { marginTop: 8, fontSize: 12, color: 'var(--dsw-alias-label-secondary)' },
          }, t('progress', { done: progress.done, total: progress.total })) : null,
          error === null ? null : h(ErrorLine, { text: error }))
        }

        function DialogOverlay({ t, useSessions }) {
          const state = useDialogState()
          const activeLocale = useActiveLocale()
          const currentId = useSessions((snapshot) => {
            for (const row of Object.values(snapshot.byId)) {
              if ((row.retainedBy?.mainView ?? 0) > 0) return row.id
            }
            return undefined
          })
          if (state === null) return null
          if (state.kind === 'single') {
            return h(SingleDialog, {
              key: state.seq,
              sessionId: state.sessionId,
              title: state.title,
              t,
              onClose: closeDialog,
              isCurrent: state.sessionId === currentId,
            })
          }
          return h(BulkDialog, { key: state.seq, t, useSessions, locale: activeLocale, onClose: closeDialog })
        }

        function RowDeleteButton({ sessionId, displayTitle, t, useSessions }) {
          const blank = useSessions(snapshot => snapshot.byId[sessionId]?.blank === true)
          const title = displayTitle || (blank ? t('newChat') : t('untitled'))
          return h(IconButton, {
            label: t('delete'),
            onClick: () => openDialog({ kind: 'single', sessionId, title }),
          }, h(TrashIcon))
        }

        function DeleteMenuItem({ sessionId, displayTitle, t, useMenuOpenState, useSessions }) {
          const [, setMenuOpen] = useMenuOpenState()
          const [hover, setHover] = React.useState(false)
          const blank = useSessions(snapshot => snapshot.byId[sessionId]?.blank === true)
          const title = displayTitle || (blank ? t('newChat') : t('untitled'))
          return h('button', {
            type: 'button',
            role: 'menuitem',
            onMouseEnter: () => setHover(true),
            onMouseLeave: () => setHover(false),
            onClick: () => {
              setMenuOpen(false)
              openDialog({ kind: 'single', sessionId, title })
            },
            style: { ...S.menuItem, ...(hover ? S.menuItemActive : null) },
          }, h(TrashIcon), t('deleteMenu'))
        }

        function CleanupFooterAction({ wide, t }) {
          const [hover, setHover] = React.useState(false)
          const open = () => openDialog({ kind: 'bulk' })
          if (!wide) {
            return h(IconButton, { label: t('cleanup'), onClick: open, style: { width: 28, height: 28, margin: 0 } }, h(BroomIcon))
          }
          return h('button', {
            type: 'button',
            title: t('cleanup'),
            onClick: open,
            onMouseEnter: () => setHover(true),
            onMouseLeave: () => setHover(false),
            onFocus: () => setHover(true),
            onBlur: () => setHover(false),
            style: { ...S.footerButton, ...(hover ? S.footerButtonActive : null) },
          },
          h(BroomIcon),
          h('span', {
            style: { minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
          }, t('cleanup')))
        }

        ctx.slots.inject('sidebar.workspaces.session.row.action', () => ctx.slots.register({
          name: 'sidebar.workspaces.session.row.action',
          id: 'conversation-cleaner.delete',
          order: 300,
          locale: NS,
        }, RowDeleteButton))

        ctx.slots.inject('sidebar.workspaces.session.menu.item', () => ctx.slots.register({
          name: 'sidebar.workspaces.session.menu.item',
          id: 'conversation-cleaner.delete-menu',
          order: 500,
          locale: NS,
        }, DeleteMenuItem))

        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action',
          id: 'conversation-cleaner.cleanup',
          order: 60,
          locale: NS,
        }, CleanupFooterAction))

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'conversation-cleaner.dialog',
          order: 500,
          locale: NS,
        }, DialogOverlay))
      },
    }
  },
})
