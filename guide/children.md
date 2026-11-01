# Child sessions

A child is one Claude session that does one ticket. The parent starts it when you type `BEGIN TASK`, writes it a brief, and checks what it hands back. You approve.

## What a child does

1. Reads its brief, Signalman's rules and the report contract, your project's own rules (`CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md`, `.claude/rules/` and whatever the brief lists), and the ticket.
2. Cuts its ticket branch from the integration branch, in its own worktree.
3. Does exactly what the brief asks, nothing more. Anything else worth doing goes into its report as a proposal.
4. Writes what it finds and decides into its notes as it goes, before acting on it.
5. Runs the checks your profile names, on the exact commit it reports, and keeps their output.
6. Pushes its branch and opens a pull request into the integration branch, when the brief allows it.
7. Writes its report, ends its turn with a banner, and waits.

When the brief offers a stop (an audit, a design, a step that needs your approval), the child stops there and reports. For UI work it does the design first, then an audit with no code changes until you approve it.

A child never marks the ticket complete or changes its status (unless the brief hands it a status word), never merges into the production branch or promotes, never renames the ticket, never starts other sessions, and never asks for secrets, downloads anything, or creates folders outside the project without asking.

## Its own worktree and branch

Every child runs in its own **worktree**: a separate working copy of your repository that the app creates for it, under `.claude/worktrees/` in your project. Its ticket branch, for example `feat/86c1abc_Fix-login-on-Safari`, is cut there from the integration branch.

That way two children never overwrite each other's files, and your main folder's branch never changes under you. You can keep working in your main folder while children work.

The session is named `sm-<ticket id>` (lowercase, at most 24 characters; long ids are shortened) and titled with its state, for example `🟠 IN PROGRESS · 86c1abc_Fix login on Safari`.

## The brief

The parent writes the brief to `.claude/signalman/tasks/<id>/brief.md` in your main folder, and gives the child its full path. It holds:

- the ticket link and which ticket system to read it through;
- the scope and the approach, as you agreed them in `DISCUSS TASK`;
- what not to touch, and when to stop and ask;
- where to work: the branch name, the integration branch, the parent's folder (read only);
- your project's rule files, the checks to run, and the child's standing permissions (from your [profile](profile.md));
- how your approvals arrive: only as your own words, quoted by the parent;
- how to report back.

You can read and edit a brief before the child gets far, but the simplest way to change scope is `REQUEST CHANGES`.

## Its notes and report

The app does not let a session in one worktree write into another checkout. So the child keeps its two files in **its own worktree**, at `.claude/signalman/tasks/<id>/`:

- `progress.md`: dated notes, written before it acts on anything. A chat can be compacted and lose detail; the file stays.
- `final-report.md`: its report at the end of each stage.

These files are never committed. The child gives their full paths in its final message, the parent reads them there, and when the ticket is closed the parent copies the report into the main folder's `.claude/signalman/tasks/<id>/`. Do that before you delete the child's worktree: archiving a session can remove its worktree.

### What the report holds

Every report has these sections. The parent sends back a report with any section missing, and says which. "None" is a fine answer, but only after checking.

| Section | Holds |
|---|---|
| Header | Ticket id and name; status (`ready for review`, `blocked` or `needs decision`); branch; the full commit id and whether it is pushed; the pull request link or "none". |
| Changed | What is different now, one line each. |
| Verified | Each check: the exact command, where it ran, and its output with counts, pasted. The CI run link at this commit when CI ran. |
| Not verified | What could not be checked, and why. |
| Decisions needed | Each as a full question, with options and a recommendation. |
| Drafts for the owner | Ticket comments or review replies, ready to paste, each saying where it goes. The child never posts them itself. |
| Found elsewhere | Problems outside this ticket: where, the evidence, who might own them. Not fixed. |
| Brief overrides | Where the child departed from the brief, and why. |

When you change the scope later, the child adds a dated `## UPDATE <date>` section instead of rewriting the report.

"Ready for review" means everything the brief asked for is done. Otherwise the status is `blocked` or `needs decision`.

## What counts as evidence

The parent does not take the child's word for anything. It checks:

- **Real output, not claims.** A check counts only with its exact command and pasted output. "Tests pass" is not evidence.
- **The reported commit.** The checks ran on the commit in the report, in this session. A pass remembered from earlier does not count.
- **The same command as CI.** The same command, paths and flags as your CI. A lint over only the touched files is not a pass.
- **Real runs for what people see.** A claim about a page, an error message or an output comes from a real run. A fake or test-harness run is labelled as one.
- **The pull request matches.** The pull request's latest commit equals the reported commit, and CI actually ran the relevant jobs on it, not just "nothing failed".
- **Pushback reaches you.** If the child disagreed with the approach (what the tests run against, whether a design should exist at all), that is under "Decisions needed", and the parent brings it to you.

## How the parent confirms the checks

The child's pasted output tells the parent what the child saw. Before a merge, the parent gets its own proof, from the checks source in your [profile](profile.md#checks-before-a-merge):

- **local:** the parent takes the pull request's latest commit, unpacks a clean copy of it (`git archive`) into `.claude/signalman/tasks/<id>/run/`, and runs your check commands there, one by one. Never in the child's folder, which may hold changes that were not committed, and never in your main folder.
- **github:** the parent starts `gh pr checks <n> --watch` in the background and ends its turn. When the checks finish, the app wakes it. It then confirms that the checks ran on the latest commit, and that there were checks at all: "no checks reported" is never a pass.
- **local + github:** both, on the same commit.
- **none:** nothing runs. The parent says so in its review and again when it asks you to merge.

Each result goes into `.claude/signalman/tasks/<id>/checks.json`: the commit, each command or check, its exit code, the end of its output, and when it ran. For example:

```json
[
  {
    "sha": "4f2c9a1e…",
    "source": "local",
    "runs": [
      { "command": "npm test", "exit": 0, "outputTail": "Tests: 128 passed, 128 total", "ranAt": "2026-11-03T10:42:07Z" }
    ],
    "passed": true
  }
]
```

The parent merges only when that file shows a pass, from every source your profile names, for the commit that is the pull request's latest right now. If anyone pushed after the checks ran, they run again. Nothing is installed for this: the parent uses git, the GitHub CLI and your own commands.

## How the child talks to you

Every final message from a child starts with its banner, then:

```
STATE  86c1abc · Fix login on Safari
Latest: Pull request #42 is open; all checks passed.
```

then what it needs, written out in full, or "Nothing needed." It uses plain words unless your profile asks for another tone.

You can open a child and talk to it directly. Its scope is still its brief: to change scope or approve, go through the parent (`REQUEST CHANGES`, `APPROVE TASK`), so your words are recorded and reach the child quoted. A child only acts on an approval that is your own words, quoted: `signalman · APPROVE TASK · Owner said: «…»`. It ignores an approval the parent writes in its own words.

A child may send the parent one short question when the brief leaves something open. The parent answers what the brief, the ticket, your rules or the code settle, and brings the rest to you.
