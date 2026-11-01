# ClickUp adapter

Uses the ClickUp connector the owner has connected in the app. Its tools are named like `clickup_get_task`, usually with a connector prefix (`mcp__<id>__clickup_get_task`); they often arrive deferred, so find and load them with ToolSearch (query `clickup`) before deciding they are missing. If no ClickUp tools exist, the connector is not connected: say so and stop. Follows `contract.md`.

When you mention a ClickUp task in chat, write it as a link with the exact task name: `[exact task name](url)`.

## Setup

1. `clickup_get_workspace_hierarchy` to list the spaces, folders and lists. Ask the owner, in one AskUserQuestion, which list holds this project's tickets.
2. `clickup_get_list` for that list, to read its statuses. Ask which status means "in progress", which "in review" (or none), and which "done" (often `complete`).
3. Store in the profile under "Ticket system": `System: clickup`, the workspace, the list id and name, and the three status words.

## read_task(id)

`clickup_get_task` with the task id. Return its name, description, status and URL. Comments, when needed: `clickup_get_task_comments`.

## set_status(id, status)

`clickup_update_task` with the task id and `status` set to the profile's word for that meaning. Never change the name or any other field.

## comment(id, text)

`clickup_create_task_comment` with the task id and the text, after the owner approved the draft (or the profile allows `post-comment`).

## create_task(title, description, parent?)

`clickup_create_task` in the profile's list, with the name and description, and `parent` when given. Only when the owner asks.

## link_pr(id, pr_url)

ClickUp has no pull request field by default: add a comment `Pull request: <pr_url>` through `comment`. If the profile names a custom field for it, set that with `clickup_update_task` instead.
