# Design decisions

Numbered, newest at the bottom. Each says what was decided, by whom, and why. Sections 2 and 4 of `handover.md` hold the decisions made before this repository existed; they are summarised as D-01 to D-08.

## Before the repository (owner, 2026-11-01)

- **D-01 · Free for everyone.** Licence MIT recommended, Apache 2.0 the alternative; decided at launch. No `LICENSE` file until then.
- **D-02 · Private GitHub repository first, public on launch.**
- **D-03 · Desktop app first** (Claude desktop app, Code tab). Terminal support later.
- **D-04 · A plugin of skills is the core.** An optional Mod (automatic sidebar state, hooks that enforce the hard rules) comes later. Not an MCP server (it cannot add the app's session tools) and not an agent (children are separate sessions).
- **D-05 · Ticket systems through adapters,** never in the core.
- **D-06 · State per project,** in the project's own folder, git-excluded. Nothing global.
- **D-07 · Name: Signalman.** "Claude" never first in the name. Launch checks still open: the `/plugin` list, a domain, a trademark search.
- **D-08 · Generic core, project profile.** Everything specific to one project goes in its profile.

## Scaffolding (2026-11-01)

- **D-09 · The repository is its own marketplace, the plugin in a subfolder.** `.claude-plugin/marketplace.json` at the root points at `./plugins/signalman`. Only the plugin folder is copied to users, and the repository keeps its own `CLAUDE.md` and `docs/` (a `CLAUDE.md` at a plugin root is not loaded and fails strict validation). Install id: `signalman@signalman`. Proposed after reading baton and orchestrate and the current plugin docs; accepted by the owner.
- **D-10 · State folder `.claude/signalman/`,** not `.claude/orchestration/` as in fernandes.studio, so it cannot clash with other tools. Excluded in `<git-common-dir>/info/exclude`, not the shared `.gitignore`.
- **D-11 · Four skills:** `parent`, `child`, `setup`, `status`. Shorter than the handover's `parent-session` and `child-session`. `status` is separate so `TASK STATUS` can never change anything.
- **D-12 · Approvals travel quoted.** The parent forwards the owner's approvals as `signalman · APPROVE TASK · Owner said: «…»`. From orchestrate's lesson: a worker rightly refused an approval that came from another session and not from the human.
- **D-13 · A report contract with required sections** (`references/report-contract.md`), from orchestrate. The parent sends back any report with a missing section. This turns "real test evidence" into something the parent can check.
- **D-14 · An authority table with ids** (`references/authority.md`), from baton. The profile can allow or add rows; `credentials`, `settings` and `destructive` are never delegated.
- **D-15 · Child names `sm-<ticket id>`,** lowercased, at most 24 characters, because the app's session `name` allows only `a-z`, `0-9` and `-` (reported by baton, not re-measured).
- **D-16 · The child's wrap-up recap starts with `STATE <state> · <id>`,** because the parent's note quotes only the first 400 characters.
- **D-17 · `version` in `plugin.json` from the start (`0.1.0`), bumped for every change testers should get.** Leaving it out would let installs follow commits, but `claude plugin validate --strict` fails without it, and a strict check is worth more. Never also set in the marketplace entry.
- **D-18 · No code and no hooks in version 1.** Hooks come with the Mod.
- **D-19 · The parent starts either way: `/signalman:parent`, or a command word such as `DISCUSS TASK`.** The owner left the choice to Claude (2026-11-01). Chosen over "slash command only" (`disable-model-invocation: true`) for three reasons. The extra context cost is small: every plugin skill's name and description is listed in each session anyway, so only the longer description is added. The parent is often woken by a child's note after its chat has compacted, and it must be able to reload its own instructions then. And typing a command word should just work, without remembering a setup step. Revisit if the command words ever trigger the skill in sessions where Signalman isn't set up: the skill already stops there and points to `/signalman:setup`.

## Running children (2026-11-01)

- **D-20 · Every child gets its own worktree.** Replaces the `use_worktree: false` choice in `handover.md` (section on the session tools). The parent starts each child with `use_worktree: true` and `source_branch` set to the integration branch; the child cuts its ticket branch inside that worktree. With a shared folder, two children switching branches would overwrite each other's files, and a child switching the branch of the folder a plugin loads from (as `C:\work\signalman` does for Signalman itself) breaks the plugin. The brief lives in the parent's state folder and is passed by absolute path. The child's `progress.md` and `final-report.md` stay in its own worktree at `.claude/signalman/tasks/<id>/`, never committed: the app refuses writes from a worktree session into another checkout (seen 2026-11-01, `references/app-limits.md`). The child gives their absolute paths in its final message; the parent reads them there and copies the report into its own state folder when it closes the ticket. Ticket 14za3vjvyv5, approach confirmed by the owner.

## Releasing (2026-11-01)

- **D-21 · Ticket branches merge into `dev`; a release is a pull request from `dev` into `main`; `main` is what users install.** Decided by the owner. `main` is the repository's default branch, so `claude plugin marketplace add elvisfernandesofficial/signalman` installs it, and `dev` can hold unreleased work without reaching anyone. Versions are semantic and live in `plugin.json` only (as D-17): below `1.0.0` while private, `1.0.0` at public launch. Only a release bumps `version`, on a `release/<version>` branch from `dev`; children never do, so two tickets can't race on it. Each release is tagged on `main` with `claude plugin tag` (`signalman--v<version>`, which also checks that `plugin.json` and the marketplace entry agree) and gets a GitHub release whose notes are its `CHANGELOG.md` section. `CHANGELOG.md` follows Keep a Changelog, and every ticket adds a line under Unreleased. The production check runs from a GitHub-sourced install, because a marketplace added from a local folder reads the folder and proves nothing about `main`. The steps are in `CLAUDE.md`, "Releasing". Ticket 14za3vjvyv6.

## State (2026-11-01)

- **D-22 · STATE lives in the project's main folder, found from `--git-common-dir`.** The skills said `.claude/signalman/` "at the repository root", which in a worktree is the worktree, and a worktree's untracked state is lost when it is archived. STATE is now `.claude/signalman/` in the parent directory of `git rev-parse --path-format=absolute --git-common-dir`, the same folder from the main folder or any worktree; never `--show-toplevel`. The definition is written once, in `references/rules.md` ("Where the state folder lives"), and every skill points to it. Setup and the parent already stop in a worktree (ticket 14za3vjvyvq), so this names the location rather than adding a check; status only reads and may run anywhere. The exclude line stays in `<git-common-dir>/info/exclude` (D-10), shared by every checkout. Children keep reading STATE by the absolute paths in their brief (D-20). Ticket 14za3vjvyvr, approach confirmed by the owner.

## Checks (2026-11-01)

- **D-23 · Checks come from a written contract, not a local CI server.** Before a merge the parent must know the checks passed on the exact commit it merges, without polling and without a child's word. `references/checks.md` names three sources the profile picks from: `local` (the parent runs the profile's check commands on `git archive <sha>` in `STATE/tasks/<id>/run/`), `github` (`gh pr checks <n> --watch --fail-fast` as a background command, whose exit wakes the parent, then `gh pr view` to confirm the head and that checks ran at all), and `none` (the review says nothing was checked automatically); `local + github` uses both. Each writes `STATE/tasks/<id>/checks.json`, and a merge needs a passed record for the current head from every named source. Not a watcher, hook or small CI server on the owner's machine: D-18 rules out code in version 1, and a process that runs every project's checks would add weight on users' machines (installs, background processes, another thing to trust) that git, `gh` and the commands the project already has cover. "No checks reported" is never a pass. Other CI (GitLab, a build server) uses `local` until it gets a section of its own. Ticket 14za3vjvywk.

