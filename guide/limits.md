# Limits

What Signalman can't do yet, or does in a particular way because of how the Claude app works.

![A sidebar with the parent and three children: one amber, one blue, one green](images/sidebar.svg)

*Illustration: the sidebar titles and banners need the desktop app.*

## What Signalman can't do yet

- **Desktop app only.** It doesn't work in a plain [terminal](glossary.md#terminal) or an IDE yet.
- **Two ticket systems:** ClickUp, or none (text files). GitHub Issues, Jira and Monday.com are planned.
- **Its rules are instructions, not locks.** "Children never mark a ticket done" is something the sessions follow, not something the app enforces.
- **Sidebar titles depend on the parent** remembering to change them. `TASK STATUS` always gives the true state.
- **Banner colours come from the app's theme.** Signalman can't pick its own colours.

## How the app shapes the work

- **You type every start.** A new child only starts from a message you typed yourself (`BEGIN TASK`).
- **Setup and the parent need the main folder.** See [Set up a project](setup.md).
- **About ten in a row.** The parent can send about ten messages to children, and be woken by children about ten times in a row, for each message from you. If it goes quiet, type anything, for example `TASK STATUS`.
- **Old sessions can be expensive to wake.** The app may block a message to a session that has been idle for over a day.
- **A child can't use a stronger model than its parent.** Run the parent on the model your hardest ticket needs.

## For the curious

Some of these limits were measured on other projects and are still being re-checked for Signalman.

- **Why desktop only.** Starting child sessions, the coloured banners and the sidebar titles use the desktop app's own tools. In a plain terminal Signalman would need a text-only status line, which isn't built yet.
- **Rules as words.** A later add-on with hooks could enforce the hard rules, and could set sidebar titles automatically.
- **You type every start.** The app lets a chat start a new session only in a turn you typed. So a child is never started from a turn the app opened on its own (for example when a child's note woke the parent).
- **The main folder.** A session the app put in a [worktree](glossary.md#worktree) can't write the main folder or move there, and the sessions it starts land in worktrees too. Signalman spots this and tells you to start a session on the main folder yourself. See [Set up a project](setup.md#why-the-main-folder).
- **A child's notes stay in its own worktree.** The app doesn't let a session in a worktree write into another checkout. So a child's `progress.md` and `final-report.md` live in its own worktree, and the parent copies the report into your state folder when it closes the ticket.
- **The parent sees only the start of a child's note.** The app's note to the parent quotes only the first 400 characters of the child's report. The parent reads the full report from the child's files, and the child puts its state first so the short note is still useful.
- **About ten messages to other sessions per message from you.** The parent keeps its messages to children few and complete.
- **About ten automatic wake-ups in a row.** After a run of turns started by children's notes, with no word from you, the next one is not delivered. Your next message keeps it going.
- **Idle sessions.** A cost guard can block a message to a session idle for over a day. Signalman sets the final title and state when they change, not later. See [Troubleshooting](troubleshooting.md#idle-sessions-and-the-cost-guard).
- **Session names** take only lowercase letters, digits and `-`, at most 24 characters. Children are named `sm-<ticket id>`, shortened when needed.
