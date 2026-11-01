# Limits

What Signalman cannot do yet, or does in a particular way because of how the app works. Some of these limits were measured on other projects and are still being re-checked for Signalman.

## Signalman's own limits

- **Desktop app only.** Starting child sessions, the coloured banners and the sidebar titles use the Claude desktop app's own tools. In a plain terminal Signalman would need a text-only status line, which is not built yet.
- **Ticket systems:** ClickUp and none (local files). GitHub Issues, Jira and Monday.com are planned.
- **Rules are words, not locks.** "Children never mark a ticket complete" is an instruction the sessions follow, not something the app enforces. A later add-on with hooks could enforce the hard rules.
- **Sidebar titles depend on the parent** remembering to change them. A later add-on could set them automatically. `TASK STATUS` always gives the true state.
- **Banner colours come from the app's theme.** They follow light and dark mode; Signalman cannot pick its own colours.

## Limits of the app that shape the workflow

- **You type every start.** The app lets a chat start a new session only in a turn you typed. So `BEGIN TASK` is always your own message, and a child is never started from a turn the app opened on its own (for example when a child's note woke the parent).
- **Setup and the parent need the main folder.** A session the app put in a worktree cannot write the main folder or move there, and the sessions it starts land in worktrees too. Signalman spots this and tells you to start a session on the main folder yourself. See [Set up a project](setup.md#why-the-main-folder).
- **A child's notes stay in its own worktree.** The app does not let a session in a worktree write into another checkout. So a child's `progress.md` and `final-report.md` live in its own worktree, and the parent copies the report into your state folder when it closes the ticket.
- **The parent sees only the start of a child's note.** The app's note to the parent quotes only the first 400 characters of the child's report. The parent reads the full report from the child's files and messages, and the child puts its state first so the short note is still useful.
- **About ten messages to other sessions per message from you.** The parent keeps messages to children few and complete.
- **About ten automatic wake-ups in a row.** After a run of turns started by children's notes, with no word from you, the next one is not delivered. Your next message keeps it going.
- **Idle sessions can be expensive to message.** A cost guard can block a message to a session idle for over a day. Signalman sets the final title and state when they change, not later. See [Troubleshooting](troubleshooting.md#idle-sessions-and-the-cost-guard).
- **Session names** take only lowercase letters, digits and `-`, at most 24 characters. Children are named `sm-<ticket id>`, shortened when needed.
- **A child cannot run on a stronger model than its parent.** Run the parent on the model your hardest ticket needs.
