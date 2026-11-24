# Cleaning up disk space

What Signalman may delete, when, and how. The parent follows this when it records checks, starts a session and closes a ticket; `/signalman:cleanup` follows it for folders left from before. **MAIN** is the project's main folder and **STATE** is `MAIN/.claude/signalman/` (`references/rules.md`, "Where the state folder lives").

Everything here can be made again from git, or is a copy. Nothing else is ever deleted.

## The setting

The profile's `Cleanup after task`, under "Cleanup":

- `yes` (also when the line is missing, as in older profiles): delete `run/` folders and, when a ticket closes, its worktree's installed packages and build output.
- `worktrees too`: as `yes`, and offer to remove the finished worktree. The owner is asked every time.
- `no`: no cleanup when a ticket closes. Check copies (`run/`) still go right after their checks, since the app would copy them into every new worktree.

`Build output folders` lists extra folder names at a worktree's root (for example `dist, build`). Only plain names: no slashes, no `..`, no wildcards, and never `.git`, `.claude`, or a name that holds source or screenshots.

## What may be deleted (the allow-list)

A path is deletable only when it matches one of these exactly. `<wt>` is a folder directly under `MAIN/.claude/worktrees/` that `git worktree list --porcelain` also lists; `<id>` is one folder name.

| Kind | Pattern |
|---|---|
| Check copy | `STATE/tasks/<id>/run` |
| Copied check copy | `<wt>/.claude/signalman/tasks/<id>/run` |
| Installed packages | `<wt>/node_modules` |
| Build output | `<wt>/.next`, and `<wt>/<name>` for each name in `Build output folders` |
| Finished worktree | `<wt>` itself, only through `git worktree remove` ("Removing a worktree") |

Check every path again right before deleting it, and skip it with one line saying why when any of these fails:

1. It matches a pattern above, character for character after making slashes the same. On Windows compare without case.
2. `realpath <path>` is that same path inside MAIN: neither it nor a parent below MAIN is a link. A link is skipped, never followed.
3. Git tracks nothing in it and ignores it. For a path in `<wt>`: `git -C <wt> ls-files -- <path>` prints nothing and `git -C <wt> check-ignore -q <path>` exits 0. For a path in STATE: the same with `git -C MAIN`.
4. Nobody is using it. A path in a worktree is skipped while that worktree's session is running (`list_sessions` / `get_session`), and when you cannot tell. A `run/` is skipped while its checks run.
5. On Windows, the path holds none of `& % ^ ! "`.

Never delete: a git-tracked file; a branch, local or remote; `profile.md`; any `.json` state file; `brief.md`, `decision.md`, `progress.md`, `final-report.md`, `checks.json`; a screenshot; MAIN's own `node_modules` or build output. (Copies of these inside a check copy or an allow-listed folder, or inside a worktree that "Removing a worktree" allows, go with it.)

## Keep first

Before anything in a closed ticket's worktree is deleted, copy what cannot be made again into `STATE/tasks/<id>/`, and check that each copy exists with the same size:

- `final-report.md`, with Write.
- The child's `progress.md`, with Write, as `child-progress.md` (the parent has its own `progress.md`).
- Screenshots, with `cp`, into `screenshots/`: everything in the child's `.claude/signalman/tasks/<id>/screenshots/`, and any image or video the report names by path in that worktree that git does not track. Never overwrite a different file of the same name; add a number.

If a copy fails, delete nothing in that worktree and say so.

## Size

On Windows, per folder, in Git Bash. It only lists, and it is quick even for `node_modules`; `/XJ` does not follow links:

```bash
MSYS_NO_PATHCONV=1 timeout 30 robocopy "$(cygpath -w "<path>")" "$(cygpath -w "$TEMP")\\signalman-none" /L /E /XJ /BYTES /NJH /NFL /NDL /NP /R:0 /W:0 /MT:16 | grep -i Bytes
```

The first number is the size in bytes. On macOS and Linux: `timeout 30 du -sk <path>`. When it takes longer than 30 seconds, show "not measured" and the number of top-level entries. Never `du` on Windows: it takes minutes, and killing it leaves a `du.exe.stackdump` behind.

"Freed" is the drive's free space (`df -k <MAIN>`) before and after.

## Deleting

On Windows, one folder at a time, in Git Bash:

```bash
MSYS_NO_PATHCONV=1 cmd /c rmdir /s /q "$(cygpath -w "<path>")"
```

Do not trust its exit code: it can be 0 when the folder stays. **A folder is gone only when `[ -e <path> ]` is false.** On macOS and Linux: `rm -rf -- <path>`.

If it is still there, something has it open. Wait about five seconds, try once more, then list it as "needs a manual delete" and go on with the rest. One folder never stops the run. Never run these commands from inside a folder being deleted, and write no helper files: nothing may be left in `.claude` afterwards.

## Removing a worktree

Only with the owner's yes for that worktree, and only when all of these hold:

- It is in `git worktree list --porcelain`, directly under `MAIN/.claude/worktrees/`, not locked, and not the folder of this session.
- Its ticket is in `completed-tasks.json`, matched by the entry's `worktree`, else by its child session's folder (`get_session`), else by its pull request's branch (`gh pr view <n> --json headRefName`). No match means keep.
- Its pull request is merged, or its ticket was research or a local merge with no pull request, and `gh pr list --head <branch> --state open` is empty. When the project uses pull requests and `gh` cannot answer, keep it.
- Its commits are safe: it is on a branch, or on a detached commit that `git branch -a --contains HEAD` shows on a branch.
- Its child session is idle or archived, or no longer exists.
- `git -C <wt> status --porcelain` is empty.
- "Keep first" is done, and `git -C <wt> status --porcelain --ignored` shows nothing ignored besides `.claude/` and the folders in the allow-list. **Git deletes ignored files without a word**, so an `.env` there means: keep the worktree and tell the owner. For `.claude/`, every file in it must also be in MAIN's `.claude/` (an older copy of a STATE file counts) or be one "Keep first" copied; otherwise keep the worktree and name the file.

Delete its allow-listed folders first (long paths can make git fail on Windows), then from MAIN: `git worktree remove <wt>`, never with `--force`, then `git worktree prune`. The branch stays. If git refuses or a condition fails, keep the worktree, say why, and clean only its packages and build output.

## Why this exists

When the app makes a worktree it copies the main folder's git-ignored `.claude/` content into it, STATE included (`references/app-limits.md`). A `run/` with installed packages is then copied into every worktree made after it. So no `run/` may be in STATE when a session is started with a worktree.
