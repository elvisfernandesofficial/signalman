# Changelog

What changed in each version of the Signalman plugin. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/): 1.0.0 is the first public version.

Every ticket adds a line under **Unreleased**. A release moves those lines into a dated version section.

## [Unreleased]

### Changed

- The [privacy policy](PRIVACY.md) no longer has a section about age.
- The README says what Signalman runs on your computer.

## [1.0.2] - 2026-12-24

### Added

- A [privacy policy](PRIVACY.md), linked from `plugin.json` and a new Privacy section in the README. It says what Signalman reads and stores, and what it sends to ClickUp and GitHub.

## [1.0.1] - 2026-12-24

### Added

- An icon for the plugin: a signal with the amber, blue and green state colours (`.claude-plugin/icon.png`).

## [1.0.0] - 2026-12-24

The first public version.

### Added

- Signalman is free to use under the MIT licence: a `LICENSE` file in the repository and in the plugin, and `license` in `plugin.json`. The README now lists the main limits.

### Changed

- The README and the [install page](guide/install.md) no longer ask for access to a private repository, and the install page lists all six commands. Names of the owner's other projects are gone from the app limits and design notes.

## [0.7.1] - 2026-11-28

### Changed

- No more banners. The parent, children, planning sessions and `TASK STATUS` no longer draw a coloured box on every message, which cost tokens each turn. Every message now starts with two plain lines, `STATE  <dot> <STATE> · <ticket>` and `Latest: …`, with the same coloured dot as the sidebar. `templates/status-banner.md` is now `templates/status-line.md`. The guide's pictures and [lifecycle page](guide/lifecycle.md) show the new line. Nothing to change in your project: update and open a new session.

## [0.7.0] - 2026-11-24

### Added

- Signalman frees disk space. Check copies go right after their checks, and closing a ticket keeps the child's report, notes and screenshots, then deletes its installed packages and build output and says how much space came back. New profile lines `Cleanup after task` (`yes`, `no`, `worktrees too`) and `Build output folders`; profiles without them work as `yes`, and completed-task entries without the new `worktree` field are still read. A whole worktree is removed only after asking. New command `/signalman:cleanup` for older projects: it lists only, unless you add `--apply` and say yes. New guide page [Freeing disk space](guide/cleaning-up.md).

## [0.6.1] - 2026-11-01

### Changed

