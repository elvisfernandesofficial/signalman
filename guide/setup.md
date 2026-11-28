# Set up a project

You set Signalman up once per project. It takes a minute: Signalman looks at your project, asks one or two questions, and writes a few notes that stay on your computer.

## 1. Open the right session

Setup must run in a [session](glossary.md#session) on your project's **[main folder](glossary.md#main-folder)**, with the **worktree option off**.

If the session you're in already is one, just use it: any such session can be the parent. Otherwise, start one:

1. In the Claude app, open the **Code** tab and start a new session.
2. Pick your project's own folder, for example `C:\work\my-app`. Not a folder inside `.claude\worktrees\`.
3. Make sure the worktree option is **off**.

This is the same session you will use as the [parent](glossary.md#parent) later.

Coming from another parent-child setup? See [Switching to Signalman](switching-to-signalman.md).

If you get it wrong, Signalman stops before changing anything and tells you exactly what to do:

![Signalman's message in a worktree session, telling you to open the main folder instead](images/setup-worktree-warning.svg)

*Illustration: setup in the wrong kind of session. Do what it says: start a new session on the main folder.*

## 2. Type the setup command

```
/signalman:setup
```

## 3. Answer its questions

Every question puts the simple choice first, marked **(Recommended)**. If you're not sure, pick that one.

**If your folder isn't a git repository yet,** Signalman asks first whether to make it one. Pick **Yes**: it runs `git init` and saves everything in the folder as a first version, leaving out passwords, keys, big generated folders and its own notes folder. An empty folder works too: the first version is then simply empty. It never does this without your yes.

![Setup saying the folder isn't a git repository yet and offering to make it one](images/setup-make-repo.svg)

*Illustration: setup offering to make your folder a git repository.*

Then Signalman tells you, in a few short lines and plain words, what it found in your project: which [branch](glossary.md#branch) finished work goes into, which branch your users get, how ticket branches are named, and which [checks](glossary.md#checks) must pass. Each line says *found in* a file, or *guess*. If your project has no rule for branch names, it suggests `ticket/{id}-{short-name}`, for example `ticket/T-001-footer-version`.

Then it asks, in one question box, only what it could not find. It always asks which ticket system you use:

- **None (local files only) (Recommended)**: the simplest. Tickets are small text files on your computer.
- **ClickUp**: if your tickets are in ClickUp and the ClickUp [connector](glossary.md#connector) is connected in the app. Signalman then asks which ClickUp list holds your tickets, and which of its statuses mean "in progress", "in review" and "done".

![Setup listing what it found and asking which ticket system the project uses](images/setup-questions.svg)

*Illustration: setup's question box.*

GitHub Issues, Jira and Monday.com are planned. If you name one, Signalman says it isn't supported yet and offers None for now.

The same box can hold a few more questions:

- **Do you have a handover file from an earlier setup?** Asked only the first time. If you used another way of running Claude sessions before and it left notes (often `handover.md`), pick **Yes**, or give its path under Other. Signalman reads it for your branches, checks and rules, lists the open work it mentions, and shows you what it took before writing anything. It never starts work or changes tickets from it. Otherwise pick **No**.
- **How should finished work go into your project?** Asked only when your project is on GitHub but the GitHub CLI isn't installed or signed in. Pick **Merge on this computer (Recommended)**: no pull requests, everything happens on your computer. You can switch later.
- Anything it only guessed, such as a branch name.

## 4. Done

Setup ends with one line: Signalman is ready. Start with `DISCUSS TASK <id>` or `BEGIN TASK <id>`.

If a newer Signalman is out, setup also says so once, with the two lines to paste into a terminal. See [Troubleshooting](troubleshooting.md#a-newer-signalman-is-out).

It's worth opening the settings file it wrote once, `.claude/signalman/profile.md`, and fixing anything that looks wrong. See [The project profile](profile.md).

## Run it again any time

Run `/signalman:setup` again when your branches, checks or ticket list change. It keeps everything you already set and tells you, one line each, what it would change.

To only look, without writing anything:

```
/signalman:setup --show
```

This works in any session, even in a worktree.

## What setup never does

It only reads your project. It never runs your checks or builds, never changes `CLAUDE.md`, your settings, hooks or rule files, and writes nothing outside its own folder (plus one line in git's exclude file, below). The one exception is making your folder a git repository, and only when you say yes.

## Next

Read [Status line, sidebar and the steps of a ticket](lifecycle.md), then run [your first ticket](first-ticket.md).

## For the curious

### Why the main folder

The parent keeps all of Signalman's notes for the project (the profile, the active ticket, every brief) in one place: `.claude/signalman/` in the main folder. Each [child](glossary.md#child) gets its own [worktree](glossary.md#worktree), so children never touch each other's files.

A session the app put in a worktree can't do the parent's job. The app doesn't let it write into the main folder, doesn't let it move there, and sessions it starts land in worktrees of their own too. So Signalman checks first, and in a worktree it stops before asking or writing anything. In a worktree session:

- `/signalman:setup` and the parent stop at once and tell you to start a session on the main folder.
- `/signalman:setup --show` works: it reads and writes nothing.
- Children *always* run in worktrees. That is by design (see [Child sessions](children.md)).

### Everything setup does, in order

1. **Checks the repository.** It needs a git repository with at least one commit. Without one it offers to make it: `git init`, then at once the exclude line for its own folder (below), so its notes are never saved in the first version, a `.gitignore` for secrets and generated folders if needed, and a first commit of what's there. In an empty folder that first commit is empty (`git commit --allow-empty`). Only on your yes; on no, it stops.
2. **Reads your project** in one go: `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md`, `.claude/rules/`, `.claude/settings.json`, `package.json` (or your stack's equivalent), `.github/workflows/`, your branches and remotes, whether the GitHub CLI is signed in (`gh auth status`), and an existing profile if there is one. It also checks, once, whether a newer Signalman is out: it compares `claude plugin details signalman` with the latest release tag on GitHub.
3. **Tells you what it found**, in plain words, each line marked *found in &lt;file&gt;* or *guess*: the branch finished work goes into (the integration branch) and the branch your users get (the production branch), or that you have only one; how ticket branches are named (`ticket/{id}-{short-name}` if your project has no rule); the checks that must pass before work goes in; whether work goes in through pull requests or is merged on your computer; how work gets to your users (promotion), and how you confirm it arrived; project rules the children must keep.
4. **Asks you, in one question box,** only what it could not find, and always the ticket system. The first time, it also asks about a handover file.
5. **Reads the handover file**, if you have one, as notes only: it fills the profile from it where your project's files left a guess, lists the open work, and shows you what it took before writing.
6. **For ClickUp:** lists your workspace's spaces, folders and lists, asks which list holds this project's tickets, then reads that list's statuses and asks which mean "in progress", "in review" (or none) and "done". See [Ticket systems](tickets.md).
7. **Writes the [state folder](glossary.md#state-folder)** (below), and the exclude line if step 1 didn't already. A new profile's tone is `plain everyday words`. What children may do without asking fits how work goes in: push and open a pull request, or, with merges on your computer, just commit to their own ticket branch.
8. **Closes** with one line saying Signalman is ready, plus the update notice if there is one.

An existing profile keeps every value you set; setup changes only what you agree to and names each change in one line.

### What setup writes

Everything goes into `.claude/signalman/` in your project's main folder, never inside a worktree: the app deletes a worktree's files when it archives the session, and Signalman's notes would go with them. Signalman finds the main folder from `git rev-parse --git-common-dir`, so every session, in the main folder or in a worktree, points at the same place.

| File | What it holds |
|---|---|
| `profile.md` | Everything specific to this project: ticket system, branches, checks, promotion, rules, permissions, tone. See [The project profile](profile.md). |
| `active-task.json` | The ticket being worked now, or `null`. |
| `session-registry.json` | One entry per child started: ticket, child session, state, date. Starts empty. |
| `completed-tasks.json` | Finished tickets: pull request, merge commit, date, whether promoted. Starts empty. |
| `tasks/<ticket id>/` | Created later, one folder per ticket: the child's `brief.md`, the parent's `progress.md`, and the child's `final-report.md` once the ticket is closed. |
| `tickets/` | Only with no ticket system: one Markdown file per ticket. See [Ticket systems](tickets.md). |

Setup also adds the line `/.claude/signalman/` to git's local exclude file (`.git/info/exclude`), so the folder never shows up in `git status` and is never committed. It is not added to the shared `.gitignore`: these notes belong to your machine, not to the project's history. Other people on the team run their own setup.

Signalman writes these files with its own file tools. If you edit them by hand, keep them in UTF-8.
