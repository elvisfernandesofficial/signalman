# Saving credits

Your Claude plan gives you a weekly amount of use (your "limit"). This page explains what uses it up fastest with Signalman, and what Signalman does to keep it low.

## Why a long parent chat costs more

Every time you send a message, Claude re-reads **the whole chat** before it answers. A short chat is cheap to re-read. A chat with hundreds of long messages is expensive, and it gets more expensive with every message you add.

The [parent](glossary.md#parent) lives for many tickets, so its chat is the one that grows. One owner used 30% of a weekly Pro limit in about a day, mostly because the parent's chat had grown huge, not because of the work itself.

## What Signalman does about it

Signalman keeps the parent's chat short. This is called **lean mode**, and it is on by default.

- **Discussions happen somewhere else.** `DISCUSS TASK` starts a [planning session](glossary.md#planning-session). All the back-and-forth happens there, and the parent isn't told about any of it. When you type `CLOSE DISCUSSION`, it writes a short [decision note](glossary.md#decision-note) and you approve it. The parent reads only that note, when you type `BEGIN TASK`, and keeps two or three lines about it.
- **Decisions you make once are written down once.** Things you decide for every ticket ("every page gets a picture") go into your [profile](profile.md)'s "How we work" section. Every child gets them, so nobody has to ask again.
- **The parent reads facts, not piles of text.** It looks at which files changed and whether the [checks](glossary.md#checks) passed, not at every line of code.
- **A cheaper helper reads the code.** When a child is done, a helper on a smaller model reads the changes and gives the parent a short verdict.
- **Short messages.** Two plain status lines and what the parent needs from you. No drawn pictures: they would cost tokens on every message.

![A planning session: plain-text talk, you typing CLOSE DISCUSSION, the question "Approve this decision note?", and a 💬 DISCUSSION CLOSED status line that says to type BEGIN TASK in the parent](images/discuss-planning.svg)

*Illustration: the talk stays in the planning session; only the note goes to the parent.*

You can still ask the parent a quick question ("which ticket is next?"). Anything that needs weighing options goes to a planning session.

## Start a fresh parent now and then

Even a lean parent grows over time. After each release, the parent offers once to hand over to a fresh one. Say yes, and:

1. The parent writes a short handover note into Signalman's [state folder](glossary.md#state-folder).
2. Open a **new session** on your [main folder](glossary.md#main-folder), with the [worktree](glossary.md#worktree) option **off**.
3. Type `/signalman:parent`. The new parent reads the note, your profile and the state files, and carries on where the old one stopped.

Keep the old parent in the sidebar for a while in case you want to look something up, but don't type in it any more. More on moving between manager chats: [Coming from another setup?](switching-to-signalman.md#taking-a-handover).

## Smaller models for simple tickets

A ticket that only changes some text or a setting doesn't need the biggest model. The parent may start the [child](glossary.md#child) for such a ticket on a smaller model, and says so when it does. You can ask for it too: "use a smaller model for this one".

A child can't run on a bigger model than its parent, so keep the parent on the model your hardest ticket needs.

## Next

[Commands](commands.md#discuss-task-id): `DISCUSS TASK` step by step.

## For the curious

- **How big is "huge"?** In the case above, the parent's chat had about 547,000 tokens (a token is a piece of a word, the unit Claude counts in). Every message re-read all of them.
- **Where the note lives.** `.claude/signalman/tasks/<ticket id>/decision.md` in your main folder. If the app doesn't let the planning session write there, it keeps the note in its own folder and the parent copies it over.
- **What counts as "a quick question".** One the parent can answer in a message or two from what it already has (the profile, a note, one file), and that doesn't decide what the ticket will do or how.
- **The planning session's chat isn't lost.** It stays in the sidebar. The parent reads it only if you ask.
- **Why the parent hears nothing.** Normally, each time a session the parent started finishes answering, the app sends the parent a short note, and every note makes the parent's chat longer. Right after starting a planning session, the parent *detaches* it, and from then on the app sends no notes about it. (If that ever stopped working, the other way would be for you to start the planning session yourself, as a new session on your main folder, typing `/signalman:planner <ticket id>`. Signalman doesn't need that today.)