- Quiet planning sessions. The parent detaches each planning session right after starting it, so your talk there never wakes the parent or lengthens its chat (measured in the app, `references/app-limits.md`). You close a discussion by typing the new `CLOSE DISCUSSION` in the planning session; it writes the decision note, you approve it, and it tells you to type `BEGIN TASK <id>` in the parent, which reads the note only then. A planning session draws a banner only twice: DISCUSSING on its first message, and the new purple DISCUSSION CLOSED when you close it; everything in between is plain text. The parent draws no banner in DISCUSSION mode, only the two STATE lines. [Commands](guide/commands.md#close-discussion), [Banners](guide/lifecycle.md) and [Saving credits](guide/saving-credits.md) match, with new pictures. A planning session started by 0.6.0 still works: its notes get a one-line answer and the parent reads its note at `BEGIN TASK`.

## [0.6.0] - 2026-11-01

### Added

- Lean parent mode, to save credits: `DISCUSS TASK` (or "Let's discuss …") now starts a planning session (`/signalman:planner`) that talks the ticket through, changes nothing, and ends with a short decision note you approve. The parent keeps only the note. New purple DISCUSSING banner (💬 in the sidebar), a decision note template, and a "How we work" section in the profile for standing decisions, which every brief carries. New guide page [Saving credits](guide/saving-credits.md), with pictures.

### Changed

- The parent is lean by default: short messages, facts instead of full diffs and logs, code reviews by a helper on a cheaper model, smaller models for simple tickets, and an offer to hand over to a fresh parent after each release. [Commands](guide/commands.md#discuss-task-id) and [Banners, sidebar and the steps of a ticket](guide/lifecycle.md) explain DISCUSSING. Existing profiles without "How we work" keep working: the brief then says "None yet."

## [0.5.1] - 2026-11-01

### Fixed

- Setup in an empty folder: the first commit uses `--allow-empty` when nothing is staged, and the `/.claude/signalman/` exclude line is written right after `git init`, before anything is added, so an existing state folder is never committed. Setup's findings are in plain words, it suggests `ticket/{id}-{short-name}` when a project has no branch rule, and the profile's standing permissions fit local merges ("Commit to their own ticket branch") as well as pull requests. [Set up a project](guide/setup.md) and its picture match.
- Banners: DISCUSSION now uses the app's purple `pro` colour (the `info` it named does not exist, so it drew without colour); projects with only one branch see a green MERGED banner instead of LIVE ON DEV and never LIVE ON STABLE; "changes requested" shows IN PROGRESS and "needs decision" shows AWAITING YOUR REVIEW, written down. The guide's lifecycle page and banner pictures match.

## [0.5.0] - 2026-11-01

### Added

- Two guide pages, with mock-up pictures: [Updating](guide/updating.md) (which version you have, the two update commands, update between tickets, your project's files are kept) and [Coming from another setup?](guide/switching-to-signalman.md) (start a new parent instead of converting an old manager chat, and take a handover through a `handover.md` that setup reads). `CLAUDE.md` gains a release rule: a release never breaks a project's existing `.claude/signalman/` files.

### Changed

- Simpler setup for people new to git: "None (local files only)" comes first and is recommended; setup offers to make the folder a git repository (with a first commit) instead of stopping; without a signed-in GitHub CLI it offers local merges; it asks once for a handover file from an earlier setup; new profiles use the tone "plain everyday words".
- Every NOT LIVE / BLOCKED message ends with one clear next step, and setup and TASK STATUS say once when a newer Signalman is out, with the two update commands (`references/updates.md`). The quick start, setup and troubleshooting pages explain each, with a new picture of the repository offer.

## [0.4.1] - 2026-11-01

### Added

- A GitHub Actions workflow, `validate`, runs both `claude plugin validate --strict` checks on every pull request into `dev` and `main`, and on pushes to them. The profile guide shows a `local + github` example with a picture of a pull request's green check.

### Changed

- The quick start and setup say the session you are in can be the parent when it is on the main folder with the worktree option off.
- The repository keeps LF line endings everywhere (`.gitattributes`), and Troubleshooting explains the harmless "LF will be replaced by CRLF" warning.

## [0.4.0] - 2026-11-01

### Changed

- The user guide is rewritten in plain words for people who build by talking to Claude: a new quick start (eight steps) and glossary, deep detail moved to a "For the curious" section at the end of each page, and illustrated mock-up screenshots of the app in `guide/images/` on every page.

## [0.3.0] - 2026-11-01

### Added

- A checks contract (`references/checks.md`): before a merge the parent confirms the checks passed on the exact head commit, from the source the profile names (`local`, `github`, `local + github` or `none`), and records the result in `checks.json`. Setup suggests a source; "no checks reported" never counts as a pass (D-23).

## [0.2.0] - 2026-11-01

### Added

- A user guide in `guide/`: install, setup, every command with an example, the lifecycle with its banners and sidebar dots, a first ticket end to end, the profile field by field, child sessions, ticket systems, releases, troubleshooting, limits and an FAQ. The README links each page.

### Changed

- The state folder `.claude/signalman/` is always in the project's main folder, found from `git rev-parse --git-common-dir`, never inside a worktree, where it would be lost when the worktree is archived. Defined once in `references/rules.md`; every skill and the brief template point to it (D-22).

## [0.1.0] - 2026-11-01

The first version: a parent session that runs a project's tickets, one child session per ticket, and the owner's approval at every gate.

### Added

- Four skills, run as `/signalman:<name>`:
  - `parent`: the project manager. Talks tickets through, starts one child per ticket, checks every claim against git and the pull request, asks the owner at each gate, and shows the state as a coloured banner and a sidebar title. Starts with `/signalman:parent` or a command word (`DISCUSS TASK`, `BEGIN TASK`, `TASK STATUS`, `REVIEW TASK`, `REQUEST CHANGES`, `APPROVE TASK`, `BEGIN NEXT TASK`, `PAUSE TASK`, `RESUME TASK`) (D-19).
  - `child`: does one ticket on its own branch, following the parent's brief, and reports with real evidence.
  - `setup`: asks which ticket system the project uses, fills a project profile, and creates the git-excluded `.claude/signalman/` state folder.
  - `status`: shows where things stand without changing anything.
- References: the shared rules, the authority table, the report contract, and the app limits found so far.
- Templates: status banner, brief, progress, final report, project profile, and the state files (`active-task.json`, `completed-tasks.json`, `session-registry.json`).
- Ticket-system adapters: the five-action contract, ClickUp, and "none".
- Every child gets its own worktree, cut from the integration branch, so children never overwrite each other's files or switch the branch a plugin loads from (D-20).
- The release process: this changelog, the "Releasing" steps in `CLAUDE.md`, and a "Versions and updates" section in the README (D-21).
- Setup and the parent check that they run in the project's main folder, not a worktree. In a worktree they stop before asking or writing anything and tell you, step by step, how to start a session on the main folder.

[Unreleased]: https://github.com/elvisfernandesofficial/signalman/compare/signalman--v1.0.2...dev
[1.0.2]: https://github.com/elvisfernandesofficial/signalman/releases/tag/signalman--v1.0.2
[1.0.1]: https://github.com/elvisfernandesofficial/signalman/releases/tag/signalman--v1.0.1
[1.0.0]: https://github.com/elvisfernandesofficial/signalman/releases/tag/signalman--v1.0.0
[0.7.1]: https://github.com/elvisfernandesofficial/signalman/releases/tag/signalman--v0.7.1
[0.7.0]: https://github.com/elvisfernandesofficial/signalman/releases/tag/signalman--v0.7.0
[0.6.1]: https://github.com/elvisfernandesofficial/signalman/releases/tag/signalman--v0.6.1
[0.6.0]: https://github.com/elvisfernandesofficial/signalman/releases/tag/signalman--v0.6.0
[0.5.1]: https://github.com/elvisfernandesofficial/signalman/releases/tag/signalman--v0.5.1
[0.5.0]: https://github.com/elvisfernandesofficial/signalman/releases/tag/signalman--v0.5.0
[0.4.1]: https://github.com/elvisfernandesofficial/signalman/releases/tag/signalman--v0.4.1
[0.4.0]: https://github.com/elvisfernandesofficial/signalman/releases/tag/signalman--v0.4.0
[0.3.0]: https://github.com/elvisfernandesofficial/signalman/releases/tag/signalman--v0.3.0
[0.2.0]: https://github.com/elvisfernandesofficial/signalman/releases/tag/signalman--v0.2.0
[0.1.0]: https://github.com/elvisfernandesofficial/signalman/releases/tag/signalman--v0.1.0
