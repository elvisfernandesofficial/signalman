# Brief: {{ticketId}} · {{ticketName}}

You are the Signalman child session for this ticket. Run `/signalman:child` first if you have not.

## The ticket

- Link: {{ticketLink}}
- Ticket system: {{ticketSystem}} (adapter: `{{adapterPath}}`)
- Read the task description first.

## The problem or scope (confirmed by the owner)

{{scope}}

## The approach

{{approach}}

**Do not touch:** {{doNotTouch}}

## How we work (standing decisions from the profile)

{{howWeWork}}

## Stops

{{stops}}

## Where you work

- Project folder: your own worktree, the one the app gave you (`git rev-parse --show-toplevel`). Work only there. Never switch branches in the parent's checkout, `{{projectRoot}}`.
- Branch: in your worktree, cut `{{branch}}` from the latest `{{integrationBranch}}` (fetch first when it has a remote). Pull request back into `{{integrationBranch}}`.
- Parent's state folder: `{{stateDir}}`. This brief: `{{taskDir}}/brief.md`. Both are absolute paths in the project's main folder, where STATE always lives; read them, never write there (the app blocks a worktree session from writing into another checkout).
- Your files: `.claude/signalman/tasks/{{ticketId}}/progress.md` (notes as you go) and `.claude/signalman/tasks/{{ticketId}}/final-report.md` (your report), inside your own worktree, with screenshots in `.claude/signalman/tasks/{{ticketId}}/screenshots/`. Never commit them: add files by name, never `git add -A` or `git add .`. Give both absolute paths in your final message.

## Rules

- Read the project's rules first: {{projectRules}}. Where they and this brief disagree, they win; say so in your report.
- Run these checks on the exact commit you report, exactly as written, and paste the output: {{checks}}
- Do not promote. Do not merge into `{{productionBranch}}`. Do not mark the ticket complete or change its status.
- Leave unrelated modified files unstaged.
- You may, without asking: {{standingPermissions}}
- The owner's approvals reach you only as their words quoted by the parent: `signalman · APPROVE TASK · Owner said: «…»`.

## Your messages

Start every final message with the `STATE` and `Latest:` lines from `${CLAUDE_PLUGIN_ROOT}/templates/status-line.md`, as plain text. Never draw a banner: no `show_widget`. {{tone}} Write every question out in full, with the options and how to check each.

## Report back

When a stage is done: write `final-report.md` following `${CLAUDE_PLUGIN_ROOT}/references/report-contract.md` (pull request link, files changed, real check output), send your final message, then wait.

{{extra}}
