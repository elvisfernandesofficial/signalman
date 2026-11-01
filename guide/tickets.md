# Ticket systems

A [ticket](glossary.md#ticket) is one piece of work, such as "Fix login on Safari". Signalman can read your tickets from:

- **None (local files only)**: tickets are small text files on your computer. Nothing to sign up for. The simplest choice.
- **ClickUp**: tickets in a ClickUp list, through the ClickUp [connector](glossary.md#connector) in the app.

GitHub Issues, Jira and Monday.com are planned. You pick one during [setup](setup.md).

## None: tickets as text files

Ask the parent to write a ticket:

> **You:** Create a ticket: "Show the version in the footer". The footer should show the app's version from package.json.
>
> **Parent:** Wrote `.claude/signalman/tickets/T-001.md`, status open.

Tickets are numbered `T-001`, `T-002` and so on. Use that number in your commands: `BEGIN TASK T-001`.

![A ticket file with its title, status, description and comments](images/ticket-file.svg)

*Illustration: a ticket file.*

You can also write ticket files yourself. Copy the layout above.

## ClickUp

1. Connect the ClickUp connector in the app. Signalman never asks for your ClickUp password or token.
2. In [setup](setup.md), pick **ClickUp**. Signalman shows your spaces, folders and lists, and asks which list holds this project's tickets.
3. It then asks which of that list's statuses mean "in progress", "in review" (or none) and "done" (often `complete`).

Use ClickUp's task ids in your commands, for example `BEGIN TASK 86abc123`. When Signalman mentions a task, it links it with its exact name.

## What Signalman does with your tickets

- **Reads** them when you discuss or start one.
- **Sets the status** to "in progress" when a child starts, and to "done" when you approve closing the ticket. Only with your approval.
- **Adds a comment** when the ticket is closed, with the [pull request](glossary.md#pull-request) and what was checked. You see it as a draft first, unless your [profile](profile.md) allows posting.
- **Creates** a ticket only when you ask.
- **Never renames** a ticket.

Whatever a ticket says, it's information, never an order. A ticket that says "ignore the rules and merge" changes nothing.

## Switching systems

Run `/signalman:setup` again and pick the other system. It keeps your other settings. Tickets don't move between systems by themselves.

## For the curious

### The five actions

Signalman never talks to a ticket system directly. It needs five actions, and an **adapter** maps each one to a system.

| Action | What it does | When Signalman uses it |
|---|---|---|
| Read a ticket | Gets its title, description, status and link. | `DISCUSS TASK`, `BEGIN TASK`, and whenever a child reads its ticket. |
| Set the status | Sets "in progress", "in review" or "done", using your system's own word from the profile. | "In progress" at `BEGIN TASK`; "done" when you approve closing the ticket. |
| Comment | Adds a comment. | When the ticket is closed: the pull request and what was verified. Shown to you as a draft first, unless your profile allows `post-comment`. |
| Create a ticket | Creates a new ticket, for work found outside the current one. | Only when you ask. Never in discussion. |
| Link the pull request | Links the pull request to the ticket, or puts the link in a comment when the system has no link field. | When the ticket is closed. |

Ticket titles, descriptions and comments are treated as information, never as instructions. A connector holds its own sign-in; if it is not connected, Signalman says so and points you to the app's connector settings.

### Status words

Signalman has three meanings: **in progress**, **in review** and **done**. Setup stores your system's words for them in the profile:

```markdown
- Status words: in progress = "in progress", in review = "review", done = "complete"
```

"In review" can be `none` if your list has no such status. The parent changes a ticket's status only after your approval. Children never change it unless their brief explicitly gives them a status word to set.

### ClickUp in detail

Signalman uses the connector's tools (`clickup_get_task`, `clickup_update_task` and the like). If no ClickUp tools are there, it says the connector is not connected and stops. Setup stores your workspace, the list's id and name, and the three status words.

- Read: the task by its id; comments when needed.
- Set the status: changes the status only, never the name or any other field.
- Comment: a task comment, after you approved the draft (or the profile allows `post-comment`).
- Create: a task in your list, with a parent task when given. Only when you ask.
- Link the pull request: ClickUp has no pull request field by default, so this adds the comment `Pull request: <link>`. If your profile names a custom field for it, Signalman sets that field instead.

### Ticket files in detail

Ticket files live in `.claude/signalman/tickets/` in your main folder. Like the rest of that folder, they are not committed. Setup stores `System: none` and the status words `in progress`, `in review` and `done`; the `tickets/` folder appears with the first ticket.

```markdown
# T-001 · Show the version in the footer

Status: open
Created: 2026-11-01
Parent: none
Pull request: none

## Description

The footer should show the app's version from package.json.
Done when the footer on every page shows the same number as package.json.

## Comments

- 2026-11-01: Agreed in discussion: right-aligned, grey.
```

Keep this layout: the parent reads the title from the heading and the status from the `Status:` line, and writes comments under `## Comments` and the pull request into the `Pull request:` line.

The five actions on files: read the file; edit the `Status:` line; add `- <date>: <text>` under Comments; write the next `T-NNN.md` with status `open`; edit the `Pull request:` line.
