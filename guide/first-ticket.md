# Your first ticket, start to finish

This page walks one [ticket](glossary.md#ticket) through Signalman, from setup to a finished, closed ticket. It's the [Quick start](quick-start.md) with more detail.

The example project is `C:\work\my-app`. It has a `dev` [branch](glossary.md#branch) where finished work goes and a `main` branch your users get (see [dev and main](glossary.md#dev-and-main)). It uses no ticket system, so you need no account. With ClickUp, only the ticket ids and step 2 change.

You need Signalman [installed](install.md) first.

## 1. Set up the project (once)

1. In the app's Code tab, start a new [session](glossary.md#session) on `C:\work\my-app`, with the worktree option **off**.
2. Type `/signalman:setup`.
3. Read what it found. For example: finished work goes to `dev` (*found in CLAUDE.md*), users get `main`, and the [checks](glossary.md#checks) are `npm test` and `npm run lint` (*found in .github/workflows/ci.yml*).
4. In its question box, pick **None (local files only)**, and confirm anything marked *guess*.
5. It says Signalman is ready.

![Setup listing what it found and asking which ticket system the project uses](images/setup-questions.svg)

*Illustration: setup's question box.*

Open `.claude/signalman/profile.md` once and fix anything wrong. See [The project profile](profile.md).

## 2. Write a ticket

Ask the [parent](glossary.md#parent) (the same session) to write it:

> **You:** Create a ticket: "Show the version in the footer". The footer should show the app's version from package.json.
>
> **Parent:** Wrote `.claude/signalman/tickets/T-001.md`, status open.

![A ticket file with its title, status, description and comments](images/ticket-file.svg)

*Illustration: the ticket file.*

With ClickUp, use a ticket that is already in your list, with its ClickUp id.

## 3. Talk it through

> **You:** DISCUSS TASK T-001

The parent starts a [planning session](glossary.md#planning-session) for the ticket: a new session in the sidebar with a 💬. Open it and talk there. It reads the ticket, looks at your code, and suggests how to do it. Nothing changes. Agree what is in, what is out, and how you'll know it's done.

![You typing DISCUSS TASK and the parent answering with a purple DISCUSSING banner and a link to the planning session](images/discuss-task.svg)

*Illustration: the parent starts a planning session, here for a different ticket.*

When you're done, type `CLOSE DISCUSSION` there. The planning session writes a short [decision note](glossary.md#decision-note) and asks you to approve it. Pick **Approve**, then go back to the parent. The parent doesn't see your talk, so you don't have to tell it anything: the next step does it. More: [Commands](commands.md#close-discussion).

## 4. Start the child

> **You:** BEGIN TASK T-001

You see an amber **IN PROGRESS** banner and a link to the [child](glossary.md#child). A new session appears in the sidebar: `🟠 IN PROGRESS · T-001_Show the version in the footer`.

![You typing BEGIN TASK and the parent answering with an amber IN PROGRESS banner and a link to the child](images/begin-task.svg)

*Illustration: starting a ticket.*

The child works in its own copy of the project. You can open it and watch, or leave it alone. You don't need to check on it: when it's done, the parent hears about it.

## 5. The child reports

When it's done, the child saves its work, opens a [pull request](glossary.md#pull-request), and ends with a blue **PR READY** banner and the output of the checks it ran.

![A child's PR READY message with the checks it ran pasted below](images/child-report.svg)

*Illustration: a child's report.*

The parent then checks that work itself, and tells you under a blue **AWAITING YOUR REVIEW** banner what changed, what was proven, and what isn't proven yet. The child's dot turns 🔵.

If the child had a question, the parent answers it when your project's rules settle it, and brings it to you when only you can decide.

## 6. Review

Read the parent's summary. Open the pull request if you like. Then either ask for changes:

> **You:** REQUEST CHANGES Put the version on the right, in grey.

The child works again, and you're back at step 5. Or approve:

> **You:** APPROVE TASK merge and close the ticket

## 7. Merge and close

The parent [merges](glossary.md#merge) the work into `dev`, marks the ticket done, saves the child's report, and the banner turns green: **LIVE ON DEV**. The child's dot turns 🟢. If your project has only one branch, the banner says **MERGED** instead: the work is already what your users get, and you can skip step 8.

![The parent's review, you approving, and a green LIVE ON DEV banner](images/review-merge.svg)

*Illustration: review, approval and merge.*

## 8. Send it to your users (when you want)

> **You:** APPROVE TASK promote

The parent [promotes](glossary.md#promote) `dev` to `main` the way your profile says, checks that the live version really works, and only then says **LIVE ON STABLE**.

## 9. The next ticket

> **You:** BEGIN NEXT TASK next

You can archive the finished child session whenever you like: its report is already saved.

## If something goes wrong

A red **NOT LIVE / BLOCKED** banner means a check failed or the work is stuck. The parent writes out the question with your options. See [Troubleshooting](troubleshooting.md).

## For the curious

- **Where the ticket lives.** `.claude/signalman/tickets/T-001.md`. The parent creates a ticket only when you ask.
- **The child's branch.** The child works in its own [worktree](glossary.md#worktree), on the branch `feat/T-001_Show-the-version-in-the-footer`, cut from `dev`.
- **What "the child reports" means.** It pushes its branch, opens a pull request into `dev`, writes its report, and ends its turn. The app wakes the parent, which reads the full report and checks it against git and the pull request.
- **What the merge does.** The parent merges the pull request into `dev` once its checks passed on its latest commit, sets the ticket to "done", records the pull request on the ticket, saves the child's report in `.claude/signalman/tasks/T-001/`, and clears the active ticket.
- **What promotion does.** The parent follows the promotion steps in your profile (for example a pull request from `dev` to `main`), confirms the production build, and does one real check.
