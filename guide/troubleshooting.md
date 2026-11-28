# Troubleshooting

Find what you see, then do what it says. Most problems are fixed by starting the right session, or by typing `TASK STATUS`.

![A 🔴 NOT LIVE / BLOCKED status line, with the parent explaining a refused step and three ways forward](images/blocked.svg)

*Illustration: a 🔴 BLOCKED status line. The parent lists your options, and the last line is the one next step it recommends.*

**Not sure what to do?** Do what the last line of the red message says, starting with "Next step:".

## "This session runs in a worktree"

You opened setup or the parent in the wrong kind of [session](glossary.md#session). Nothing was changed.

1. In the app's Code tab, start a new session.
2. Pick your project's main folder (the message gives its full path).
3. Make sure the worktree option is **off**.
4. Type `/signalman:setup`, or your command.

![Signalman's message in a worktree session, telling you to open the main folder instead](images/setup-worktree-warning.svg)

*Illustration: the worktree message.*

## "This folder isn't a git repository"

Setup asks whether to make it one. Pick **Yes, make it a git repository**: Signalman runs `git init` and saves everything in the folder as a first version. It leaves out passwords, keys and big generated folders (like `node_modules`) and tells you so.

If git then asks who you are, Signalman asks you for a name and email to save versions under. They stay in this project only.

## "The GitHub CLI isn't installed (or isn't signed in)"

Not a problem. Pick **Merge on this computer**: Signalman puts finished work into your project on your computer, without pull requests. To use GitHub pull requests later, ask Claude *"Install the GitHub CLI and sign me in"*, then run `/signalman:setup` again.

## "A newer Signalman is out"

Setup and `TASK STATUS` tell you once when there is a newer version. Paste these two lines into a [terminal](glossary.md#terminal), one at a time:

```bash
claude plugin marketplace update signalman
```

```bash
claude plugin update signalman@signalman
```

Then start a new session: the new version loads there.

## "Signalman is not set up in this project yet"

The parent found no profile, so it starts setup by itself. If you expected one, check that you opened the session on the right folder: your project's main folder, not a [worktree](glossary.md#worktree) or another copy.

## A step was refused in auto mode

In auto mode, the app checks each action and can refuse one it thinks needs a person, for example sending work to GitHub or merging. You'll see 🔴 **NOT LIVE / BLOCKED** with the step that was refused.

- **To allow it:** open the session that was refused and tell it, in your own words, to do the step. The app will ask you to allow it.
- **Or do it yourself:** run the command the report gives in a [terminal](glossary.md#terminal), then tell the parent it's done.
- **To skip it:** type `REQUEST CHANGES` and say what to do instead.

Don't ask Signalman to find a way around a refusal. Treat it like one of your own approvals.

## The parent has gone quiet

Type `TASK STATUS`. It reads the state of everything and catches up. Your message also lets it keep going after a long run of automatic turns.

## A child never reports

Check, in this order:

1. **Is it still working?** Open it from the sidebar (🟠). Big tickets take a while.
2. **Is it waiting for you?** It may be asking permission for a step, or asking a question. Answer it there.
3. **Did it finish, but the parent didn't notice?** Type `TASK STATUS` to the parent.
4. **Is the child gone?** If it was archived or deleted, `TASK STATUS` says so and offers to start a new one; type `BEGIN TASK` again.
5. **Did it stop with an error?** Read its last message and tell the parent what you saw.

## "GitHub reported no checks"

Your profile says to wait for GitHub's [checks](glossary.md#checks), but GitHub ran none. The parent counts that as "not passed" and won't [merge](glossary.md#merge).

1. **Does your project have checks on GitHub?** Ask Claude: *"Does this project have GitHub Actions workflows?"* If not, change the checks source in your [profile](profile.md#checks-before-a-merge) to `local`.
2. **Was it too soon?** Checks can take a moment to start. The parent tries once more by itself, then asks you.
3. **Do the checks run on pull requests?** Open the [pull request](glossary.md#pull-request) on GitHub and look at its Checks tab.

## A check never finishes

1. Type `TASK STATUS`: it shows which checks are still waiting.
2. Open the pull request's Checks tab on GitHub. Rerun or cancel a stuck job there.
3. When it ends, the parent finishes its review. It never merges without the check.

## "Filename too long" on Windows

Run this once in a terminal, then try the install again:

```bash
git config --global core.longpaths true
```

```bash
claude plugin marketplace add elvisfernandesofficial/signalman
```

## "LF will be replaced by CRLF" on Windows

You may see this in a terminal, or in a child's report, when git saves files in your own project:

```text
warning: in the working copy of 'README.md', LF will be replaced by CRLF the next time Git touches it
```

It is harmless: git is only saying it will change how line ends are stored in your copy, not what the file says. Nothing to do. To make it stop, see [line endings](#line-endings-on-windows) below.

## A coloured box appears at the top

Signalman shows the state as two plain lines (`STATE …` and `Latest: …`), not as a drawn box. A session that still draws one runs an older Signalman: [update it](updating.md), then open a new session.

## A sidebar title is wrong or old

Type `TASK STATUS` for the true state, and ask the parent to set the title again.

## A message to a child didn't go through

Write anything to the parent; it gives it room to send again.

## For the curious

### On Windows: "Filename too long"

`claude plugin marketplace add` failed because git on Windows has an old limit on path length, and your Claude config folder can be deep. `core.longpaths` lifts it.

### Line endings on Windows

Every line of a text file ends with an invisible mark. Windows uses two characters (CRLF), Mac and Linux one (LF). Git on Windows is often set to swap them as it saves and loads files, and the warning says it is about to. Signalman's own files pin LF with a `.gitattributes` file. If you want the same in your project, ask Claude: *"Add a .gitattributes that keeps line endings LF."*

### Why the worktree message

A session the app put in a worktree (a folder under `.claude\worktrees\`) can't write into the main folder or move there, and sessions it starts would land in worktrees too. Signalman stops before changing anything. See [Set up a project](setup.md#why-the-main-folder).

### More about auto mode

Refused steps include a push, merging a pull request, deleting a [branch](glossary.md#branch), or writing outside the project folder. The session sees the refusal and can't go around it. A child that hits one reports it, and the parent shows it to you. If the same kind of step is refused every time and you're happy for children to do it, add it to the standing permissions in your [profile](profile.md#standing-permissions-children-may-without-asking), and allow it in the app's permission settings for that kind of action.

### Idle sessions and the cost guard

Messaging a session that has been idle for more than about a day means re-reading its whole conversation without the usual cache, which costs noticeably more, so the app can block it.

- Signalman is built around this: the parent sets each child's title and final state at the moment it changes, so a finished child's title is already right when it goes idle.
- `TASK STATUS` works without messaging any child: it reads the state files, git and the pull request.
- If you really need an old child to do more, open it and type to it yourself, accepting the cost, or start a fresh child for the follow-up with `BEGIN TASK`; it gets the old brief and notes.

### Why a child's report can go unnoticed

The parent doesn't check on children: the app wakes the parent when a child ends a turn. But the app stops waking a chat after about ten wake-ups in a row without a word from you. `TASK STATUS` reads the child's notes and report and catches up, and your message resets the count.

A child's notes are in its own worktree, at `.claude\signalman\tasks\<id>\progress.md`. The child gives the full path; `git worktree list` in your main folder shows every worktree.

### More about GitHub checks

Right after a push, a workflow can take a moment to start. A workflow that runs only on `push` to `main`, or only for some paths, reports nothing on a ticket's pull request. If there are no files in `.github/workflows/`, GitHub has nothing to run: use `local` (or `none`). A check that stays pending may be a stuck runner, a job waiting for approval, or a workflow waiting for a free machine. The parent doesn't check it again and again; it waits for it to end. If you want to stop waiting, tell the parent.

### Limits on messages and wake-ups

The app delivers at most about ten turns in a row started by a child's note, without a word from you; after such a run the parent says in one line that your word keeps it going. It also allows about ten messages from a chat to other sessions for each message you write; the parent keeps its messages to children few and complete, and tells you when it is close to the limit.

### Status lines and titles

The status line is plain text, so it costs almost nothing and is in the transcript. Titles are set by the parent whenever a state changes. The parent always trusts git and the pull request over its own files, and tells you where they differ: for example, if `completed-tasks.json` says merged but git shows no merge commit, it says so.
