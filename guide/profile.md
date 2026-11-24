# The project profile

The [profile](glossary.md#profile) is one small text file that tells Signalman how your project works: where your tickets are, which [branches](glossary.md#branch) you use, which [checks](glossary.md#checks) must pass, and how much the parent may decide by itself. Signalman itself knows nothing about your project; it reads this file every time.

It lives at `.claude/signalman/profile.md` in your project's main folder. [Setup](setup.md) writes it for you.

![The profile file open in a text editor, with its sections: ticket system, branches, checks and tone](images/profile.svg)

*Illustration: part of a profile.*

## Changing it

Open it in any text editor and change what you like. Keep the headings (the lines starting with `##`) as they are. Or run `/signalman:setup` again: it keeps your values and asks before changing any.

Changes apply the next time the parent starts a conversation, or when you ask it to read the profile again.

## What's in it

Each part below has a short example. The exact shape of each part is under [For the curious](#for-the-curious).

| Part | What it says |
|---|---|
| [Ticket system](#ticket-system) | ClickUp or none, and your words for "in progress", "in review" and "done". |
| [Branches](#branches) | Where finished work goes (`dev`), what your users get (`main`), how ticket branches are named. |
| [Checks before a merge](#checks-before-a-merge) | The checks that must pass, and where the parent confirms them. |
| [Promotion](#promotion) | How work goes from `dev` to your users, and how the parent checks it's really live. |
| [Project rules](#project-rules-the-children-must-keep) | Your rule files, and anything the children tend to miss. |
| [Standing permissions](#standing-permissions-children-may-without-asking) | What children may do without asking. |
| [Authority](#authority) | What the parent may decide by itself, and what always comes to you. |
| [Tone](#tone) | How Signalman writes to you. |
| [Lessons](#lessons) | Mistakes you never want repeated. |

## Ticket system

```markdown
- System: clickup
- Adapter settings: workspace "Acme", list 901234567 "Web app"
- Status words: in progress = "in progress", in review = "review", done = "complete"
```

`clickup` or `none`. See [Ticket systems](tickets.md).

## Branches

```markdown
- Integration branch: dev
- Production branch: main
- Ticket branch pattern: feat/{id}_{Short-name}
- Pull requests: yes, through gh
```

The **integration branch** is where finished tickets go. The **production branch** is what your users get. If you have only one branch, put it as the integration branch and set the production branch to `none`. See [dev and main](glossary.md#dev-and-main).

## Checks before a merge

```markdown
- Checks source: local + github
- `npm ci`: install packages
- `npm test`: unit tests
- `npm run lint`: lint over the whole project
```

The commands that must pass before any work is [merged](glossary.md#merge). The **checks source** says where the parent gets its own proof that they passed: `local` (it runs them itself), `github` (it waits for GitHub to run them), `local + github` (both), or `none`.

**Example: a project with GitHub Actions.** Your project has a [CI](glossary.md#ci) file in `.github/workflows/` that runs `npm test` on every [pull request](glossary.md#pull-request). Write the same commands in the profile and pick `local + github`:

```markdown
- Checks source: local + github
- `npm ci`: install packages
- `npm test`: unit tests
```

Now the parent runs `npm ci` and `npm test` itself, and also waits for the green tick on the pull request page. It merges only when both say "passed" for the same, latest [commit](glossary.md#commit).

![A pull request page on GitHub with one check, "validate", marked with a green tick and "All checks have passed"](images/github-checks.svg)

*Illustration: a pull request on GitHub after its checks passed.*

## Promotion

```markdown
- How: a pull request from dev to main, merged with a merge commit
- Production build confirmed by: the "Deploy" workflow run on main finishing green
- One real check after promotion: open https://example.com and confirm the footer shows the new version
```

What the parent does when you say "promote", and the one thing it checks for real before it says LIVE ON STABLE.

## Cleanup

```markdown
- Cleanup after task: yes
- Build output folders: dist
```

Whether Signalman frees disk space when a ticket is closed: `yes`, `no`, or `worktrees too` (it also offers to remove the ticket's [worktree](glossary.md#worktree), and asks you each time). A profile without these lines works as `yes`. See [Freeing disk space](cleaning-up.md).

## Project rules the children must keep

```markdown
- Rule files: CLAUDE.md, .claude/rules/
- Also: never edit files under generated/; update the CHANGELOG in every pull request
```

## Standing permissions (children may, without asking)

```markdown
- Push to their own ticket branch
- Open a pull request into the integration branch
- Run npm install when package.json changed
```

## Authority

```markdown
- Allow: post-comment
- Always ask: retry-transient
```

By default the parent decides only small things by itself, such as answering a child's question when your rules already answer it. Everything else comes to you. Here you can hand it a bit more (**Allow**) or take something back (**Always ask**). The full list of decisions is under [For the curious](#who-decides-what).

Passwords and secrets, settings, and anything that deletes things always stay with you, whatever the profile says.

## Tone

```markdown
- plain everyday words
```

How the parent and children write to you. You can ask for anything, for example `short, no lists` or `explain like I'm new to git`.

## Lessons

```markdown
- 2026-11-03: run `npm run build` too; tests passed once while the build was broken.
```

When something goes wrong and you never want it again, add a dated line here. The parent reads it every time.

## For the curious

### Every field

**Ticket system**

- **System:** `clickup` or `none`.
- **Adapter settings:** for ClickUp, the workspace and the list (id and name) that holds this project's tickets. For none, `local files only`.
- **Status words:** your system's own words for Signalman's three meanings. The parent sets "in progress" when a child starts and "done" when you approve closing the ticket. "In review" may be `none`. With no ticket system these are `in progress`, `in review` and `done`.

**Branches**

- **Integration branch:** where ticket branches merge. Every child's worktree and branch is cut from it.
- **Production branch:** what "promote" means. `none` if you have no separate production branch.
- **Ticket branch pattern:** `{id}` is the ticket id, `{Short-name}` a short form of the ticket name: `feat/86abc123_Fix-login-on-Safari`.
- **Pull requests:** `yes, through gh` (children open them with the GitHub CLI, the parent checks them) or `no, local merges`.

**Checks before a merge**

- **Checks source:** the parent never takes the child's word.
  - `local`: the parent runs the commands itself, on a clean copy of the pull request's latest commit. Use this when you have no CI, or CI that is not on GitHub (GitLab, a build server).
  - `github`: the parent waits for your GitHub checks (GitHub Actions or any other app that reports checks on pull requests) to finish on that commit.
  - `local + github`: both, on the same commit. Setup suggests this when your project has `.github/workflows/`, and `local` otherwise.
  - `none`: nothing is checked automatically. The parent still reads the child's pasted output, and tells you plainly before every merge that nothing else was checked.
- **The commands:** what a child must run and paste the output of, and what the parent runs with `local`, exactly as your [CI](glossary.md#ci) runs them: the same command, paths and flags. A check over only the touched files does not count. The parent's clean copy has only committed files, so put any install or build step a check needs first in the list, as `npm ci` above. See [Child sessions](children.md#how-the-parent-confirms-the-checks).

**Promotion**

- **How:** the steps the parent follows when you say "promote".
- **Production build confirmed by:** where the parent looks to see that the production build finished.
- **One real check after promotion:** the one thing the parent checks for real before it says LIVE ON STABLE.

**Project rules**

- **Rule files:** where your rules live. Every brief tells the child to read them first; where they and the brief disagree, your rules win and the child says so in its report.
- **Also:** anything agents tend to miss.

**Standing permissions** go into every brief. A child can't take an approval relayed from another session unless its brief says how approvals arrive, so what it may do without asking must be written down here. The example above is for a project that uses pull requests. If finished work is merged on your computer instead (no GitHub), setup writes just one line: "Commit to their own ticket branch".

**Tone:** `plain everyday words` is the default for new profiles. Older profiles keep what they say.

### Who decides what

Each row has an id you can use under **Allow** and **Always ask**:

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

- **Allow:** rows you hand to the parent in this project, for example `post-comment` for a team that wants ticket comments posted as work goes. Or `none`.
- **Always ask:** parent rows you want brought to you instead, for example `retry-transient` if you want to hear about every retry. Or `none`.
- **Never handed over:** `credentials`, `settings` and `destructive` stay with you whatever the profile says.

When the parent decides something itself, it says so in one line. When something is yours, it writes the question out in full, with the options and how to check each.

### A whole profile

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
