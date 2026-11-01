# Limits to state honestly

These go into the README at launch.

- **Desktop app only** in version 1. Starting child sessions, coloured banners and sidebar titles use the app's own tools. In a plain terminal the workflow would fall back to a text status line (not built yet).
- **Sidebar titles depend on the model** remembering to change them. A later Mod could set them automatically.
- **Rules are advice, not locks.** "Children never mark a ticket complete" is a rule in words. Hooks in a later Mod could enforce it.
- **The owner types every start.** The app lets a chat start a session only in a turn the owner typed, so `BEGIN TASK` is always the owner's own message.
- **Messages and wake-ups are capped** per word from the owner (see `plugins/signalman/references/app-limits.md`).
- **Idle sessions can be expensive to message.** A cost guard can block a message to a session idle for over a day; Signalman sets the final state when it changes.
- **Banner colours rely on the app's CSS variables.**
- **Setup and the parent need the main folder.** A session the app put in a worktree cannot write the main folder or move there, and sessions it starts land in worktrees too. Signalman spots this and tells the owner to start a session on the main folder themselves.
- **Ticket systems:** ClickUp and "none" in version 1. GitHub Issues, Jira and Monday.com are planned.
