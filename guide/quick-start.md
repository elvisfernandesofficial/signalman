# Quick start

From nothing to your first finished ticket in about five minutes (plus however long Claude takes to do the work). Eight steps. Each one is a single thing to paste or type.

## Before you start

You need:

- **The Claude desktop app**, with its **Code** tab.
- **A folder with your project in it.** If it isn't a git [repository](glossary.md#repository) yet, Signalman offers to make it one in step 4. You just say yes.

That's all. The GitHub CLI is optional: without it, Signalman puts finished work into your project on your computer instead of through GitHub.

Steps 1 and 2 happen in a [terminal](glossary.md#terminal). On Windows, open the Start menu and type **Terminal**. On a Mac, press Cmd+Space and type **Terminal**.

## 1. Add Signalman's marketplace

Paste this into the terminal and press Enter:

```bash
claude plugin marketplace add elvisfernandesofficial/signalman
```

You should see a line that says the [marketplace](glossary.md#marketplace) was added.

![A terminal after adding the marketplace and installing the plugin, each with a success line](images/install.svg)

*Illustration: the terminal after steps 1 and 2.*

If you see `Filename too long` on Windows, see [Troubleshooting](troubleshooting.md#on-windows-filename-too-long).

## 2. Install the plugin

```bash
claude plugin install signalman@signalman --scope user
```

You should see a line that says the [plugin](glossary.md#plugin) was installed. Close the terminal.

## 3. Open a session on your project's main folder

Already in a session on your project's own folder, with the worktree option off? Use that one: it can be the parent too. Otherwise, in the Claude app, go to the **Code** tab and start a **new session**:

- pick your project's own folder (for example `C:\work\my-app`),
- and make sure the **worktree** option is **off**.

This [session](glossary.md#session) becomes your [parent](glossary.md#parent): Signalman's project manager. If you pick the wrong kind of session, Signalman tells you, like this, and changes nothing:

![Signalman's message in a worktree session, telling you to open the main folder instead](images/setup-worktree-warning.svg)

*Illustration: what you see if the session runs in a worktree. Start a new one as it says.*

## 4. Set Signalman up

Type:

```
/signalman:setup
```

Signalman looks at your project, tells you what it found, and asks a question or two. For each one, the first answer, marked **(Recommended)**, is the simple choice: just pick it.

- **Which ticket system?** Pick **None (local files only) (Recommended)**: your tickets are then small text files on your computer. Pick **ClickUp** only if your tickets are there and the ClickUp connector is connected in the app.
- **Make this folder a git repository?** Only asked if it isn't one yet. Pick **Yes**. This works even in an empty folder.
- **A handover file from an earlier setup?** Pick **No**, unless you have one.

![Setup listing what it found and asking which ticket system the project uses](images/setup-questions.svg)

*Illustration: setup's question about the ticket system.*

If something goes wrong later, Signalman shows 🔴 BLOCKED, and its last line always says what to do next.

## 5. Write your first ticket

In the same session, type what you want done, for example:

```
Create a ticket: "Show the version in the footer". The footer should show the app's version.
```

The parent writes ticket `T-001`. (With ClickUp, skip this step and use a ticket that is already in your list.)

![A ticket file with its title, status, description and comments](images/ticket-file.svg)

*Illustration: the [ticket](glossary.md#ticket) the parent writes.*

## 6. Start the work

Type:

```
BEGIN TASK T-001
```

The parent starts a [child](glossary.md#child) session that does the work, and shows you 🟠 **IN PROGRESS** in its [status line](glossary.md#status-line), with a link to it. You can watch the child, or do something else.

![You typing BEGIN TASK and the parent answering with an 🟠 IN PROGRESS status line and a link to the child](images/begin-task.svg)

*Illustration: starting a ticket. Here the ticket comes from ClickUp, so its id looks different.*

## 7. Wait for the blue dot

When the child is done, the parent checks its work and tells you what changed and what was proven. In the sidebar, the child's dot turns from 🟠 to 🔵: your turn.

![A sidebar with the parent and three children: one amber, one blue, one green](images/sidebar.svg)

*Illustration: the sidebar. 🟠 working, 🔵 waiting for you, 🟢 finished.*

## 8. Approve

If you are happy, type:

```
APPROVE TASK merge and close the ticket
```

The parent puts the work into your project, closes the ticket, and the state turns green: 🟢 **LIVE ON DEV**. If you want something changed instead, type `REQUEST CHANGES` and say what, in your own words.

![The parent's review, you approving, and a 🟢 LIVE ON DEV status line](images/review-merge.svg)

*Illustration: approving and merging a ticket.*

That's it: your first ticket is done. Type `BEGIN NEXT TASK` for the next one.

## Next

- [Your first ticket, start to finish](first-ticket.md) walks the same path with more detail.
- [Commands](commands.md) lists everything you can type.
- Words you don't know: [Glossary](glossary.md).
