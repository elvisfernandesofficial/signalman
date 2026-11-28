# The status line

Every final message of a turn, from the parent and from each child, starts with two plain text lines. Never draw a banner or any other picture for the state: no `mcp__visualize__read_me`, no `show_widget` (the owner's choice, 2026-11-01: they cost tokens on every turn).

```
STATE  <emoji> <STATE> · <ticket id> · <short ticket name>
Latest: <the newest decision or fact, one line>
```

For example:

```
STATE  🟠 IN PROGRESS · ABC-123 · Fix login on Safari
Latest: the child is fixing the cookie check on branch fix/ABC-123.
```

The emoji is the same as in the sidebar title (table below). A line of detail (the stage, the branch, the pull request) can follow, when it says something the `Latest:` line does not.

Two exceptions keep talk quiet:

- **The parent in DISCUSSION or READY** writes the two lines without an emoji: `STATE  DISCUSSION · no active task` (or the ticket), then `Latest:`. READY lasts one step: the parent goes straight on to starting the child.
- **A planning session** writes the two lines only twice: DISCUSSING on its first message, and DISCUSSION CLOSED on its closing message, after the owner typed `CLOSE DISCUSSION` and approved the decision note. Every other message of a planning session is plain talk, with no STATE lines.

## States

| State | Meaning | Emoji (line and sidebar) |
|---|---|---|
| DISCUSSION | No child working; talking only | none |
| READY | The decision note is approved; the child is about to start | none |
| DISCUSSING | A planning session is open for the ticket; it ends with a decision note. Written by the parent, and by the planning session on its first message | 💬 |
| DISCUSSION CLOSED | The owner closed the discussion and approved the note; next is `BEGIN TASK` in the parent. Written only by the planning session, once, on its closing message | 💬 (the parent changes the title at `BEGIN TASK`) |
| IN PROGRESS | A child is working | 🟠 |
| AWAITING YOUR REVIEW | A stage is finished; the owner must look | 🔵 |
| PR READY | A pull request is open | 🔵 |
| LIVE ON DEV | Merged into the integration branch | 🟢 |
| MERGED | One-branch projects only: merged into the only branch | 🟢 |
| LIVE ON STABLE | Promoted, production build confirmed, one real check passed, ticket complete | 🟢 |
| NOT LIVE / BLOCKED | A build or check failed, or the work is stuck | 🔴 |

**One-branch projects** (profile "Production branch: none"): MERGED replaces LIVE ON DEV, and LIVE ON STABLE is never used, since there is nothing to promote. The sidebar title is `🟢 MERGED · <ticket id>_<short ticket name>`.

**States without a line of their own.** CHANGES REQUESTED shows IN PROGRESS: the child is working again. A child report whose status is `needs decision` shows AWAITING YOUR REVIEW, with the question right below the two lines: it is the owner's turn, and nothing failed. A report whose status is `blocked` shows NOT LIVE / BLOCKED.

**DISCUSSING** is shown by the parent while a planning session is open, and by the planning session on its first message. Its sidebar title is `💬 DISCUSSING · <ticket id>_<short ticket name>`. The parent is not told when the discussion closes (it detached the planning session), so the title stays until the owner types `BEGIN TASK`; the parent then sets it to `💬 CLOSED · <ticket id>_<short ticket name>`.

A child's own "promoted" only means promoted and handed back. The **parent** announces LIVE ON STABLE, after the production build is confirmed and one real check passes.

## The next step

Every NOT LIVE / BLOCKED message, from the parent or a child, ends with one clear next step for the owner: one sentence in plain words saying exactly what to type or do, with no choice left open. Other options can come above it; the last line is the one you recommend. For example:

```
Next step: type `APPROVE TASK push it` so the child can push again.
```

```
Next step: open the child from the sidebar (the red dot) and click Allow when it asks.
```

## Sidebar titles

The parent sets each child's title with `mcp__ccd_session_mgmt__set_session_title` whenever its state changes:

```
<emoji> <STATE> · <ticket id>_<short ticket name>
```

For example `🟠 IN PROGRESS · ABC-123_Fix login on Safari`.
