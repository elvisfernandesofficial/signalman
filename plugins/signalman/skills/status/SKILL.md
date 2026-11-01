---
name: status
description: >-
  Show where Signalman stands in this project without changing anything: the active ticket, its state, the
  child session, the branch and pull request with their checks, what waits for the owner, and the tickets
  finished so far. Use when the owner types TASK STATUS, or asks "where are we?", "what's the state of the
  ticket?", "which child is working on what?".
---

# /signalman:status

The plugin's files are under `${CLAUDE_PLUGIN_ROOT}` (below, **PLUGIN**). This project's Signalman files are under STATE (below, **STATE**): `.claude/signalman/` in the project's main folder, never in a worktree, as `PLUGIN/references/rules.md` defines under "Where the state folder lives". Status only reads, so it works from a worktree too: it still reads STATE in the main folder.

A status report changes nothing: no messages to children, no titles, no tickets, no files.

**One message of reads:** `STATE/profile.md`, `STATE/active-task.json`, `STATE/session-registry.json`, `STATE/completed-tasks.json`; `git fetch` then `git log -1 --format="%h %s" <branch>` for the active branch; `gh pr list --head <branch> --json number,url,state,headRefOid,statusCheckRollup` when the profile says the project uses pull requests; `mcp__ccd_session_mgmt__get_session` for the active child (load it with ToolSearch first if it is listed only by name); once per conversation, the two version reads in `PLUGIN/references/updates.md`.

Then, starting with the status line and STATE lines as `PLUGIN/templates/status-line.md` says (never a banner or widget):

- **Active task:** ticket id and name (as a link when the adapter gives one), state, branch and its last commit, the pull request with each check by name, and the child as `[<title>](#local_<id>)` with whether it still exists.
- **What waits for the owner**, written out in full, or "Nothing needed from you." When the state is NOT LIVE / BLOCKED, end with the one next step, as `PLUGIN/templates/status-line.md` says.
- **Other children** in the registry whose state is not DONE, one line each.
- **Finished:** the last three entries of `completed-tasks.json`, one line each.
- **A newer Signalman**, once per conversation, in the words of `PLUGIN/references/updates.md`, when one is out.

Where STATE and git disagree (the registry says merged but git shows no merge commit, say), trust git and say so.
