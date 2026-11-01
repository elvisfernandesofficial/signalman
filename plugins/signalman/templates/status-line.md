# The status line

Signalman draws no banners and no widgets: they cost tokens on every message. Every final message of a turn, from the parent and from each child, starts with plain text:

```
🔵 AWAITING YOUR REVIEW · stage 1 done, checks passed
STATE  <ticket id> · <short ticket name>
Latest: <the newest decision or fact, one line>
```

The first line is the status line: the state's emoji, the state word from the table below, ` · `, and one short detail. Signalman's mod (the Task board and This task panels, `hooks/register.tsx`) reads a child's status line when its turn ends, so keep it exactly in that shape, on a line of its own.

Two exceptions keep talk quiet:

- **The parent in DISCUSSION or READY** writes no status line, only the two STATE lines (`STATE  DISCUSSION · no active task` or the ticket, and `Latest:`). READY lasts one step: the parent goes straight on to starting the child.
- **A planning session** writes the status line and STATE lines only twice: DISCUSSING on its first message, and DISCUSSION CLOSED on its closing message, after the owner typed `CLOSE DISCUSSION` and approved the decision note. Every other message of a planning session is plain talk.

## States

| State | Meaning | Emoji |
|---|---|---|
| DISCUSSION | No child working; talking only. STATE lines only | none |
| READY | The decision note is approved; the child is about to start. STATE lines only | none |
| DISCUSSING | A planning session is open for the ticket; it ends with a decision note | 💬 |
| DISCUSSION CLOSED | The owner closed the discussion and approved the note; next is `BEGIN TASK` in the parent. Written only by the planning session, once | 💬 |
| IN PROGRESS | A child is working | 🟠 |
| AWAITING YOUR REVIEW | A stage is finished; the owner must look | 🔵 |
| PR READY | A pull request is open | 🔵 |
| LIVE ON DEV | Merged into the integration branch | 🟢 |
| MERGED | One-branch projects only: merged into the only branch | 🟢 |
| LIVE ON STABLE | Promoted, production build confirmed, one real check passed, ticket complete | 🟢 |
| NOT LIVE / BLOCKED | A build or check failed, or the work is stuck | 🔴 |

**One-branch projects** (profile "Production branch: none"): MERGED replaces LIVE ON DEV, and LIVE ON STABLE is never used, since there is nothing to promote.

**States without a line of their own.** CHANGES REQUESTED shows IN PROGRESS: the child is working again. A child report whose status is `needs decision` shows AWAITING YOUR REVIEW, with the question in the detail: it is the owner's turn, and nothing failed. A report whose status is `blocked` shows NOT LIVE / BLOCKED.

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

Each child's sidebar title carries the same emoji and state:

```
<emoji> <STATE> · <ticket id>_<short ticket name>
```

For example `🟠 IN PROGRESS · ABC-123_Fix login on Safari`. The parent sets it with `mcp__ccd_session_mgmt__set_session_title` whenever the state changes. With Signalman's mod loaded, the mod also sets it from the child's status line at no token cost.

The parent sets `💬 DISCUSSING · <ticket id>_<short ticket name>` on a planning session when it starts it, and `💬 CLOSED · <ticket id>_<short ticket name>` at `BEGIN TASK`: it is not told when the discussion closes.
