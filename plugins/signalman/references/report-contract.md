# Report contract

A child's report is `.claude/signalman/tasks/<ticket id>/final-report.md`, shaped like `templates/final-report.md`. The parent sends back any report with a missing section, naming what is missing. "None" is a valid answer only after checking.

## Sections

| Section | Holds |
|---|---|
| Header | Ticket id and name, status (`ready for review`, `blocked` or `needs decision`), branch, full commit SHA and whether it is pushed, pull request link or "none". |
| Changed | What is observably different now, one line per item. Files only where it helps. |
| Verified | Each check: the exact command, where it ran, and its result with counts, pasted. The CI run link at this commit when CI ran. |
| Not verified | What could not be checked, and why. |
| Decisions needed | Each as a full question with its options and a recommendation. |
| Drafts for the owner | Ticket comments or review replies, ready to paste, each labelled with where it goes. Not posted by the child. |
| Found elsewhere | Problems outside this ticket: where, the evidence, who might own them. Not fixed. |
| Brief overrides | Where the child departed from the brief, and why. |
| UPDATE sections | When the owner changes the scope later: a dated `## UPDATE <date>` with the same sections that changed. |

## What the parent checks

The parent confirms the checks itself, from the source the profile names, as `references/checks.md` says. The points below are what it looks for in the report.

- "Verified" lists commands that ran in the child's session on the reported commit. A pass remembered from earlier is not evidence.
- Each check runs exactly as the project's CI runs it: the same command, paths and flags. A lint or type check over the touched files only is not a pass.
- A claim about something a person sees (a page, an error, an output) comes from a real run. A fake or harness run is labelled as one.
- The reported commit equals the pull request's head, and CI ran on it. The relevant jobs actually ran, not only "nothing failed".
- A finding the child declined that questions the approach (what the tests run against, whether a design should exist, a shared seam) is under "Decisions needed", not "Brief overrides". The owner decides those.
- Status `ready for review` means every acceptance item in the brief is met. Otherwise the status is `blocked` or `needs decision`.
