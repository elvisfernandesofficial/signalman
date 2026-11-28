# Child sessions

A [child](glossary.md#child) is one Claude [session](glossary.md#session) that does one [ticket](glossary.md#ticket). The parent starts it when you type `BEGIN TASK`, tells it exactly what to do, and checks what it hands back. You approve.

## What a child does

1. Reads its instructions, your project's rules, and the ticket.
2. Does exactly what was asked, nothing more. Other ideas go into its report as suggestions.
3. Runs your project's [checks](glossary.md#checks) and keeps their real output.
4. Opens a [pull request](glossary.md#pull-request) with its work.
5. Writes a report, starts it with its status line, and waits.

![A child's PR READY message with the checks it ran pasted below](images/child-report.svg)

*Illustration: a child reporting back with 🔵 PR READY and its checks.*

For design work, the child shows you a design first and changes no code until you approve it.

## What a child never does

- mark the ticket done or change its status (unless told to);
- send work to your users (promote);
- rename the ticket;
- start other sessions;
- ask for passwords, download things, or create folders outside your project without asking.

## Its own copy of your project

Every child works in its own [worktree](glossary.md#worktree): a separate copy of your project, on its own [branch](glossary.md#branch). So two children never get in each other's way, and you can keep working in your main folder while they work.

In the sidebar a child is called after its ticket, for example `🟠 IN PROGRESS · 86abc123_Fix login on Safari`.

## Talking to a child

You can open a child and type to it. But to change what it should do, or to approve its work, go through the parent (`REQUEST CHANGES`, `APPROVE TASK`). That way your words are recorded and reach the child exactly as you wrote them. A child ignores an approval the parent words itself.

## How its work is checked

The parent never takes the child's word for anything. "Tests pass" doesn't count: the child must paste the real output of each check, and the parent then gets its own proof before it [merges](glossary.md#merge) anything.

## For the curious

### Step by step

1. Reads its brief, Signalman's rules and the report contract, your project's own rules (`CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md`, `.claude/rules/` and whatever the brief lists), and the ticket.
2. Cuts its ticket branch from the integration branch, in its own worktree.
3. Does exactly what the brief asks. Anything else worth doing goes into its report as a proposal.
4. Writes what it finds and decides into its notes as it goes, before acting on it.
5. Runs the checks your profile names, on the exact [commit](glossary.md#commit) it reports, and keeps their output.
6. Pushes its branch and opens a pull request into the integration branch, when the brief allows it.
7. Writes its report, starts it with its status line, and waits.

When the brief offers a stop (an audit, a design, a step that needs your approval), the child stops there and reports. For UI work it does the design first, then an audit with no code changes until you approve it.

### Worktree and name

The worktree is created by the app under `.claude/worktrees/` in your project. The ticket branch, for example `feat/86abc123_Fix-login-on-Safari`, is cut there from the integration branch. Your main folder's branch never changes under you. The session is named `sm-<ticket id>` (lowercase, at most 24 characters; long ids are shortened).

### The brief

The parent writes the brief to `.claude/signalman/tasks/<id>/brief.md` in your main folder, and gives the child its full path. It holds:

- the ticket link and which ticket system to read it through;
- the scope and the approach, from the [decision note](glossary.md#decision-note) you approved in `DISCUSS TASK`;
- your profile's "How we work" section: what you decided once for every ticket;
- what not to touch, and when to stop and ask;
- where to work: the branch name, the integration branch, the parent's folder (read only);
- your project's rule files, the checks to run, and the child's standing permissions (from your [profile](profile.md));
- how your approvals arrive: only as your own words, quoted by the parent (`signalman · APPROVE TASK · Owner said: «…»`);
- how to report back.

You can read and edit a brief before the child gets far, but the simplest way to change scope is `REQUEST CHANGES`.

### Its notes and report

The app doesn't let a session in one worktree write into another checkout. So the child keeps its two files in **its own worktree**, at `.claude/signalman/tasks/<id>/`:

- `progress.md`: dated notes, written before it acts on anything. A chat can be compacted and lose detail; the file stays.
- `final-report.md`: its report at the end of each stage.

These files are never committed. The child gives their full paths in its final message, the parent reads them there, and when the ticket is closed the parent copies the report into the main folder's `.claude/signalman/tasks/<id>/`. That must happen before the child's worktree goes: archiving a session can remove its worktree.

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

When you change the scope later, the child adds a dated `## UPDATE <date>` section instead of rewriting the report. "Ready for review" means everything the brief asked for is done; otherwise the status is `blocked` or `needs decision`.

### What counts as evidence

- **Real output, not claims.** A check counts only with its exact command and pasted output.
- **The reported commit.** The checks ran on the commit in the report, in this session. A pass remembered from earlier does not count.
- **The same command as CI.** The same command, paths and flags as your [CI](glossary.md#ci). A lint over only the touched files is not a pass.
- **Real runs for what people see.** A claim about a page, an error message or an output comes from a real run. A fake or test-harness run is labelled as one.
- **The pull request matches.** Its latest commit equals the reported commit, and CI actually ran the relevant jobs on it, not just "nothing failed".
- **Pushback reaches you.** If the child disagreed with the approach (what the tests run against, whether a design should exist at all), that is under "Decisions needed", and the parent brings it to you.

### How the parent confirms the checks

Before a merge, the parent gets its own proof, from the checks source in your [profile](profile.md#checks-before-a-merge):

- **local:** the parent takes the pull request's latest commit, unpacks a clean copy of it (`git archive`) into `.claude/signalman/tasks/<id>/run/`, and runs your check commands there, one by one. Never in the child's folder, which may hold uncommitted changes, and never in your main folder.
- **github:** the parent starts `gh pr checks <n> --watch` in the background and ends its turn. When the checks finish, the app wakes it. It then confirms that the checks ran on the latest commit, and that there were checks at all: "no checks reported" is never a pass.
- **local + github:** both, on the same commit.
- **none:** nothing runs. The parent says so in its review and again when it asks you to merge.

Each result goes into `.claude/signalman/tasks/<id>/checks.json`: the commit, each command or check, its exit code, the end of its output, and when it ran:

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

### How a child's message starts

Every final message from a child starts with its status line:

```
STATE  🔵 PR READY · 86abc123 · Fix login on Safari
Latest: Pull request #42 is open; all checks passed.
```

then what it needs, written out in full, or "Nothing needed." It uses plain words unless your profile asks for another tone.

A child may send the parent one short question when the brief leaves something open. The parent answers what the brief, the ticket, your rules or the code settle, and brings the rest to you.
