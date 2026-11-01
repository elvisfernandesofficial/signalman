# The "none" adapter: local files only

For projects without a ticket system. Tickets live as Markdown files in `.claude/signalman/tickets/`, so the whole workflow works with nothing but the project folder. Follows `contract.md`. Write the files with Write and Edit only.

## Setup

Store `System: none` in the profile, with the status words `in progress`, `in review` and `done`. Create the folder `.claude/signalman/tickets/` when the first ticket is written.

## A ticket file

`.claude/signalman/tickets/<id>.md`, where `<id>` is `T-001`, `T-002`… (the next number after the highest file there):

```markdown
# T-001 · Short ticket name

Status: open
Created: 2026-11-01
Parent: none
Pull request: none

## Description

What is wrong or wanted, and how we know it is done.

## Comments

- 2026-11-01: First comment.
```

## read_task(id)

Read `tickets/<id>.md`. The title is the heading after the id, the status is the `Status:` line, and the link is the file's path relative to the repository.

## set_status(id, status)

Edit the `Status:` line to the profile's word for that meaning.

## comment(id, text)

Append `- <date>: <text>` under `## Comments`. The owner sees the draft first unless the profile allows `post-comment`.

## create_task(title, description, parent?)

Write the next `T-NNN.md` with `Status: open`, today's date, the parent id or `none`, and the description. Only when the owner asks; in DISCUSSION mode, write nothing.

## link_pr(id, pr_url)

Edit the `Pull request:` line.
