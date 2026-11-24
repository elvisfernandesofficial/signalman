# Commands

You run Signalman by typing short commands to the [parent](glossary.md#parent) session. Type them in capitals, as written. You don't need to load anything first: typing a command is enough.

| Type this | What happens | Changes anything? |
|---|---|---|
| [`DISCUSS TASK <id>`](#discuss-task-id) | Talk a [ticket](glossary.md#ticket) through, in a [planning session](glossary.md#planning-session) | No: only a short note is written |
| [`BEGIN TASK <id>`](#begin-task-id) | Start a [child](glossary.md#child) to do the ticket | Yes: starts a child |
| [`TASK STATUS`](#task-status) | Where things stand | No |
| [`REVIEW TASK`](#review-task) | The parent checks the child's work | No |
| [`REQUEST CHANGES`](#request-changes) | Send your changes to the child | Yes: the child works again |
| [`APPROVE TASK`](#approve-task) | Say yes, and how far the parent may go | Yes, as far as your words go |
| [`BEGIN NEXT TASK`](#begin-next-task) | Start the next ticket | Yes: starts a child |
| [`PAUSE TASK`](#pause-task-and-resume-task) | Pause the child | Yes: the child stops or holds |
| [`RESUME TASK`](#pause-task-and-resume-task) | Let the child go on | Yes: the child goes on |

One command goes in a [planning session](glossary.md#planning-session), not the parent:

| Type this | What happens | Changes anything? |
|---|---|---|
| [`CLOSE DISCUSSION`](#close-discussion) | End the talk: the planning session writes the decision note for you to approve | No: only the note is written |

Three more:

- `/signalman:parent` wakes the parent without a command. It answers with the current [banner](glossary.md#banner).
- `/signalman:status` shows the same as `TASK STATUS`, in any session on the main folder.
- [`/signalman:cleanup`](cleaning-up.md) lists old folders that take up disk space. It deletes nothing unless you add `--apply` and then say yes.

The examples below use a ClickUp ticket `86abc123` named «Fix login on Safari». With no ticket system, ids look like `T-001`.

---

## DISCUSS TASK &lt;id&gt;

Talk a ticket through before any work starts. **Nothing in your project changes.** You can also just write "Let's discuss 86abc123".

The parent doesn't hold the talk in its own chat. It starts a **[planning session](glossary.md#planning-session)** for it: a new session in the sidebar with a 💬 and a purple **DISCUSSING** banner. Click it and talk there. It reads the ticket and your code, suggests a way, and answers your questions.

The talk is quiet: after its first message, the planning session answers in plain text, with no banner. And the parent hears nothing of it, so your messages there never wake the parent or make its chat longer.

![The parent answering DISCUSS TASK with a purple banner and a link to the new planning session](images/discuss-task.svg)

*Illustration: the parent starts a planning session.*

### CLOSE DISCUSSION

When you're done talking, type `CLOSE DISCUSSION` **in the planning session**. Only you can close it. The planning session then writes a short **[decision note](glossary.md#decision-note)**: what you decided, why, how the work will go, and what is still open. Then it asks you to approve it:

![A planning session: plain-text talk, you typing CLOSE DISCUSSION, the question "Approve this decision note?", and a purple DISCUSSION CLOSED banner that says to type BEGIN TASK in the parent](images/discuss-planning.svg)

*Illustration: you close the discussion, approve the note, and the planning session sends you back to the parent.*

Pick **Approve**, or **Change something** and say what. Once you approve, the planning session shows a purple **DISCUSSION CLOSED** banner and tells you the next step: go back to the parent and type `BEGIN TASK <id>`. The parent reads only the note, sums it up in two or three lines, and starts the work.

If you type `BEGIN TASK` before closing, the parent starts nothing and tells you to close the discussion first.

Why a separate session? Every message you send makes the parent re-read its whole chat. A long talk there makes every later message cost more. See [Saving credits](saving-credits.md).

**Quick questions are fine in the parent.** "Which ticket is next?" or "what did we decide about the footer?" get a short answer right there. Anything that needs weighing options, or more than a message or two, goes to a planning session.

## BEGIN TASK &lt;id&gt;

Starts one child session that does the ticket. You must type this yourself.

The parent answers with an amber **IN PROGRESS** banner and a link to the child. A new session appears in the sidebar with a 🟠 dot. The ticket's status becomes "in progress".

![You typing BEGIN TASK and the parent answering with an amber IN PROGRESS banner and a link to the child](images/begin-task.svg)

*Illustration: starting a ticket.*

Then you wait. You don't need to check on the child: when it finishes, the parent hears about it and tells you. If another ticket is still active, the parent asks whether to pause it first.

## TASK STATUS

Where things stand: the ticket, its state, its [pull request](glossary.md#pull-request) and [checks](glossary.md#checks), the child, what waits for you, other children still running, and the last three finished tickets. **Nothing changes.**

![The parent answering TASK STATUS, with the sidebar showing three children](images/sidebar.svg)

*Illustration: `TASK STATUS`.*

## REVIEW TASK

The parent checks the child's work itself, never just taking the child's word for it. It tells you what changed, what was proven and how, and what isn't proven yet. **Nothing changes** in your project.

The parent also does this by itself each time a child says it's done.

![The parent's review, you approving, and a green LIVE ON DEV banner](images/review-merge.svg)

*Illustration: a review (top), then an approval.*

## REQUEST CHANGES

Write what you want changed after the command, in your own words:

> **You:** REQUEST CHANGES Also make the refresh cookie secure, and add a test for it.
>
> **Parent:** *(amber IN PROGRESS banner)* Sent your words to the child. Nothing needed from you.

The parent passes on your words **exactly as you wrote them**. The child works again and reports when done.

## APPROVE TASK

You say yes. Add **how far** the parent may go, because it does only what your words cover:

| You type | The parent |
|---|---|
| `APPROVE TASK` | accepts this step and tells the child. Nothing is [merged](glossary.md#merge). |
| `APPROVE TASK merge` | also merges the work into `dev`, once its checks passed. Banner: 🟢 **LIVE ON DEV** (🟢 **MERGED** if your project has [only one branch](lifecycle.md#the-banners)). |
| `APPROVE TASK merge and promote` | also [promotes](glossary.md#promote) it to `main`, what your users get, then checks it really works there. Banner: **LIVE ON STABLE**. With only one branch there is nothing to promote. |
| `APPROVE TASK merge and close the ticket` | also marks the ticket done, with a comment that links the pull request. |

> **You:** APPROVE TASK merge and close the ticket
>
> **Parent:** *(green LIVE ON DEV banner)* Merged #42 into `dev`. Ticket set to "complete", with a comment linking #42. Report saved. Not promoted: say "promote" when you want that.

Ticket comments are shown to you as drafts first, unless your [profile](profile.md) allows posting them.

## BEGIN NEXT TASK

Like `BEGIN TASK`, for the next ticket. Name it (`BEGIN NEXT TASK 86abc124`), or say "next" and the parent picks the next one in your list. Either way it tells you which ticket it means and waits for your yes.

> **You:** BEGIN NEXT TASK next
>
> **Parent:** The next open ticket is 86abc124 «Show the version in the footer». Start it?

## PAUSE TASK and RESUME TASK

`PAUSE TASK` tells the child to hold. Say which kind of hold:

- **stop and wait** (the default): the child stops now, writes down where it is, and waits;
- **keep working, do not push**: the child goes on, but nothing leaves your computer.

> **You:** PAUSE TASK keep working, do not push
>
> **Parent:** Sent «keep working, do not push» to the child.

`RESUME TASK` lets the child go on where it was.

If the child session is gone (archived or deleted), the parent says so and offers to start a new child from the same notes. That needs your own `BEGIN TASK`.

## For the curious

### How every answer starts

Every answer from the parent starts with a banner, then two lines like these, then what it needs from you (or "Nothing needed from you."). The one exception is plain talk with no ticket under way (DISCUSSION): then you get just the two lines, no banner.

```
STATE  86abc123 · Fix login on Safari
Latest: The child opened pull request #42; all checks passed.
```

See [Banners, sidebar and the steps of a ticket](lifecycle.md).

### What each command does in detail

**`DISCUSS TASK`** starts a planning session in its own [worktree](glossary.md#worktree), named `sm-plan-86abc123` and titled `💬 DISCUSSING · 86abc123_Fix login on Safari`. The planning session changes no code, settings or tickets; the only file it writes is `.claude/signalman/tasks/86abc123/decision.md`, after you type `CLOSE DISCUSSION`. Right after starting it, the parent *detaches* it (the app's "Detach to top level"): the planning session stops being nested under the parent in the sidebar, and the app stops telling the parent each time it answers you. At `BEGIN TASK`, the parent reads the note, not the talk, renames the planning session `💬 CLOSED · 86abc123_Fix login on Safari`, and adds anything you decided for every ticket to your [profile](profile.md)'s "How we work" section (it shows you the lines). The brief for the child is then built from the note.

**`BEGIN TASK`** works only on these exact words, typed by you: the app only lets a chat start a session in a turn you typed yourself. The parent:

1. reads the ticket and checks the repository and the integration branch;
2. writes the child's brief (`.claude/signalman/tasks/86abc123/brief.md`), its own notes file, and the active ticket;
3. starts the child in a new [worktree](glossary.md#worktree), named `sm-86abc123` and titled `🟠 IN PROGRESS · 86abc123_Fix login on Safari`, on the branch `feat/86abc123_Fix-login-on-Safari` from `dev`;
4. sets the ticket to your "in progress" status word;
5. answers with the IN PROGRESS banner and the link, then ends its turn. When the child ends a turn, the app wakes the parent.

It changes: a new child session and worktree, the brief and state files, the ticket's status.

**`TASK STATUS`** reads the state files, git and the pull request: the branch and its last commit, the pull request and each check by name, the child (with a link and whether the session still exists). Where the state files and git disagree, the parent trusts git and says so. It sends no messages to children and changes no titles, tickets or files.

**`REVIEW TASK`**:

1. fetches, then looks at the child's branch, its commits and `git diff <integration branch>...<branch> --stat`;
2. reads the pull request: its head commit must equal the commit in the child's report, and the checks must have actually run on that commit;
3. checks the child's report has every required section (see [Child sessions](children.md)); a report with a gap, or "tests pass" without pasted output, goes back to the child;
4. passes you any finding the child set aside that questions the approach.

It never pokes the live site to check what git already shows.

**`REQUEST CHANGES`** reaches the child quoted, like this:

```
signalman · REQUEST CHANGES · Owner said: «Also make the refresh cookie secure, and add a test for it.»
```

**`APPROVE TASK`** reaches the child quoted the same way:

```
signalman · APPROVE TASK · Owner said: «merge and close the ticket»
```

- `merge` happens once the checks have run and passed on the pull request's latest commit.
- `promote` follows your profile's promotion steps. The parent then confirms the production build and does one real check; only then does it say LIVE ON STABLE.
- `close the ticket` sets the ticket to "done", posts a comment with the pull request and what was verified, and links the pull request.
- When the ticket is closed, the parent copies the child's report into `.claude/signalman/tasks/<id>/`, moves the ticket to `completed-tasks.json` and clears the active ticket.
- After closing, it [frees disk space](cleaning-up.md) and says how much.

**`PAUSE TASK` / `RESUME TASK`** change the child's state and the state note in `active-task.json`. `RESUME TASK` tells the child to read its notes and go on, and restores the state from before the pause.
