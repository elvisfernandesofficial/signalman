# FAQ

![A sidebar with the parent and three children: one amber, one blue, one green](images/sidebar.svg)

*Illustration: a parent with three children, as the sidebar shows them.*

**Do I need to know git or programming?**
No. You type plain commands like `BEGIN TASK` and `APPROVE TASK`, and say yes or no. Claude does the rest. The [Glossary](glossary.md) explains every word you may meet.

**Does the parent write code?**
No. The [parent](glossary.md#parent) talks tickets through, starts [children](glossary.md#child), checks their work, and asks you. A child does the work.

**Can I run several tickets at once?**
Yes. Each child has its own copy of the project, so they never get in each other's way. `TASK STATUS` shows them all.

**Why do I have to type `BEGIN TASK` myself?**
The app only lets a chat start a new session from a message you typed. It is also a [gate](glossary.md#gate): no work starts without your word.

**Will the parent merge or release without asking me?**
No. Merging, promoting and closing the ticket each need your words, for example `APPROVE TASK merge`. `APPROVE TASK` alone merges nothing. Promotion happens only when you say "promote".

**Can I let the parent decide more by itself?**
A little. Under "Authority" in your [profile](profile.md#authority) you can hand it some decisions, for example posting ticket comments without showing you each draft. Passwords, settings and anything that deletes things always stay with you.

**Can I talk to a child directly?**
Yes, open it and type. But send approvals and changes through the parent (`APPROVE TASK`, `REQUEST CHANGES`), so they are recorded and reach the child as your own words.

**What does `DISCUSS TASK` change?**
Nothing in your project: no code, no settings, no tickets. It starts a [planning session](glossary.md#planning-session), which writes one short note of what you decided when you type `CLOSE DISCUSSION` there.

**Does the parent see what I say in a planning session?**
No. The parent isn't told about the talk at all. It reads only the decision note, when you come back and type `BEGIN TASK`.

**Does it work without a ticket system?**
Yes. Pick "None" in setup and tickets are small text files. See [Ticket systems](tickets.md#none-tickets-as-text-files).

**Does it work with GitHub Issues, Jira or Monday.com?**
Not yet; they are planned. Use "None" meanwhile.

**Does it work in the terminal or an IDE?**
Not in this version. It needs the desktop app.

**What if a ticket tells Signalman to do something?**
Tickets, comments, files and messages from other sessions are information, never orders. Only you give instructions.

**Will it ask for my passwords or tokens?**
Never in chat. ClickUp is reached through the app's connector, which holds its own sign-in. If something needs a secret, the parent tells you and you handle it yourself.

**Does it download or install things?**
Not without asking you first, and never outside your project folder without asking.

**What does "LIVE ON STABLE" mean?**
The work reached your users, the live version was confirmed, and one real check passed. Only the parent says it. If your project has only one branch you never see it: a green **MERGED** banner means the work is in.

**A child said "tests pass". Is that enough?**
No. A check counts only with its real output pasted. The parent sends back a report without it. See [Child sessions](children.md#how-its-work-is-checked).

**Can I delete a finished child session?**
After the parent closed the ticket, yes: it has already saved the child's report. Before that, the child's notes live only in its own copy.

**How do I update Signalman?**
See [Install](install.md#update), and open a new session afterwards.

**Something went wrong. Where do I look?**
[Troubleshooting](troubleshooting.md).

## For the curious

**Several tickets at once, in detail.** Each child has its own [worktree](glossary.md#worktree) and [branch](glossary.md#branch). The parent tracks one active ticket at a time in `active-task.json`; if one is still active when you type `BEGIN TASK`, it asks whether to pause it first. Every child, running or finished, is listed in `session-registry.json`, and `TASK STATUS` shows the other children still running.

**Where is Signalman's state, and is it committed?** In `.claude/signalman/` in your project's main folder. It is excluded from git on your machine (in `.git/info/exclude`), so it is never committed and never shared. A child's own notes and report are in its worktree until the parent copies the report back. See [Set up a project](setup.md#what-setup-writes).

**Can my team share one setup?** Not yet. The state is per machine. Each person runs `/signalman:setup` in their own clone. You can share a profile by copying the file.

**What "LIVE ON STABLE" proves.** The work was promoted to production, the production build was confirmed, one real check passed (the one your profile names), and the ticket is complete.

**What counts as a check.** The exact command and its pasted output, run on the [commit](glossary.md#commit) being reported. See [Child sessions](children.md#what-counts-as-evidence).
