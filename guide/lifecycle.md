# Banners, sidebar and the steps of a ticket

You can always see where a [ticket](glossary.md#ticket) stands, in two places:

- a coloured **[banner](glossary.md#banner)** at the top of every Signalman message;
- a coloured **dot** in front of each child's title in the sidebar.

## The banners

![Nine coloured banners: purple DISCUSSING and DISCUSSION CLOSED, amber IN PROGRESS, two blue review banners, green LIVE ON DEV, LIVE ON STABLE and MERGED, red NOT LIVE / BLOCKED](images/banners.svg)

*Illustration: the nine banners, top to bottom. You see MERGED only if your project has one branch.*

| Banner | Colour | Means | What you do |
|---|---|---|---|
| **DISCUSSING** | Purple, light bulb | A [planning session](glossary.md#planning-session) is open for the ticket. Nothing in your project changes. You see it once in the parent and once at the top of the planning session; after that the talk is plain text. | Talk there. When you're done, type `CLOSE DISCUSSION` there. |
| **DISCUSSION CLOSED** | Purple, tick | You closed the discussion and approved its [decision note](glossary.md#decision-note). Only the planning session shows it. | Go back to the parent and type `BEGIN TASK <id>`. |
| **IN PROGRESS** | Amber | A [child](glossary.md#child) is working. | Nothing. Wait, or `TASK STATUS`. |
| **AWAITING YOUR REVIEW** | Blue | A step is done and checked. | **Your turn.** Read the summary, then `APPROVE TASK …` or `REQUEST CHANGES …`. |
| **PR READY** | Blue | A [pull request](glossary.md#pull-request) is open and ready. | **Your turn**, as above. |
| **LIVE ON DEV** | Green | [Merged](glossary.md#merge) into `dev`. | Nothing, or [promote](glossary.md#promote) when you want. |
| **LIVE ON STABLE** | Green, thick border | Live for your users, and checked. | Nothing. `BEGIN NEXT TASK`. |
| **MERGED** | Green | Only if your project has one branch: the work is in it. It takes the place of LIVE ON DEV and LIVE ON STABLE. | Nothing. `BEGIN NEXT TASK`. |
| **NOT LIVE / BLOCKED** | Red | Something failed, or there's a question only you can answer. | Read the question and answer it. |

The exact shades follow your app's theme, so they look right in light and dark mode.

**Only one branch?** If your project has just one [branch](glossary.md#branch) (your [profile](profile.md#branches) says production branch `none`), finished work goes straight to what your users get. So you see **MERGED** instead of LIVE ON DEV, and never LIVE ON STABLE: there is nothing to promote.

## The sidebar

The parent puts a dot and the state in front of each child's title:

- 💬 talking it through (a planning session)
- 🟠 working
- 🔵 waiting for you
- 🟢 finished
- 🔴 stuck, needs you

![A sidebar with the parent and three children: one amber, one blue, one green](images/sidebar.svg)

*Illustration: one glance tells you which tickets are working and which need you.*

If a title looks out of date, type `TASK STATUS`: it always gives the true state.

## The steps of a ticket

```
DISCUSSION → DISCUSSING → IN PROGRESS → AWAITING YOUR REVIEW → LIVE ON DEV → LIVE ON STABLE
                                ↑                  │
                                └── you ask for changes
```

DISCUSSING is optional: you can type `BEGIN TASK` straight away when the ticket is clear.

Red **BLOCKED** can happen at any step. With one branch, the last two steps are a single green **MERGED**.

## Where the work stops for you

These are the [gates](glossary.md#gate). The work waits for your words at each one:

1. **Starting a child.** Only when you type `BEGIN TASK` (or `BEGIN NEXT TASK` and say yes).
2. **Accepting a step.** `APPROVE TASK`.
3. **Merging** into `dev`.
4. **Promoting** to `main`. Only when you say "promote".
5. **Changing the ticket's status**, and posting comments other people will read (unless your profile allows comments).
6. **Big decisions:** changing the scope, design choices, deleting things, installing software, passwords and settings. See [The project profile](profile.md#authority).

## Next

[Your first ticket, start to finish](first-ticket.md).

## For the curious

### The states behind the banners

Signalman tracks nine states. The banners are a little more precise, because they also say where the code is:

| State | What is happening | Banner | Sidebar |
|---|---|---|---|
| **DISCUSSION** | The default. No child is working; nothing changes. | none (two plain lines) | no dot |
| **DISCUSSING** | A planning session talks the ticket through with you and, when you type `CLOSE DISCUSSION`, writes a decision note. The parent hears nothing until you type `BEGIN TASK`, then reads only the note. | DISCUSSING, then DISCUSSION CLOSED in the planning session | 💬 |
| **READY** | The scope is agreed (the decision note is approved) and the ticket can start. | none (two plain lines) | no dot |
| **IN PROGRESS** | A child is working on its own [branch](glossary.md#branch). The app wakes the parent when the child ends a turn. | IN PROGRESS | 🟠 |
| **CHANGES REQUESTED** | Your change requests went to the child; it goes back to IN PROGRESS. | IN PROGRESS | 🟠 |
| **AWAITING REVIEW** | The child finished a stage (an audit, a design, or the work with a pull request) and the parent checked it. | AWAITING YOUR REVIEW or PR READY | 🔵 |
| **APPROVED** | You approved. The parent does what your words covered: merge, promote, close the ticket. | LIVE ON DEV (MERGED with one branch) | 🟢 |
| **DONE** | The ticket is closed, its report saved, the active ticket cleared. | LIVE ON STABLE (MERGED with one branch) | 🟢 |
| **BLOCKED** | A build or check failed, or the work is stuck on a question only you can answer. The question is written out in full, with the options and how to check each. | NOT LIVE / BLOCKED | 🔴 |

While you're only talking (DISCUSSION), the parent draws no banner, so plain talk stays light: you see just the two lines, for example `STATE  DISCUSSION · no active task`.

Two moments have no banner of their own, to keep the list short:

- **Changes requested.** The child is working again, so you see amber **IN PROGRESS**.
- **A child needs your decision.** You see blue **AWAITING YOUR REVIEW**, with the question in the banner's detail line: it is your turn, and nothing broke. Red **BLOCKED** is for things that failed or are stuck.

### What a banner holds

Chat text can't be coloured, so the banner is a small drawn panel. It has an icon (a light bulb, a tick, a spinner, an eye with a tick, a pull request, a merge, a rocket, a warning triangle), the state in capitals, the ticket, one line of detail, and a `Latest:` line. The same state follows as plain text, so it is in the transcript too:

```
STATE  86abc123 · Fix login on Safari
Latest: The child opened pull request #42; all checks passed.
```

The colours are the app's own: pro (purple) for DISCUSSING and DISCUSSION CLOSED, warning (amber) for IN PROGRESS, accent (blue) for the two review banners, success (green) for the LIVE banners and MERGED, and danger (red) for BLOCKED.

### Who says LIVE ON STABLE

Only the **parent**, and only after it has confirmed the production build and done one real check. A child that promoted something has only handed it back.

### Sidebar titles

The shape is:

```
<dot> <STATE> · <ticket id>_<short ticket name>
```

For example `💬 DISCUSSING · 86abc123_Fix login on Safari`, `🟠 IN PROGRESS · 86abc123_Fix login on Safari` or `🔴 NOT LIVE / BLOCKED · 86abc123_Fix login on Safari`.

The parent changes the title at the moment the state changes, not later: messaging a session that has been idle for a long time can be blocked by the app (see [Troubleshooting](troubleshooting.md#idle-sessions-and-the-cost-guard)). Titles depend on the parent remembering to set them.

### More about the gates

For UI work the child does a design first, then an audit with no code changes until you approve it. The full list of what is yours to decide is the "Owner" column of the authority table in [The project profile](profile.md#authority).
