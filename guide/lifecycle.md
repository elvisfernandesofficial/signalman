# The lifecycle, banners and sidebar

Every ticket moves through a few states. You always see the current one in two places: a **banner** at the top of every message from the parent and from the child, and a **coloured dot** at the start of the child's title in the app's sidebar.

## The states

```
DISCUSSION → READY → IN PROGRESS → AWAITING REVIEW → APPROVED → DONE
                          ↑               │
                          └─ CHANGES REQUESTED

BLOCKED can happen from any state.
```

| State | What is happening | What you do |
|---|---|---|
| **DISCUSSION** | The default. No child is working; you and the parent are talking. Nothing changes. | Talk the ticket through with `DISCUSS TASK <id>`. When you agree on the scope, type `BEGIN TASK <id>`. |
| **READY** | The scope is agreed and the ticket can start. | `BEGIN TASK <id>`. |
| **IN PROGRESS** | A child is working on its own branch. | Nothing. Wait: the app wakes the parent when the child ends a turn. `TASK STATUS` any time. |
| **AWAITING REVIEW** | The child finished a stage (an audit, a design, or the work with a pull request). The parent has checked it. | **Gate.** Read the parent's summary. `REVIEW TASK` for detail, then `REQUEST CHANGES …` or `APPROVE TASK …`. |
| **CHANGES REQUESTED** | Your change requests went to the child. | Nothing. It goes back to IN PROGRESS. |
| **APPROVED** | You approved. The parent does what your words covered: merge, promote, close the ticket. | **Gates** for each further step: the parent never merges, promotes or closes without your words for it. |
| **DONE** | The ticket is closed, its report saved, the active ticket cleared. | `BEGIN NEXT TASK`. |
| **BLOCKED** | A build or check failed, or the work is stuck on a question only you can answer. | Read the question. It is written out in full, with the options and how to check each. Answer it. |

## The banners

Chat text cannot be coloured, so the banner is a small drawn panel at the start of each message. It has an icon, the state in capitals, the ticket, one line of detail, and a `Latest:` line. The same state also follows as plain text, so it is in the transcript:

```
STATE  86c1abc · Fix login on Safari
Latest: The child opened pull request #42; all checks passed.
```

The banner names are a little more precise than the states above, because they also say where the code is:

| Banner | Colour | Icon | Means | State above | Sidebar |
|---|---|---|---|---|---|
| **DISCUSSION** | Info (the app's information colour) | Speech bubbles | No child working; talking only. With no active ticket it reads `DISCUSSION · no active task`. | DISCUSSION, READY | no dot |
| **IN PROGRESS** | Amber | Spinner | A child is working. | IN PROGRESS, CHANGES REQUESTED | 🟠 |
| **AWAITING YOUR REVIEW** | Accent blue | Eye with a tick | A stage is finished; you need to look. | AWAITING REVIEW | 🔵 |
| **PR READY** | Accent blue | Pull request | A pull request is open and ready for you. | AWAITING REVIEW | 🔵 |
| **LIVE ON DEV** | Green | Merge | Merged into the integration branch. | APPROVED | 🟢 |
| **LIVE ON STABLE** | Green, thicker border | Rocket | Promoted to production, the production build confirmed, one real check passed, ticket complete. | DONE | 🟢 |
| **NOT LIVE / BLOCKED** | Red | Warning triangle | A build or check failed, or the work is stuck. | BLOCKED | 🔴 |

The exact shades come from your app's theme, so they look right in light and dark mode.

Only the **parent** ever says LIVE ON STABLE, and only after it has confirmed the production build and done one real check. A child that promoted something has only handed it back.

## The sidebar

The parent sets each child's title in the app's sidebar whenever its state changes:

```
<dot> <STATE> · <ticket id>_<short ticket name>
```

For example:

- `🟠 IN PROGRESS · 86c1abc_Fix login on Safari`
- `🔵 AWAITING YOUR REVIEW · 86c1abc_Fix login on Safari`
- `🟢 LIVE ON DEV · 86c1abc_Fix login on Safari`
- `🔴 NOT LIVE / BLOCKED · 86c1abc_Fix login on Safari`

So a glance at the sidebar tells you which tickets are working (🟠), which need you (🔵 and 🔴) and which are finished (🟢).

The parent changes the title at the moment the state changes, not later: messaging a session that has been idle for a long time can be blocked by the app (see [Troubleshooting](troubleshooting.md#idle-sessions-and-the-cost-guard)). Titles depend on the parent remembering to set them; if one looks stale, `TASK STATUS` gives the true state.

## The gates, in one list

The work stops and waits for your words at each of these:

1. **Starting a child.** Only `BEGIN TASK` (or `BEGIN NEXT TASK` and your yes), typed by you.
2. **Accepting a stage.** `APPROVE TASK`. For UI work the child does a design first, then an audit with no code changes until you approve it.
3. **Merging** into the integration branch.
4. **Promoting** to production. Only when you say "promote".
5. **Changing the ticket's status** and posting comments others will read (unless your profile allows comments).
6. **Anything in the "Owner" column** of the authority table: changing scope, design choices, deleting things, installing software, secrets, settings. See [The project profile](profile.md#authority).

## Next

[Your first ticket, start to finish](first-ticket.md).
