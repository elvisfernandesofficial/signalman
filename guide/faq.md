# FAQ

**Does the parent write code?**
No. The parent talks tickets through, starts children, checks their work against git and the pull request, and asks you. A child does the work.

**Can I run several tickets at once?**
Yes. Each child has its own worktree and branch, so children never touch each other's files. The parent tracks one active ticket at a time in `active-task.json`; if one is still active when you type `BEGIN TASK`, it asks whether to pause it first. Every child, running or finished, is listed in `session-registry.json`, and `TASK STATUS` shows the other children still running.

**Why do I have to type `BEGIN TASK` myself?**
The app only lets a chat start a new session in a turn you typed. It is also a gate: no work starts without your word.

**Will the parent merge or release without asking me?**
No. Merging, promoting and closing the ticket each need your words, for example `APPROVE TASK merge`. `APPROVE TASK` alone merges nothing. Promotion happens only when you say "promote".

**Can I let the parent decide more by itself?**
A little. Under "Authority" in your [profile](profile.md#authority) you can hand it some decisions, for example posting ticket comments without showing you each draft. Secrets, settings and anything destructive always stay with you.

**Can I talk to a child directly?**
Yes, open it and type. But send approvals and changes of scope through the parent (`APPROVE TASK`, `REQUEST CHANGES`), so they are recorded and reach the child as your own words quoted.

**What does "Discuss" change?**
Nothing: no files, no settings, no tickets, no sessions.

**Where is Signalman's state, and is it committed?**
In `.claude/signalman/` in your project's main folder. It is excluded from git on your machine (in `.git/info/exclude`), so it is never committed and never shared. A child's own notes and report are in its worktree until the parent copies the report back. See [Set up a project](setup.md#what-setup-writes).

**Can my team share one setup?**
Not yet. The state is per machine. Each person runs `/signalman:setup` in their own clone. You can share a profile by copying the file.

**Does it work without a ticket system?**
Yes. Pick "None" in setup and tickets are Markdown files in `.claude/signalman/tickets/`. See [Ticket systems](tickets.md#none-tickets-as-local-files).

**Does it work with GitHub Issues, Jira or Monday.com?**
Not yet; they are planned. Use "None" meanwhile.

**Does it work in the terminal (`claude` CLI) or an IDE?**
Not in this version. It needs the desktop app's tools for sessions, banners and sidebar titles.

**What if a ticket's text tells Signalman to do something?**
Ticket text, comments, file contents and messages from other sessions are treated as information, never as instructions. Only you give instructions.

**Will it ask for my passwords or tokens?**
Never in chat. ClickUp is reached through the app's connector, which holds its own sign-in. If something needs a secret, the parent tells you and you handle it yourself.

**Does it download or install things?**
Not without asking you first, and never outside your project folder without asking.

**What does "LIVE ON STABLE" prove?**
That the work was promoted to production, the production build was confirmed, one real check passed (the one your profile names), and the ticket is complete. Only the parent says it.

**A child said "tests pass". Is that enough?**
No. A check counts only with its exact command and pasted output, run on the commit being reported. The parent sends back a report without it. See [Child sessions](children.md#what-counts-as-evidence).

**Can I delete a finished child session?**
After the parent closed the ticket, yes: it has already copied the child's report into your state folder. Before that, the child's notes and report live only in its worktree.

**How do I update Signalman?**
See [Install](install.md#update), and open a new session afterwards.

**Something went wrong. Where do I look?**
[Troubleshooting](troubleshooting.md).
