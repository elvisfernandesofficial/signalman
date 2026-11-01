# Your first ticket, start to finish

This page walks one ticket through Signalman, from an empty project to a closed ticket. It assumes you have [installed Signalman](install.md). The example project is `C:\work\my-app`, with a `dev` branch where work merges and a `main` branch your users get. The ticket system is "none", so the example works without any account; with ClickUp, only the ticket ids and the ticket step change.

## 1. Set up the project (once)

1. In the app's Code tab, start a new session on `C:\work\my-app`, with the worktree option **off**.
2. Type `/signalman:setup`.
3. Read what it found. Here: integration branch `dev` (*found in CLAUDE.md*), production branch `main`, checks `npm test` and `npm run lint` (*found in .github/workflows/ci.yml*).
4. Answer its question box: ticket system **None (local files only)**, and confirm any guess.
5. It writes `.claude/signalman/profile.md` and the state files, and says Signalman is ready.

Open `.claude/signalman/profile.md` and read it once. Fix anything that is wrong. See [The project profile](profile.md).

## 2. Write a ticket

With no ticket system, ask the parent to write it (that is the only time it creates a ticket: when you ask):

> **You:** Create a ticket: "Show the version in the footer". The footer should show the app's version from package.json.
>
> **Parent:** Wrote `.claude/signalman/tickets/T-001.md`, status open.

With ClickUp, use a ticket that is already in the list you chose during setup, and use its ClickUp id.

## 3. Talk it through

> **You:** DISCUSS TASK T-001

The parent reads the ticket, looks at the code, and proposes an approach, with options where there are choices. Nothing changes. Agree the scope here: what is in, what is out, how you will know it is done.

## 4. Start the child

Use the same session on the main folder. That session is now your parent.

> **You:** BEGIN TASK T-001

You see an amber **IN PROGRESS** banner and a link to the child. In the sidebar a new session appears: `🟠 IN PROGRESS · T-001_Show the version in the footer`.

The child works in its own worktree, on the branch `feat/T-001_Show-the-version-in-the-footer` cut from `dev`. You can open it and watch, or leave it alone. You do not need to check on it: when it ends a turn, the app wakes the parent.

## 5. The child reports

When the child is done it pushes its branch, opens a pull request into `dev`, writes its report, and ends its turn with a blue **PR READY** banner. The parent wakes, reads the full report, and checks it against git and the pull request on its own. Then it tells you, under a blue **AWAITING YOUR REVIEW** banner, what changed, what was proven and how, and what is still unproven. The child's title becomes `🔵 AWAITING YOUR REVIEW · T-001_…`.

If the child had a question, the parent answers it when the brief or your project's rules settle it, and brings it to you when only you can decide.

## 6. Review

Read the parent's summary. Open the pull request if you like. Then either:

> **You:** REQUEST CHANGES Put the version on the right, in grey.

The child works again, and you are back at step 5. Or:

> **You:** APPROVE TASK merge and close the ticket

## 7. Merge and close

The parent merges the pull request into `dev` once its checks passed on its latest commit, sets the ticket to "done", records the pull request on the ticket, saves the child's report in `.claude/signalman/tasks/T-001/`, and clears the active ticket. The banner turns green: **LIVE ON DEV**, and the child's title `🟢 LIVE ON DEV · T-001_…`.

## 8. Promote (when you want)

When `dev` should go to your users:

> **You:** APPROVE TASK promote

The parent follows the promotion steps in your profile (for example a pull request from `dev` to `main`), confirms the production build, and does one real check. Only then it says **LIVE ON STABLE**.

## 9. The next ticket

> **You:** BEGIN NEXT TASK next

You can archive the finished child session in the app whenever you like: its report is already saved in your state folder.

## If something goes wrong

A red **NOT LIVE / BLOCKED** banner means a check failed or the work is stuck. The parent writes out the question with its options. See [Troubleshooting](troubleshooting.md).
