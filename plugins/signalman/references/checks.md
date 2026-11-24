# The checks contract

Before a merge, the parent must know that the ticket's checks finished and passed on the exact commit it is about to merge. Not from the child's words, and not by polling. Projects check in different ways (their own CI, GitHub Actions, nothing at all), so the profile names where the result comes from, under "Checks before a merge":

- Checks source: `local`, `github`, `local + github`, or `none`.

There is no code behind this (D-18, D-23). The parent follows these steps with tools it already has: git, `gh`, and the profile's check commands.

## The record

Every source writes its result to `STATE/tasks/<id>/checks.json`, a list with one record per source:

```json
[
  {
    "sha": "<full commit id that was checked>",
    "source": "local",
    "runs": [
      { "command": "<exact command>", "exit": 0, "outputTail": "<last 20 lines or so>", "ranAt": "<UTC time, ISO 8601>" }
    ],
    "passed": true
  }
]
```

Write it with Write (never a shell redirect). A new run of a source replaces that source's record. `passed` is `true` only when every run exited 0 and there was at least one run.

**The merge rule.** A merge needs, for every source the profile names, a record whose `sha` equals the pull request's head right now (`gh pr view <n> --json headRefOid`, or the branch tip with `git rev-parse` when there is no pull request) and whose `passed` is `true`. A record for an older commit does not count, whatever it says. With `none`, there is nothing to match, and the review says so.

## local

The parent runs the profile's check commands itself, on a clean copy of the head:

1. Take the head: `gh pr view <n> --json headRefOid`, or `git rev-parse <ticket branch>` after `git fetch`.
2. Make a clean copy in `STATE/tasks/<id>/run/`: empty that folder, then `git archive <sha> | tar -x -C <that folder>`. Never run checks in a child's worktree (it may hold uncommitted files) or in the main folder (its branch is not the ticket's). The folder is inside STATE, so it stays out of git and inside the project folder.
3. Run each check command from the profile, from the copy's root, exactly as written there, one at a time. Keep each one's exit code, the last lines of its output and the time.
4. Write the `local` record, then delete `run/` at once, passed or failed, as `references/cleanup.md` says ("Deleting"). The next review makes it again.

A copy from `git archive` has only committed files: no installed packages, no build output, no `.env`. If a check needs an install or a build first, that step belongs in the profile's check commands, in order, so it runs here too. A check that cannot run in a clean copy is a finding for the owner, not a reason to run it elsewhere.

## github

GitHub runs the checks; the parent waits for them without polling:

1. Note the head: `gh pr view <n> --json headRefOid`.
2. Run `gh pr checks <n> --watch --fail-fast` **as a background command**. Its exit wakes the parent; meanwhile the parent ends its turn. Exit `0` means every check passed, `1` a failure or no checks at all, `8` still pending.
3. When it exits, run `gh pr view <n> --json headRefOid,statusCheckRollup`:
   - If `headRefOid` is not the head from step 1, someone pushed during the watch: start again at step 1.
   - If `statusCheckRollup` is empty, GitHub ran **no checks** on this commit. That is "no CI", not a pass: record `passed: false` and say "GitHub reported no checks" in the review. Right after a push a workflow may not have started yet; the parent may run the watch once more (authority row `retry-transient`), then asks the owner.
   - Otherwise each entry's `conclusion` (or `state`, for older status checks) says how it ended.
4. Write the `github` record: one run for the `gh pr checks` command (its exit and the last lines of its output), then one run per check from the rollup, with the check's name as `command`, `0` for `SUCCESS`, `NEUTRAL` or `SKIPPED` and `1` for anything else, its link as `outputTail` and its `completedAt` as `ranAt`.

A check that never finishes keeps the watch running. The parent does not poll it; `TASK STATUS` shows it as pending, and the owner decides whether to wait, rerun it on GitHub, or stop.

## local + github

Both sections above, on the same head. Run the GitHub watch in the background first, then the local checks while it runs. The merge needs both records, with the same `sha`, both passed.

## none

Nothing runs automatically. The parent still checks the child's pasted output against the reported commit (`references/report-contract.md`), and says plainly in the review and in the merge request to the owner: "Nothing was checked automatically on this commit."

## Other CI

A project whose CI is not on GitHub (GitLab, a build server) uses `local`, with check commands that match what its CI runs. Other sources may follow, each as a section here with the same record.
