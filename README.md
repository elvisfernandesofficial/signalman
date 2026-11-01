# Signalman

A free, shareable parent/child session workflow for the Claude desktop app, with ticket-system adapters, visible state (banners and sidebar) and owner approval gates.

One **parent** session turns tickets into work. It starts one **child** session per ticket, never builds anything itself, checks every claim against git, and asks you, the owner, for approval at each gate. You see the state at a glance: a coloured banner at the top of each message and a state emoji in each session's title in the sidebar.

Status: early development, private. Design notes: [docs/handover.md](docs/handover.md) and [docs/design-decisions.md](docs/design-decisions.md).

## Requirements

- The Claude desktop app, Code tab.
- A git repository with at least one commit.
- Setup and the parent run in a session opened on the project's **main folder**, with the app's worktree option off. In a worktree session the app blocks writes to the main folder and will not move the session there, so Signalman stops at once and tells you how to start the right session.
- For ClickUp: the ClickUp connector, connected in the app.
- While the repository is private: git access to it on your machine (`gh auth login`, then `gh auth setup-git`, or an SSH key).

## Install

```bash
claude plugin marketplace add elvisfernandesofficial/signalman
```

```bash
claude plugin install signalman@signalman --scope user
```

Then open a new session: plugins load when a session starts.

## Use

The full walk-through is in the [user guide](guide/README.md), starting with [your first ticket](guide/first-ticket.md). In short:

1. Start a session on your project's main folder, with the worktree option off. There, `/signalman:setup` asks which ticket system you use (ClickUp or none) and writes a profile to `.claude/signalman/`, excluded from git.
2. In the session that will be the parent (also on the main folder, not a worktree), type `/signalman:parent`, or just type one of the commands below: either way loads the parent's instructions.
3. Talk to the parent with these commands:

| Command | Meaning |
|---|---|
| `DISCUSS TASK <id>` | Talk a ticket through. Nothing changes. |
| `BEGIN TASK <id>` | Start a child session for the ticket. |
| `TASK STATUS` | Where things stand. Nothing changes. |
| `REVIEW TASK` | The parent checks the child's work against git and the pull request. |
| `REQUEST CHANGES` | Send your change requests to the child. |
| `APPROVE TASK` | Approve. The parent may then merge, promote and close the ticket, as far as your words go. |
| `BEGIN NEXT TASK` | Start the next ticket. |
| `PAUSE TASK` / `RESUME TASK` | Pause or resume the child. |

Each command, with an example: [guide/commands.md](guide/commands.md).

## Documentation

- [User guide index](guide/README.md)
- [Install, update and uninstall](guide/install.md)
- [Set up a project](guide/setup.md)
- [Commands](guide/commands.md)
- [The lifecycle, banners and sidebar](guide/lifecycle.md)
- [Your first ticket, start to finish](guide/first-ticket.md)
- [The project profile](guide/profile.md)
- [Child sessions](guide/children.md)
- [Ticket systems](guide/tickets.md)
- [Versions and releases](guide/releases.md)
- [Troubleshooting](guide/troubleshooting.md)
- [Limits](guide/limits.md)
- [FAQ](guide/faq.md)

## Versions and updates

Each version has a number like `0.1.0`. A higher last number means fixes and small changes; a higher middle number means new features or changed behaviour. Versions stay below `1.0.0` until the public launch. You get only released versions: unreleased work never reaches your install.

To update:

```bash
claude plugin marketplace update signalman
```

```bash
claude plugin update signalman@signalman
```

The first command fetches the list of released versions, the second updates your installed copy. Then open a new session: the new version loads when a session starts.

What changed in each version: [CHANGELOG.md](CHANGELOG.md).

## What's inside

```
.claude-plugin/marketplace.json   the marketplace
plugins/signalman/
  skills/      parent, child, setup, status
  references/  rules, authority, report contract, app limits
  templates/   banner, brief, progress, final report, profile
  adapters/    contract, clickup, none
docs/          design notes (not shipped)
```

## Limits

See [guide/limits.md](guide/limits.md).
