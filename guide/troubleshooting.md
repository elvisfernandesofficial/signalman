# Troubleshooting

## Setup or the parent says "This session runs in a worktree"

**What happened:** the session was opened in a worktree (a folder under `.claude\worktrees\`), not in your project's main folder. The app does not let such a session write into the main folder or move there, and sessions it starts would land in worktrees too. Signalman stopped before changing anything.

**What to do:**

1. In the app's Code tab, start a new session.
2. Pick your project's main folder (the message gives its full path).
3. Make sure the worktree option is off.
4. Type `/signalman:setup`, or your parent command.

See [Set up a project](setup.md#why-the-main-folder).

## "Signalman is not set up in this project yet"

The parent found no `.claude/signalman/profile.md`. It goes on with setup by itself. If you expected a profile, check you opened the session on the right folder: the state lives in the main folder, not in a worktree or another clone.

## A step was refused in auto mode

**What happened:** when a session runs in the app's auto mode, the app checks each action on its own, and can refuse one it thinks needs a person's eye: for example a push, merging a pull request, deleting a branch, or writing outside the project folder. The session sees the refusal and cannot go around it.

**What to do:**

- A child that hits a refusal reports it: the parent shows it to you, usually under a red **NOT LIVE / BLOCKED** banner, with the exact step that was refused.
- If you want the step done, do one of these:
  - open the session that was refused, and tell it in your own words to do the step, so the app can ask you to allow it; or
  - run the command yourself in a terminal (the report says which), then tell the parent it is done.
- If you do not want it done, say so: `REQUEST CHANGES <what to do instead>`.
- Do not ask the parent or a child to find another way to do the same thing. A refusal is a gate, like your approvals.

If the same kind of step is refused every time and you are happy for children to do it, add it to the standing permissions in your [profile](profile.md#standing-permissions-children-may-without-asking), and allow it in the app's permission settings for that kind of action.

## Idle sessions and the cost guard

**What happened:** you or the parent tried to message a session that has been idle for more than about a day, and the app blocked it. Messaging an idle session means re-reading its whole conversation without the usual cache, which costs noticeably more, so the app has a guard against doing it by accident.

**What to know:**

- Signalman is built around this: the parent sets each child's title and final state at the moment it changes, so a finished child's title is already right when it goes idle.
- `TASK STATUS` works without messaging any child: it reads the state files, git and the pull request.
- If you really need an old child to do more, you can still open it and type to it yourself, accepting the cost, or start a fresh child for the follow-up with `BEGIN TASK`; it gets the old brief and notes.

## On Windows: "Filename too long"

**What happened:** `claude plugin marketplace add` failed with `Filename too long`. Git on Windows has an old limit on path length, and your Claude config folder can be deep.

**What to do:**

```bash
git config --global core.longpaths true
```

Then add the marketplace again:

```bash
claude plugin marketplace add elvisfernandesofficial/signalman
```

## A child never reports

**What happened:** you typed `BEGIN TASK`, the child started, but the parent has said nothing for a long time.

**Check, in this order:**

1. **Is the child still working?** Open it from the link in the parent's message or from the sidebar (`🟠 IN PROGRESS · …`). A big ticket can take a while. The parent does not check on children: the app wakes the parent when the child ends a turn.
2. **Is the child waiting for you?** It may be asking the app's permission for a step (see [auto mode](#a-step-was-refused-in-auto-mode)), or showing a question. Answer it there.
3. **Did the child end its turn, but the parent was not woken?** The app stops waking a chat after about ten wake-ups in a row without a word from you. Type `TASK STATUS` to the parent: it reads the child's notes and report and catches up. Your message also resets the count.
4. **Is the child session gone?** If it was archived or deleted, `TASK STATUS` says so. The parent offers to start a new child from the same brief and notes; that needs your own `BEGIN TASK`.
5. **Did the child stop with an error?** Read its last message. Tell the parent what you saw, or start a new child.

Where are its notes? In the child's worktree, at `.claude\signalman\tasks\<id>\progress.md`. The child gives the full path; `git worktree list` in your main folder shows every worktree.

## "GitHub reported no checks"

**What happened:** your profile's checks source includes `github`, but GitHub ran no checks on the pull request's latest commit. The parent counts that as not passed, never as a pass, and does not merge.

**Check, in this order:**

1. **Does the project have CI on GitHub?** Look for files in `.github/workflows/`. If there are none, GitHub has nothing to run: change the checks source in your [profile](profile.md#checks-before-a-merge) to `local` (or `none`).
2. **Was it too soon?** Right after a push, a workflow can take a moment to start. The parent tries the wait once more by itself, then asks you.
3. **Do the workflows run on pull requests into this branch?** A workflow that runs only on `push` to `main`, or only for some paths, reports nothing on a ticket's pull request. Open the pull request's Checks tab on GitHub to see what ran.

## A check never finishes

**What happened:** the parent is waiting for GitHub checks that stay pending: a stuck runner, a job waiting for approval, a workflow waiting for a free machine. The parent does not check on it again and again; it waits for the check to end.

**What to do:**

1. Type `TASK STATUS`: it shows which checks are still pending, from GitHub.
2. Open the pull request's Checks tab on GitHub and see why it waits. Rerun or cancel the job there if it is stuck.
3. When the check ends, the parent is woken and finishes its review. If you want to stop waiting, tell the parent; it will not merge without the check.

## The parent stopped after many automated turns

The app delivers at most about ten turns in a row that were started by a child's note, without a word from you. After a run like that, the parent says in one line that your word keeps it going. Type anything, for example `TASK STATUS`.

## The banner is missing or plain

The banner is a small panel the session draws with the app's widget tool. If you see only the `STATE` and `Latest:` lines, the drawing failed, but those two lines say the same thing. Remind the session: "start with the Signalman banner". Banners only work in the desktop app.

## The sidebar title is wrong or old

Titles are set by the parent whenever a state changes. If one is wrong, `TASK STATUS` gives the true state (from git and the pull request), and you can ask the parent to set the title again.

## The state files and git disagree

The parent always trusts git and the pull request over its own files, and tells you where they differ. For example, if `completed-tasks.json` says merged but git shows no merge commit, it says so.

## A message to a child did not go through

The app allows about ten messages from a chat to other sessions for each message you write. The parent keeps its messages to children few and complete, and tells you when it is close to the limit. Write a message to the parent (anything) to give it room again.
