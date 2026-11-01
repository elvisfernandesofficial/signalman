---
name: setup
description: >-
  Set Signalman up in this project: ask once which ticket system it uses (ClickUp or none for now), read the
  project's rules to fill a project profile (integration and production branches, branch names, check
  commands, promotion steps), and create the git-excluded .claude/signalman/ folder with its state files.
  Use when the owner asks to set up, install into a project, or configure Signalman, e.g. "set up Signalman
  here", "configure Signalman", or when the parent skill finds no profile.
argument-hint: "[--show]"
---

# /signalman:setup

Arguments: `$ARGUMENTS`

The plugin's files are under `${CLAUDE_PLUGIN_ROOT}` (below, **PLUGIN**). This project's Signalman folder is STATE (below, **STATE**): `.claude/signalman/` in the project's main folder, never in a worktree, as `PLUGIN/references/rules.md` defines under "Where the state folder lives".

With `--show`: say what you found and the profile you would write, and write nothing.

## Steps

1. **The repository.** `git rev-parse --show-toplevel` and `git rev-parse --verify HEAD` must pass; otherwise say "Signalman needs a git repository with at least one commit" and stop. Note `git rev-parse --path-format=absolute --git-common-dir` (in a worktree it is the main checkout's `.git`; without the flag the main checkout prints a relative `.git`).

   **Main folder or worktree.** The main folder is the parent directory of that `.git`. Compare it with `--show-toplevel`, with slashes made the same and, on Windows, ignoring case. If they differ, this session runs in a worktree: stop before any question or write (with `--show`, go on reading but still say this first) and tell the owner, in these words or close to them:

   > This session runs in a worktree (`<toplevel>`), not in the project's main folder (`<main folder>`). Signalman's setup and parent must run in the main folder. The app will not let this session write there or move there, and a session started from this one would land in a worktree too, so you need to start one yourself:
   >
   > 1. In the Claude desktop app, start a new session in the Code tab.
   > 2. Pick the folder `<main folder>`.
   > 3. Make sure the worktree option is off.
   > 4. In that session, type `/signalman:setup`.
   >
   > Meanwhile this session can still run `/signalman:setup --show`, which only reads and writes nothing.

   Give both paths in full, as absolute paths in the owner's system's style.
2. **Read the project, in one message:** `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md`, `.claude/rules/`, `.claude/settings.json`, `package.json` or the stack's equivalent, `.github/workflows/`, `git branch -a`, `git remote -v`, and `STATE/profile.md` if it exists.
3. **Say what you found**, a few short lines, each marked *found in <file>* or *guess*:
   - integration branch (where ticket branches merge) and production branch (what "promote" means), or that the project has only one;
   - branch name pattern for ticket branches;
   - the check commands that must pass before a merge;
   - the checks source (`PLUGIN/references/checks.md`): suggest `local + github` when `.github/workflows/` exists, otherwise `local`;
   - how promotion works and how a production build is confirmed;
   - project rules the children must keep.
4. **Ask, in one AskUserQuestion call**, only what you could not find:
   - "Which ticket system does this project use?" with the options `ClickUp`, `None (local files only)`. GitHub Issues, Jira and Monday.com are planned: if the owner picks Other and names one, say it is not supported yet and offer `None` meanwhile.
   - any branch or check command you only guessed.
5. **For ClickUp:** follow `PLUGIN/adapters/clickup.md` "Setup" to find the list and the status words. Never ask for a token in chat: the ClickUp connector holds its own sign-in.
6. **Write, with Write and Edit only (never shell redirects; they can break UTF-8 on Windows):**
   - `STATE/profile.md` from `PLUGIN/templates/profile.example.md`, every value filled or marked `none`.
   - `STATE/active-task.json` holding `null`. `PLUGIN/templates/active-task.json` shows its shape while a task is active.
   - `STATE/session-registry.json` and `STATE/completed-tasks.json` from their templates (empty arrays). Each registry entry is `{ "taskId", "taskName", "childSessionId", "childName", "state", "launched" }`; each completed entry is `{ "taskId", "taskName", "childSessionId", "pr", "mergeCommit", "completed", "promoted" }`.
   - The line `/.claude/signalman/` in `<git-common-dir>/info/exclude` (Edit to add it, or Write the file if absent). Not in the shared `.gitignore`: the state is this machine's.
   An existing profile keeps every value the owner set; change only what they agree to, and say each change in one line.
7. **Close** with one line: Signalman is ready, and the owner starts with `DISCUSS TASK <id>` or `BEGIN TASK <id>`.

## Never

- Change `.claude/settings*.json`, hooks, `CLAUDE.md` or any project rule file.
- Write anything outside `STATE/` and the exclude file.
- Run the project's checks or builds: setup only reads.
