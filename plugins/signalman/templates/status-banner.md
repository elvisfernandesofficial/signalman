# The status banner

Every final message of a turn, from the parent and from each child, starts with this banner, drawn with the app's `mcp__visualize__show_widget` tool. Chat text cannot be coloured, so the banner is a widget.

1. Once per conversation, silently: `mcp__visualize__read_me` with modules `["mockup"]`.
2. At the start of the final message: `show_widget` with the HTML below, changing STATE, TASK, the detail line, LATEST, the three colour variables and the icon.
3. Then the same state as plain text, so it is also in the transcript:

```
STATE  <ticket id> · <short ticket name>
Latest: <the newest decision or fact, one line>
```

No emoji inside the widget.

## Template

```html
<div style="display:flex;align-items:flex-start;gap:10px;padding:12px 16px;border-radius:8px;background:var(--bg-warning);color:var(--text-warning);border:1px solid var(--border-warning);font-size:14px;line-height:1.4">
  <i class="ti ti-loader-2" aria-hidden="true" style="font-size:26px;flex:none"></i>
  <div>
    <span style="font-weight:500;font-size:16px;letter-spacing:.04em">IN PROGRESS</span> &nbsp;TICKET-ID · Short ticket name
    <div style="font-size:13px;margin-top:2px">One line of detail: the stage, the branch, the pull request.</div>
    <div style="font-size:13px;margin-top:6px;padding-top:6px;border-top:0.5px solid currentColor"><b style="font-weight:500">Latest:</b> One line.</div>
  </div>
</div>
```

## States

| State | Meaning | Variables (`--bg-*`, `--text-*`, `--border-*`) | Border | Icon (Tabler) | Sidebar emoji |
|---|---|---|---|---|---|
| DISCUSSION | No child working; talking only | `info` | 1px | `ti-messages` | none |
| IN PROGRESS | A child is working | `warning` | 1px | `ti-loader-2` | 🟠 |
| AWAITING YOUR REVIEW | A stage is finished; the owner must look | `accent` | 1px | `ti-eye-check` | 🔵 |
| PR READY | A pull request is open | `accent` | 1px | `ti-git-pull-request` | 🔵 |
| LIVE ON DEV | Merged into the integration branch | `success` | 1px | `ti-git-merge` | 🟢 |
| LIVE ON STABLE | Promoted, production build confirmed, one real check passed, ticket complete | `success` | 2px | `ti-rocket` | 🟢 |
| NOT LIVE / BLOCKED | A build or check failed, or the work is stuck | `danger` | 1px | `ti-alert-triangle` | 🔴 |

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
