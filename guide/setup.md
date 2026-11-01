# Set up a project

You set Signalman up once per project. Setup reads your project, asks you a few questions, and writes a small folder of notes that only your machine sees.

## Start the right session

Setup, and later the parent, must run in a session opened on the project's **main folder**, with the app's **worktree option off**:

1. In the Claude desktop app, open the **Code** tab and start a new session.
2. Pick your project's own folder, for example `C:\work\my-app` (not a folder under `.claude\worktrees\`).
3. Make sure the worktree option is **off** for this session.
4. Type:

   ```
   /signalman:setup
   ```

### Why the main folder

The parent keeps the project's Signalman state (the profile, the active ticket, every brief) in one place: `.claude/signalman/` in the main folder. Each child then gets its own worktree, so children never touch each other's files.

A session the app put in a worktree cannot do the parent's job. The app does not let it write into the main folder, does not let it move there, and sessions it starts land in worktrees of their own as well. So Signalman checks first. If setup (or the parent) finds itself in a worktree, it stops before asking or writing anything and tells you what to do, for example:

> This session runs in a worktree (`C:\work\my-app\.claude\worktrees\brave-curie-1a2b3c`), not in the project's main folder (`C:\work\my-app`). Signalman's setup and parent must run in the main folder. The app will not let this session write there or move there, and a session started from this one would land in a worktree too, so you need to start one yourself:
>
> 1. In the Claude desktop app, start a new session in the Code tab.
> 2. Pick the folder `C:\work\my-app`.
> 3. Make sure the worktree option is off.
> 4. In that session, type `/signalman:setup`.
>
> Meanwhile this session can still run `/signalman:setup --show`, which only reads and writes nothing.

Do what it says. Nothing was changed.

## What setup does

1. **Checks the repository.** It needs a git repository with at least one commit. Without one it says "Signalman needs a git repository with at least one commit" and stops.
2. **Reads your project** in one go: `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md`, `.claude/rules/`, `.claude/settings.json`, `package.json` (or your stack's equivalent), `.github/workflows/`, your branches and remotes, and an existing profile if there is one.
3. **Tells you what it found**, a few short lines, each marked *found in &lt;file&gt;* or *guess*:
   - the integration branch (where ticket branches merge) and the production branch (what "promote" means), or that you have only one;
   - how ticket branches are named;
   - the checks that must pass before a merge;
   - how you promote, and how you confirm a production build;
   - project rules the children must keep.
4. **Asks you, in one question box,** only what it could not find. It always asks which ticket system you use: **ClickUp** or **None (local files only)**. GitHub Issues, Jira and Monday.com are planned; if you name one of them, it says it is not supported yet and offers None for now.
5. **For ClickUp:** lists your workspace's spaces, folders and lists and asks which list holds this project's tickets, then reads that list's statuses and asks which one means "in progress", which "in review" (or none), and which "done". See [Ticket systems](tickets.md).
6. **Writes the state folder** (below).
7. **Closes** with one line: Signalman is ready, and you start with `DISCUSS TASK <id>` or `BEGIN TASK <id>`.

Setup only reads your project. It never runs your checks or builds, never changes `CLAUDE.md`, `.claude/settings*.json`, hooks or any rule file, and writes nothing outside its own folder and git's exclude file.

### Just looking: `--show`

```
/signalman:setup --show
```

Says what it found and the profile it would write, and writes nothing. Safe to run anywhere, even in a worktree session.

### Running setup again

Run `/signalman:setup` again whenever your branches, checks or ticket list change. An existing profile keeps every value you set; setup changes only what you agree to and names each change in one line. You can also edit `profile.md` by hand: see [The project profile](profile.md).

## What setup writes

Everything goes into `.claude/signalman/` in your project's main folder: the folder you cloned, not a worktree. Signalman finds it from `git rev-parse --git-common-dir`, so every session, in the main folder or in a worktree, points at the same place. It never goes inside a worktree, because the app deletes a worktree's files when it archives the session, and Signalman's state would go with them.

| File | What it holds |
|---|---|
| `profile.md` | Everything specific to this project: ticket system, branches, checks, promotion, rules, permissions, tone. See [The project profile](profile.md). |
| `active-task.json` | The ticket being worked now, or `null`. |
| `session-registry.json` | One entry per child started: ticket, child session, state, date. Starts empty. |
| `completed-tasks.json` | Finished tickets: pull request, merge commit, date, whether promoted. Starts empty. |
| `tasks/<ticket id>/` | Created later, one folder per ticket: the child's `brief.md`, the parent's `progress.md`, and the child's `final-report.md` once the ticket is closed. |
| `tickets/` | Only with no ticket system: one Markdown file per ticket. See [Ticket systems](tickets.md). |

Setup also adds the line `/.claude/signalman/` to git's local exclude file (`.git/info/exclude`), so the folder never shows up in `git status` and is never committed. It is not added to the shared `.gitignore`: this state belongs to your machine, not to the project's history. Other people on the team run their own setup.

Write these files only through the app (Signalman writes them with its own file tools). If you edit them by hand, keep them in UTF-8.

## In a worktree session

To sum up what a worktree session can and cannot do with Signalman:

- `/signalman:setup` and the parent stop at once and tell you to start a session on the main folder.
- `/signalman:setup --show` works: it reads and writes nothing.
- Children *always* run in worktrees. That is by design: each child gets its own worktree from the app, and keeps its notes and report there (see [Child sessions](children.md)).

## Next

Read [The lifecycle, banners and sidebar](lifecycle.md), then run [your first ticket](first-ticket.md).
