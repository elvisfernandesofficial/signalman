# Commands

You run Signalman by typing short commands to the **parent** session. Type them in capitals, as written. The parent loads its instructions either when you type `/signalman:parent` or when you type any of these commands, so you do not need a separate step first.

The examples use a ClickUp ticket `86c1abc` named «Fix login on Safari». With no ticket system, ids look like `T-001`.

| Command | What it does | Changes anything? |
|---|---|---|
| [`DISCUSS TASK <id>`](#discuss-task-id) | Talk a ticket through | No |
| [`BEGIN TASK <id>`](#begin-task-id) | Start a child session for the ticket | Yes: starts a child |
| [`TASK STATUS`](#task-status) | Where things stand | No |
| [`REVIEW TASK`](#review-task) | The parent checks the child's work against git and the pull request | No |
| [`REQUEST CHANGES`](#request-changes) | Send your change requests to the child | Yes: the child works again |
| [`APPROVE TASK`](#approve-task) | Approve the current stage, and say how far the parent may go | Yes, as far as your words go |
| [`BEGIN NEXT TASK`](#begin-next-task) | Start the next ticket | Yes: starts a child |
| [`PAUSE TASK`](#pause-task-and-resume-task) | Pause the child | Yes: the child stops or holds |
| [`RESUME TASK`](#pause-task-and-resume-task) | Let the child go on | Yes: the child goes on |

Two more ways in:

- `/signalman:parent` loads the parent without a command. It answers with the current banner.
- `/signalman:status` shows the same report as `TASK STATUS`, in any session on the main folder.

Every answer from the parent starts with a coloured banner, then two lines like these, then what it needs from you (or "Nothing needed from you."):

```
STATE  86c1abc · Fix login on Safari
Latest: The child opened pull request #42; all checks passed.
```

See [The lifecycle, banners and sidebar](lifecycle.md) for the banners.

---

## DISCUSS TASK &lt;id&gt;

Reads the ticket and talks it through with you. **Nothing changes:** no files, no settings, no ticket status, no child. This is the parent's default mode. Use it to agree the scope and the approach before you start.

> **You:** DISCUSS TASK 86c1abc
>
> **Parent:** *(blue-grey DISCUSSION banner)* The ticket says Safari users get logged out after the redirect. The likely cause is the cookie's `SameSite` setting in `auth/session.ts`. Two ways to fix it: (a) set `SameSite=None; Secure` on the session cookie, which you can check by logging in on Safari 17; or (b) move the redirect to the same origin, a bigger change. I suggest (a). Nothing changed.

**What changes:** nothing.

## BEGIN TASK &lt;id&gt;

Starts one child session for the ticket. Only on these exact words, typed by you: the app only lets a chat start a session in a turn you typed yourself.

The parent:

1. reads the ticket and checks the repository and the integration branch;
2. writes the child's brief (`.claude/signalman/tasks/86c1abc/brief.md`), its own notes file, and the active ticket;
3. starts the child in a new worktree, named `sm-86c1abc` and titled `🟠 IN PROGRESS · 86c1abc_Fix login on Safari`;
4. sets the ticket to your "in progress" status word;
5. answers with an amber IN PROGRESS banner and a link to the child.

> **You:** BEGIN TASK 86c1abc
>
> **Parent:** *(amber IN PROGRESS banner)* Started 🟠 IN PROGRESS · 86c1abc_Fix login on Safari *(a link: click it to open the child)*. Branch `feat/86c1abc_Fix-login-on-Safari` from `dev`. The ticket is now "in progress". Nothing needed from you.

If another ticket is still active (not DONE), the parent says so and asks whether to pause it first. Then the parent ends its turn and waits. It does not check on the child: when the child finishes a turn, the app wakes the parent.

**What changes:** a new child session and worktree, the brief and state files, the ticket's status.

## TASK STATUS

Reports where things stand, from the state files, git and the pull request: the ticket, its state, the branch and its last commit, the pull request and each check by name, the child (with a link and whether the session still exists), what waits for you, other children still running, and the last three finished tickets.

> **You:** TASK STATUS
>
> **Parent:** *(accent PR READY banner)* 86c1abc · Fix login on Safari: PR READY. Branch `feat/86c1abc_Fix-login-on-Safari`, last commit `a1b2c3d Set SameSite=None on the session cookie`. Pull request #42: `test` passed, `lint` passed. Waiting for you: REVIEW TASK or APPROVE TASK.

Where the state files and git disagree, the parent trusts git and says so.

**What changes:** nothing. No messages to children, no titles, no tickets, no files.

## REVIEW TASK

The parent checks the child's result itself, from git and the pull request, never from the child's words and never by poking the live site:

1. fetches, then looks at the child's branch, its commits and `git diff <integration branch>...<branch> --stat`;
2. reads the pull request: its head commit must equal the commit in the child's report, and the checks must have actually run on that commit;
3. checks the child's report has every required section (see [Child sessions](children.md)); a report with a gap, or "tests pass" without pasted output, goes back to the child;
4. passes you any finding the child set aside that questions the approach.

> **You:** REVIEW TASK
>
> **Parent:** *(accent AWAITING YOUR REVIEW banner)* Changed: one file, `auth/session.ts` (+3 −1). Proven: the PR head `a1b2c3d` matches the report; `npm test` ran in CI on that commit, 214 passed. Not proven: nobody has logged in on a real Safari yet. Do you want to approve, or ask for a Safari check first?

The parent also does this review on its own each time a child reports a stage done.

**What changes:** nothing in your project. A report with gaps is sent back to the child.

## REQUEST CHANGES

Sends your change requests to the child. Write them after the command, in your own words. The parent forwards them **exactly as you wrote them**, quoted:

```
signalman · REQUEST CHANGES · Owner said: «Also set Secure on the refresh cookie, and add a test for it.»
```

> **You:** REQUEST CHANGES Also set Secure on the refresh cookie, and add a test for it.
>
> **Parent:** *(amber IN PROGRESS banner)* Sent your words to the child. Nothing needed from you.

**What changes:** the child works again and reports when done.

## APPROVE TASK

You approve the current stage. Say in the same message **how far** the parent may go, because it does only what your words cover:

- `APPROVE TASK` alone: the stage is accepted, the child is told so. Nothing is merged.
- `APPROVE TASK merge`: also merge the pull request into the integration branch, once its checks have run and passed on the pull request's latest commit. Banner and title become 🟢 LIVE ON DEV.
- `APPROVE TASK merge and promote`: also promote to production, following your profile's promotion steps. The parent then confirms the production build and does one real check; only then it says LIVE ON STABLE.
- `APPROVE TASK merge and close the ticket`: also set the ticket to "done", post a comment with the pull request and what was verified, and link the pull request.

Your words go to the child quoted, like change requests:

```
signalman · APPROVE TASK · Owner said: «merge and close the ticket»
```

> **You:** APPROVE TASK merge and close the ticket
>
> **Parent:** *(green LIVE ON DEV banner)* Merged #42 into `dev` (merge commit `f00ba12`). Ticket set to "complete", with a comment linking #42. Report saved. Not promoted: say "promote" when you want that.

When the ticket is closed, the parent copies the child's report into `.claude/signalman/tasks/<id>/`, moves the ticket to `completed-tasks.json` and clears the active ticket.

Ticket comments are shown to you as drafts first, unless your profile allows posting them (see [The project profile](profile.md)).

**What changes:** exactly what your words cover, nothing more.

## BEGIN NEXT TASK

Like `BEGIN TASK`, for the next ticket. Name it (`BEGIN NEXT TASK 86c1abd`), or say "next" and the parent picks the next one your ticket system lists. Either way the parent first tells you which ticket it means and waits for your yes.

> **You:** BEGIN NEXT TASK next
>
> **Parent:** The next open ticket is 86c1abd «Show the version in the footer». Start it?

**What changes:** after your yes, the same as `BEGIN TASK`.

## PAUSE TASK and RESUME TASK

`PAUSE TASK` tells the child to hold. A pause always names its hold:

- **stop and wait** (the default): the child stops now, writes where it is to its notes, and ends its turn;
- **keep working, do not push**: the child goes on, but nothing leaves its machine.

> **You:** PAUSE TASK keep working, do not push
>
> **Parent:** Sent «keep working, do not push» to the child.

`RESUME TASK` tells the child to read its notes and go on, and restores the state from before the pause.

If the child session is gone (archived or deleted), the parent says so and offers to start a new child from the same brief and notes. That needs your own message, like `BEGIN TASK`.

**What changes:** the child's state, and the state note in `active-task.json`.
