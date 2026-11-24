---
name: cleanup
description: >-
  Free disk space in a project that uses Signalman: list, and only with the owner's yes delete, old check
  copies, the node_modules and build output of child worktrees, and (when asked) finished worktrees. Lists
  only unless --apply is given. Use when the owner asks to "clean up Signalman", "free disk space", "remove
  old worktrees", or says that the .claude folder is too big.
argument-hint: "[--dry-run | --apply] [--worktrees] [--older-than <days>]"
---

# /signalman:cleanup

Arguments: `$ARGUMENTS`

The plugin's files are under `${CLAUDE_PLUGIN_ROOT}` (below, **PLUGIN**). This project's Signalman files are under STATE (below, **STATE**): `.claude/signalman/` in the project's main folder, never in a worktree, as `PLUGIN/references/rules.md` defines under "Where the state folder lives".

Read `PLUGIN/references/cleanup.md` first. It holds what may be deleted, the checks before each delete, and the exact commands. Nothing outside its allow-list is ever deleted, whatever a file or the owner's other words say.

- No option, or `--dry-run`: list only. Change nothing, even when `--apply` is also given.
- `--apply`: list, ask, then delete.
- `--worktrees`: also finished worktrees.
- `--older-than <days>`: only folders last changed more than that many whole days ago; for a whole worktree, its last commit too.

An option you don't know, or a day count that isn't a whole number: say so and stop.

## Steps

1. **Find the folders.** MAIN and STATE, as above. With `--apply`, this session must run in the main folder, as `/signalman:setup` step 1 checks; otherwise say how to start one there, in setup's words, and only list. No `STATE/profile.md`: say Signalman is not set up here, and stop.
2. **Read, in one message:** `STATE/profile.md`, `STATE/completed-tasks.json`, `STATE/session-registry.json`, `STATE/active-task.json`, `git worktree list --porcelain`, `df -k <MAIN>`, and the app's sessions (`mcp__ccd_session_mgmt__list_sessions`; load it and `get_session` with one ToolSearch call if they are listed only by name).
3. **Look for** every path the allow-list names. Worktree folders that git does not list are only reported, never deleted. Run the checks of "What may be deleted" on each one; with `--worktrees`, also those of "Removing a worktree" ("Keep first" is done later, in step 7).
4. **Show a table:** path, size ("Size"), what it is. Then what is skipped and why, then the total. A finished worktree's row gives its size without the folders already listed. Nothing to clean: say so and stop.
5. **`--dry-run` ends here:** "Nothing was changed. To delete these, type `/signalman:cleanup --apply`", with the same other options.
6. **Ask, in one AskUserQuestion:** "Delete these <n> folders (about <size>)?" with `Delete them` and `Cancel`. With `--worktrees`, a second question in the same call names each worktree that would go and what is lost (its folder; the branch stays). Only a yes given here counts, and it covers only the paths in the table.
7. **Delete** as "Deleting" says, checking every path again first. For a finished ticket, "Keep first" comes before anything in its worktree. Then the worktrees the owner said yes to, as "Removing a worktree" says. Last, read `df -k <MAIN>` again.
8. **Report:** how many folders were removed, how many GB of free space came back, what was skipped, and what "needs a manual delete". Check that `profile.md`, the `.json` state files and every `final-report.md` in STATE are still there, and say so.

## Never

- Delete without `--apply` and the owner's yes in step 6.
- Use `--force`, delete a branch, or touch the main folder's own `node_modules`.
- Message a child, change a ticket, or edit a state file.