## Cost (2026-11-01)

- **D-24 · Lean parent: discussions move to planning sessions, the parent keeps only decision notes.** The owner used 30% of a weekly Pro limit in about a day. The main cost was the parent chat's length (about 547,000 tokens, re-read with every message), not the work. So `DISCUSS TASK <id>` (and "Let's discuss …") starts a planning session (`/signalman:planner`, own worktree like a child, `sm-plan-<id>`, title `💬 DISCUSSING · <id>_<name>`) that changes nothing and ends with `STATE/tasks/<id>/decision.md` (template `templates/decision.md`): decision, why with rejected options, method of working, standing decisions, open questions. The owner approves it in the planning session with an "Approve" / "Change something" question; a note without the approval line is a draft. The parent reads only the note, keeps a 2–3 line summary, and builds the brief from it. Standing decisions go into a profile section "How we work", which every brief carries (`{{howWeWork}}`). With it, the parent's "Lean by default" rules: short messages; facts (commit ids, `git diff --stat`, check results) instead of full diffs or logs; code review by a subagent on a cheaper model that returns a short verdict; smaller models for simple children; and after each release an offer to hand over to a fresh parent through `STATE/handover.md`. A small question that decides nothing for the ticket may still be answered in the parent. New banner DISCUSSING (purple `pro`, `ti-bulb`, 💬). Turned down: the parent doing everything itself (today's way, too costly) and turning worktrees off (no saving, brings back the clashes D-20 fixed). Ticket lean-parent, approved by the owner.

## Borrowed, and from where

- From **baton** (andrey342/baton, MIT): marketplace-in-repo packaging, the app limits it measured, one ToolSearch for deferred tools, Write/Edit for state files on Windows, batching independent calls, the authority table.
- From **orchestrate** (tstanmay13/orchestrate, MIT): the report contract, "reports are claims", approvals relayed from another session, naming the hold, write findings before acting.
- Ideas only; no text or code copied.
