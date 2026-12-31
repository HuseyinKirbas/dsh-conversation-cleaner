# Changelog

## 1.1.1 — 2026-12-31

- Added Turkish UI localization, Turkish Plugin Manager metadata, and a selectable `Türkçe` (`tr`) DSH language definition with English fallback.
- Added Turkish to the documented interface languages.

## 1.1.0 — 2026-12-31

- UI now follows the language selected in DSH (English, Chinese (Simplified), Japanese, Spanish, French, German, Russian, Portuguese).
- Added localized Plugin Manager metadata for all supported languages.
- Added a focus trap and focus restoration for confirmation and bulk-cleanup dialogs.
- Dialog styling now uses DSH theme tokens for surfaces, radius, elevation, and backdrop blur.
- Added a note when deleting the currently open conversation explains that a new conversation will open in the same workspace.
- Bulk selection count stays accurate when the conversation list changes; delete progress is announced with `role="status"`.
- Documented that empty drafts are available from the bulk-cleanup dialog.

## 1.0.0 — 2026-12-30

- Initial release: hover trash button, row-menu action, and bulk cleanup dialog.
- Permanent deletion through `workspaceRegistry.deleteSession`, including live-Agent release and orphan-writer fallback.
- Confirmation dialogs and keyboard Escape handling.
