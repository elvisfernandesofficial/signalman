# Signalman

Signalman lets Claude work through your project's tickets like a small team, inside the Claude desktop app. One session plans and checks, one session per ticket does the work, and you say yes or no at every step while a status line and coloured sidebar dots show where everything stands.

![A sidebar with a parent session and three children marked amber, blue and green](guide/images/sidebar.svg)

*Illustration: a parent and three child sessions in the app's sidebar. 🟠 working, 🔵 waiting for you, 🟢 finished.*

Free to use, under the [MIT licence](LICENSE).

## Start here

**[Quick start](guide/quick-start.md)**: from nothing to your first finished ticket in eight steps.

## Requirements

- The Claude desktop app, Code tab.
- A project that is a git repository with at least one commit.
- Setup and the parent run in a session on the project's **main folder**, with the app's worktree option **off**. Signalman checks this and tells you what to do if it's wrong.
- For ClickUp: the ClickUp connector, connected in the app.

## Install

In a terminal:

```bash
claude plugin marketplace add elvisfernandesofficial/signalman
```

```bash
claude plugin install signalman@signalman --scope user
```

Then open a new session in the app. More, including updates: [Install, update and uninstall](guide/install.md).

## Limits

- **Desktop app only.** It doesn't work in a plain terminal or an IDE yet.
- **Two ticket systems:** ClickUp, or none (text files). GitHub Issues, Jira and Monday.com are planned.
- **Its rules are instructions, not locks.** "Children never mark a ticket done" is something the sessions follow, not something the app enforces.
- **You type every start.** A new child only starts from a message you typed yourself (`BEGIN TASK`).
- **Sidebar titles depend on the parent** remembering to change them. `TASK STATUS` always gives the true state.

All of them, with the reasons: [Limits](guide/limits.md).

## What Signalman runs

Signalman is only instructions (skills): no code of its own, no hooks and no MCP servers. It asks Claude to do these things on your computer, under your normal Claude permissions:

- run `git`, and GitHub's `gh` if your project uses it;
- run your project's own check commands, the ones in your [profile](guide/profile.md);
- start and message other Claude sessions, one per ticket;
- delete installed packages and build output of finished tickets, unless you [turn that off](guide/cleaning-up.md);
- check GitHub for a newer version of Signalman.

## Privacy

Signalman has no server: its author receives nothing from you or your projects, and there is no tracking.

- **On your computer:** ticket details, notes and reports are saved in your project's `.claude/signalman/` folder. They can include names or emails if your tickets do.
- **ClickUp**, only if you choose it: Signalman reads your tickets and updates them through your own ClickUp connector.
- **GitHub**, if your project uses it: Signalman pushes branches, and opens, reads and merges pull requests, with your own git and GitHub sign-in. It also checks GitHub for a newer version of Signalman.

Everything in full: [Privacy policy](PRIVACY.md).

## The commands

| Type | What happens |
|---|---|
| `DISCUSS TASK <id>` | Talk a ticket through in a planning session. The parent hears nothing until you type `CLOSE DISCUSSION` there, approve the short decision note, and come back with `BEGIN TASK`. Nothing changes. |
| `BEGIN TASK <id>` | Start a child session for the ticket. |
| `TASK STATUS` | Where things stand. Nothing changes. |
| `REVIEW TASK` | The parent checks the child's work. |
| `REQUEST CHANGES` | Send your changes to the child. |
| `APPROVE TASK` | Say yes, and how far the parent may go (merge, promote, close the ticket). |
| `BEGIN NEXT TASK` | Start the next ticket. |
| `PAUSE TASK` / `RESUME TASK` | Pause or resume the child. |

Each one with an example: [Commands](guide/commands.md).

## The guide

- [Quick start](guide/quick-start.md)
- [Glossary](guide/glossary.md)
- [Install, update and uninstall](guide/install.md)
- [Updating](guide/updating.md)
- [Coming from another setup?](guide/switching-to-signalman.md)
- [Set up a project](guide/setup.md)
- [Commands](guide/commands.md)
- [Status line, sidebar and the steps of a ticket](guide/lifecycle.md)
- [Your first ticket, start to finish](guide/first-ticket.md)
- [The project profile](guide/profile.md)
- [Child sessions](guide/children.md)
- [Ticket systems](guide/tickets.md)
- [Versions and releases](guide/releases.md)
- [Troubleshooting](guide/troubleshooting.md)
- [Saving credits](guide/saving-credits.md)
- [Limits](guide/limits.md)
- [FAQ](guide/faq.md)

What changed in each version: [CHANGELOG.md](CHANGELOG.md).

## For the curious

Design notes for people working on Signalman: [docs/handover.md](docs/handover.md) and [docs/design-decisions.md](docs/design-decisions.md).

```
.claude-plugin/marketplace.json   the marketplace
plugins/signalman/
  skills/      parent, child, planner, setup, status, cleanup
  references/  rules, authority, report contract, app limits
  templates/   status line, brief, progress, final report, profile
  adapters/    contract, clickup, none
guide/         the user guide (not shipped)
docs/          design notes (not shipped)
```
