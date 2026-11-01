# Limits of the Claude desktop app that shape the workflow

Some of these come from other projects' measurements (marked *reported*) and have not been re-measured for Signalman yet. Re-check them before launch and move each to *seen* with the date.

| Limit | What Signalman does | Source |
|---|---|---|
| A chat can start a session only in a turn the owner typed. In a turn opened by a child's note or a background event, the app offers a card instead. | `BEGIN TASK` is always the owner's own message. A child is never started from a woken turn; offer it instead. | App instructions |
| The parent's note from a child quotes only the first 400 characters of the child's report. | The parent reads the full report with `list_events` and the task files. The child starts its recap with `STATE <state> · <id>`. | App instructions, seen |
| At most 10 messages from a chat to other sessions per message the owner writes. | Keep messages to children few and complete. Say so when close to the limit. | *reported* (baton D-33) |
| At most 10 wake-ups of a chat in a row without a word from the owner; the eleventh turn end is not delivered. | After a run of automated turns, say in one line that the owner's word keeps it going. | *reported* (baton D-56) |
| Session `name` takes only `a-z`, `0-9` and `-`, at most 24 characters. | Children are named `sm-<ticket id>`, lowercased and shortened when needed. | *reported* (baton D-21) |
| A child cannot run on a model above the parent's. | Run the parent on the model the hardest ticket needs. | *reported* (baton README) |
| Messaging a session idle for over a day can be blocked by a cost guard, since it re-reads a cold prompt cache. | Set each child's title and final state when its state changes, not later. | Seen in fernandes.studio |
| The app's session tools often arrive deferred. | Load them all with one ToolSearch call before deciding one is missing. | Seen |
| Banners rely on the app's CSS variables (`--bg-success` and the like). | Use only the variables in `templates/status-banner.md`. | Seen |
| Writing JSON through a shell redirect on Windows can leave non-UTF-8 bytes. | Write state files with Write and Edit only. | *reported* (baton README) |
| A session in its own worktree may read another checkout's files but not write them: the app's hook refuses Edit and Write there ("belongs to a different worktree"). | Each child keeps `progress.md` and `final-report.md` in its own worktree at `.claude/signalman/tasks/<id>/`, never committed, and gives their absolute paths in its final message. The parent reads them there and copies the report into its own state folder before the child's worktree goes. | *seen* 2026-11-01 (ticket 14za3vjvyv5) |
| A session the app put in a worktree cannot write the main folder's `.claude\` or `.git\`, cannot move there (`change_directory` is refused), and sessions it starts land in a worktree too, even with `cwd` set to the main folder and `use_worktree: false`. | Setup step 1 and the parent's "Before anything else" compare the repository top level with the main folder and, in a worktree, stop at once and tell the owner how to start a session in the main folder themselves. | *seen* 2026-11-01 (ticket 14za3vjvyvq) |
