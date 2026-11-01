# The Signalman user guide

Signalman runs your project's tickets as a small team of Claude sessions in the Claude desktop app. One **parent** session acts as the project manager. For each ticket it starts one **child** session that does the work on its own branch. You, the **owner**, give the commands and approve each step. You always see where things stand: a coloured banner at the top of every message, and a coloured dot in each session's title in the sidebar.

New here? Read the pages in this order: install, setup, then lifecycle. That is enough to run your first ticket from start to finish. The other pages are there when you need them.

## Pages

- [Install, update and uninstall](install.md): what you need, how to add Signalman to the app, how to get new versions.
- [Set up a project](setup.md): run `/signalman:setup` once per project, what it asks and what it writes.
- [Commands](commands.md): every command you type to the parent, with an example and what changes.
- [The lifecycle, banners and sidebar](lifecycle.md): the states a ticket goes through, what each banner and sidebar dot means, and what you do at each gate.
- [Your first ticket, start to finish](first-ticket.md): one ticket walked through end to end.
- [The project profile](profile.md): `profile.md` field by field, and who decides what (Authority).
- [Child sessions](children.md): what a child does, where it works, its brief, notes and report, and what counts as evidence.
- [Ticket systems](tickets.md): ClickUp, or no ticket system at all; the five ticket actions and the status words.
- [Versions and releases](releases.md): version numbers, updating, and the changelog.
- [Troubleshooting](troubleshooting.md): worktree blocks, refused steps in auto mode, idle sessions, long paths on Windows, a child that never reports.
- [Limits](limits.md): what Signalman cannot do yet, and why.
- [FAQ](faq.md): short answers to common questions.

## Words used in this guide

| Word | Meaning |
|---|---|
| Owner | You, the person who types the commands and approves. |
| Parent | The session that manages the tickets. It never builds anything itself. |
| Child | A session that does one ticket. One child per ticket. |
| Main folder | Your project's own folder, the one you cloned, for example `C:\work\my-app`. |
| Worktree | An extra working copy of the same repository in another folder, with its own branch. The app can give each session one. |
| Integration branch | The branch ticket branches merge into, for example `dev`. |
| Production branch | What your users get, for example `main` or `stable`. "Promote" means moving work from the integration branch to this one. |
| Gate | A point where the work stops until you say yes. |
