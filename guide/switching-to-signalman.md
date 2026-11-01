# Coming from another setup

Maybe you already run a project with Claude in a "manager and workers" way: one chat that plans and hands out work, and other chats that build. This page shows how to move that project to Signalman, and how to bring along what the old manager chat knows.

## Already have a parent-child setup?

**Start a new [parent](glossary.md#parent). Don't turn your old manager chat into one.**

Why:

- **The rules would mix.** Your old chat has its own way of working, built up over many messages. Signalman brings its own rules. In one chat they would mix, and some would contradict each other. The chat could then follow the wrong one.
- **A long chat is slower and costs more.** Every message re-reads the whole conversation. A fresh parent starts small.

Steps:

1. **Let the old workers finish, or pause them.** Each old worker chat should either finish its job or stop at a clean point. Tell them so in their own chats.
2. **Open a new [session](glossary.md#session)** in the Code tab, on your project's [main folder](glossary.md#main-folder) (for example `C:\work\my-app`), with the [worktree](glossary.md#worktree) option **off**.
3. **Type `/signalman:setup`** in it. If you want to bring along what the old chat knows, take a handover first (below).

That new session is your parent from now on.

## Taking a handover

The old manager chat knows things that are written down nowhere else: which tickets are half done, what you decided, which commands must pass. Ask it to write them into a file, then let Signalman's setup read that file.

### 1. Ask the old manager chat for a handover file

Paste this into the old chat:

```text
We are moving this project to Signalman, which starts a new manager session.
Please write a handover file called handover.md in the project's main folder.
Put in it, in plain words:

1. Work in progress: every ticket that is not finished, with its branch and
   pull request if it has them, and where it stands.
2. Decisions made and why.
3. Project rules you learned: the checks that must pass, how branches are named,
   and things to avoid.
4. Open questions that still need an answer.

Change nothing else: no code, no branches, no tickets.
```

![The old manager chat confirming it wrote handover.md, with its four parts](images/handover-old-parent.svg)

*Illustration: the old manager chat after writing the handover file.*

Open `handover.md` and read it. Fix anything that is wrong or missing: it is your project.

### 2. Run setup in the new parent

In the new session (main folder, worktree option off), type `/signalman:setup`. When it asks **"Do you have a handover file from an earlier setup?"**, answer yes.

Setup reads the file. It puts the rules into your [profile](glossary.md#profile), notes the open work, and shows you what it took so you can correct it before anything is saved.

![Setup asking about a handover file, then listing the checks, rules, open work and open question it took from it](images/handover-setup.svg)

*Illustration: setup reading a handover file.*

### 3. Keep the old chat for a while

Don't delete the old chat yet. Keep it until the new parent has finished one [ticket](glossary.md#ticket) from start to finish. If something turns out to be missing, you can still ask the old chat.

After that, archive the old chat (right-click it in the sidebar).

## Next

Your first ticket with the new parent: [Your first ticket, start to finish](first-ticket.md).

## For the curious

- **Where the file goes.** `handover.md` belongs in the main folder, not inside a worktree: a worktree's loose files are lost when it is archived.
- **Old branches and pull requests.** They stay as they are. The new parent sees them in git and in the handover file, and can pick them up as tickets.
- **Old workers that are still running.** Two managers giving orders in one project is how work gets done twice or lost. That is why step 1 finishes or pauses them first.
