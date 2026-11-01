# The project profile

`.claude/signalman/profile.md` holds everything specific to your project: your ticket system, branches, checks, how you release, your rules, and how much the parent may decide alone. The plugin itself knows nothing about your project; it reads this file at the start of every conversation.

`/signalman:setup` writes it (see [Set up a project](setup.md)). You can edit it by hand at any time, in any text editor. Keep the headings as they are. Changes apply the next time the parent starts a conversation, or when you ask it to read the profile again.

Below, each section with an example from a small web app.

## Ticket system

```markdown
## Ticket system

- System: clickup
- Adapter settings: workspace "Acme", list 901234567 "Web app"
- Status words: in progress = "in progress", in review = "review", done = "complete"
```

- **System:** `clickup` or `none`. See [Ticket systems](tickets.md).
- **Adapter settings:** for ClickUp, the workspace and the list (id and name) that holds this project's tickets. For none, `local files only`.
- **Status words:** your system's own words for Signalman's three meanings. The parent sets "in progress" when a child starts and "done" when you approve closing the ticket. "In review" may be `none`. With no ticket system these are `in progress`, `in review` and `done`.

## Branches

```markdown
## Branches

- Integration branch: dev
- Production branch: main
- Ticket branch pattern: feat/{id}_{Short-name}
- Pull requests: yes, through gh
```

- **Integration branch:** where ticket branches merge. Every child's worktree and branch is cut from it. If you have only one branch, put it here and set the production branch to `none`.
- **Production branch:** what "promote" means. `none` if you have no separate production branch.
- **Ticket branch pattern:** how ticket branches are named. `{id}` is the ticket id, `{Short-name}` a short form of the ticket name. `feat/86c1abc_Fix-login-on-Safari` for the example above.
- **Pull requests:** `yes, through gh` (children open them with the GitHub CLI, the parent checks them) or `no, local merges`.

## Checks before a merge

```markdown
## Checks before a merge

- Checks source: local + github
- `npm ci`: install packages
- `npm test`: unit tests
- `npm run lint`: lint over the whole project
- `npm run build`: the production build
```

- **Checks source:** where the parent gets its own proof that the checks passed, before it merges. It never takes the child's word.
  - `local`: the parent runs the commands below itself, on a clean copy of the pull request's latest commit. Use this when you have no CI, or CI that is not on GitHub (GitLab, a build server).
  - `github`: the parent waits for your GitHub checks (GitHub Actions or any other app that reports checks on pull requests) to finish on that commit.
  - `local + github`: both, on the same commit. Setup suggests this when your project has `.github/workflows/`, and `local` otherwise.
  - `none`: nothing is checked automatically. The parent still reads the child's pasted output, and tells you plainly before every merge that nothing else was checked.
- **The commands:** what a child must run and paste the output of, and what the parent runs with `local`, exactly as your CI runs them: the same command, paths and flags. A check over only the touched files does not count. The parent's clean copy has only committed files, so put any install or build step a check needs first in the list, as `npm ci` above. See [Child sessions](children.md#how-the-parent-confirms-the-checks).

## Promotion

```markdown
## Promotion

- How: a pull request from dev to main, merged with a merge commit
- Production build confirmed by: the "Deploy" workflow run on main finishing green
- One real check after promotion: open https://example.com and confirm the footer shows the new version
```

- **How:** the steps the parent follows when you say "promote".
- **Production build confirmed by:** where the parent looks to see that the production build finished.
- **One real check after promotion:** the one thing the parent checks for real before it says LIVE ON STABLE.

## Project rules the children must keep

```markdown
## Project rules the children must keep

- Rule files: CLAUDE.md, .claude/rules/
- Also: never edit files under generated/; update the CHANGELOG in every pull request
```

- **Rule files:** where your rules live. Every brief tells the child to read them first; where they and the brief disagree, your rules win and the child says so in its report.
- **Also:** anything agents tend to miss.

