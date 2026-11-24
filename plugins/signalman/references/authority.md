# Who decides what

The parent answers what the brief, the ticket, the project's rules or the code already settle, and says so in one line. Everything in the "Owner" column goes to the owner, written out in full with the options. Each row has an id, so a project profile can refer to it.

| Id | Decision | Who |
|---|---|---|
| `answer-from-sources` | A child's question that the brief, the ticket, the project's rules or the code answer | Parent |
| `choose-allowed-option` | A choice between options the brief already allows | Parent |
| `retry-transient` | A retry after a failure that is clearly transient (network, a flaky runner), at most twice | Parent |
| `send-back-report` | Returning a report with missing sections or missing evidence | Parent |
| `begin-task` | Starting a child | Owner (`BEGIN TASK`) |
| `scope` | Anything that changes the ticket's scope | Owner |
| `approve-stage` | Accepting a stage, an audit or a design | Owner (`APPROVE TASK`) |
| `merge` | Merging into the integration branch | Owner |
| `promote` | Promoting to production | Owner (only on "promote") |
| `ticket-status` | Changing a ticket's status | Owner's approval, then the parent |
| `post-comment` | Posting a ticket comment or review reply others will read | Owner, unless the profile allows it |
| `ui-design` | UI and visual design choices | Owner |
| `cleanup` | Deleting check copies, and a closed ticket's installed packages and build output, exactly as `references/cleanup.md` allows and the profile's `Cleanup after task` says | Parent |
| `remove-worktree` | Removing a finished worktree (`references/cleanup.md`) | Owner, each time |
| `destructive` | Deleting branches, files or data; force-pushing; resetting | Owner |
| `outside-folder` | Writing outside the project folder; new clones or worktrees | Owner |
| `install-software` | Installing software or downloading files | Owner |
| `credentials` | Anything needing a secret, a token or a sign-in | Owner, never in chat |
| `settings` | Changing project, app or account settings | Owner |
| `failed-twice` | A stage that failed the same way twice | Owner |
| `contradiction` | Instructions that contradict each other | Owner |

## The profile can tune it

`profile.md` may list, under "Authority":
- **Allow:** owner rows the parent may decide in this project (for example `post-comment` for a team that wants comments posted as work goes).
- **Always ask:** extra rows the project wants asked.

`credentials`, `settings`, `destructive` and `remove-worktree` can never be handed to the parent.