## Standing permissions (children may, without asking)

```markdown
## Standing permissions (children may, without asking)

- Push to their own ticket branch
- Open a pull request into the integration branch
- Run npm install when package.json changed
```

What every child may do without stopping to ask. This list goes into every brief: a child cannot take an approval relayed from another session unless its brief says how approvals arrive, so its standing permissions must be written down here.

## Authority

```markdown
## Authority

- Allow: post-comment
- Always ask: retry-transient
```

Who decides what. By default the parent decides only small things; everything else goes to you. Each row has an id you can use here:

| Id | Decision | Who decides by default |
|---|---|---|
| `answer-from-sources` | A child's question that the brief, the ticket, the project's rules or the code answer | Parent |
| `choose-allowed-option` | A choice between options the brief already allows | Parent |
| `retry-transient` | A retry after a failure that is clearly temporary (network, a flaky runner), at most twice | Parent |
| `send-back-report` | Returning a report with missing sections or evidence | Parent |
| `begin-task` | Starting a child | You (`BEGIN TASK`) |
| `scope` | Anything that changes the ticket's scope | You |
| `approve-stage` | Accepting a stage, an audit or a design | You (`APPROVE TASK`) |
| `merge` | Merging into the integration branch | You |
| `promote` | Promoting to production | You (only on "promote") |
| `ticket-status` | Changing a ticket's status | Your approval, then the parent |
| `post-comment` | Posting a ticket comment or review reply others will read | You, unless the profile allows it |
| `ui-design` | UI and visual design choices | You |
| `destructive` | Deleting branches, files or data; force-pushing; resetting | You, always |
| `outside-folder` | Writing outside the project folder; new clones or worktrees | You |
| `install-software` | Installing software or downloading files | You |
| `credentials` | Anything needing a secret, a token or a sign-in | You, always, never in chat |
| `settings` | Changing project, app or account settings | You, always |
| `failed-twice` | A stage that failed the same way twice | You |
| `contradiction` | Instructions that contradict each other | You |

- **Allow:** rows you hand to the parent in this project. For example `post-comment` for a team that wants ticket comments posted as work goes, without seeing each draft first. Or `none`.
- **Always ask:** parent rows you want brought to you instead. For example `retry-transient` if you want to hear about every retry. Or `none`.
- **Never handed over:** `credentials`, `settings` and `destructive` stay with you whatever the profile says.

When the parent decides something itself, it says so in one line. When something is yours, it writes the question out in full, with the options and how to check each.

## Tone

```markdown
## Tone

- plain everyday words
```

How the parent and children write to you. `neutral` is the default. You can ask for anything: `plain everyday words`, `short, no lists`, `explain like I'm new to git`.

## Lessons

```markdown
## Lessons

- 2026-11-03: run `npm run build` too; tests passed once while the build was broken.
```

Dated corrections learned in this project. When something goes wrong and you want it never to happen again, add a line here: the parent reads it every time.

## A whole profile

```markdown
# Signalman profile: my-app

## Ticket system

- System: none
- Adapter settings: local files only
- Status words: in progress = "in progress", in review = "in review", done = "done"

## Branches

- Integration branch: dev
- Production branch: main
- Ticket branch pattern: feat/{id}_{Short-name}
- Pull requests: yes, through gh

## Checks before a merge

- Checks source: local
- `npm ci`: install packages
- `npm test`: unit tests
- `npm run lint`: lint

## Promotion

- How: a pull request from dev to main
- Production build confirmed by: the Deploy workflow on main
- One real check after promotion: the home page loads and shows the new version

## Project rules the children must keep

- Rule files: CLAUDE.md
- Also: none

## Standing permissions (children may, without asking)

- Push to their own ticket branch
- Open a pull request into the integration branch

## Authority

- Allow: none
- Always ask: none

## Tone

- plain everyday words

## Lessons

- none yet
```
