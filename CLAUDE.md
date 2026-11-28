# Developing Signalman

This repository is a Claude Code plugin marketplace with one plugin, Signalman. Read `docs/handover.md` for the why and `docs/design-decisions.md` for what is settled.

## Layout

- `.claude-plugin/marketplace.json`: the marketplace (name `signalman`), pointing at `./plugins/signalman`.
- `plugins/signalman/`: the plugin itself. Only this folder is copied to users' machines.
  - `skills/<name>/SKILL.md`: `parent`, `child`, `planner`, `setup`, `status`, `cleanup`, run as `/signalman:<name>`.
  - `references/`: rules, authority table, report contract, app limits. Read by the skills through `${CLAUDE_PLUGIN_ROOT}`.
  - `templates/`: status line, brief, progress, final report, profile, state file shapes.
  - `adapters/`: the ticket-system contract and one file per system.
- `docs/`: design notes for people working on Signalman. Not shipped.

Keep this file at the repository root, not inside `plugins/signalman/`: a `CLAUDE.md` at a plugin root is not loaded and fails `--strict` validation.

## Rules for changes

- Nothing specific to one project goes into the plugin. Branch names, check commands, promotion steps, content rules and tone belong in a project's profile (`templates/profile.example.md` shows the shape).
- Ticket-system logic goes only in `adapters/`. The core uses the five actions in `adapters/contract.md`.
- Skill descriptions are YAML block scalars (`description: >-`). Keep the command words (BEGIN TASK and the rest) in the parent skill's description so it triggers on them.
- Reference other plugin files from a skill as `${CLAUDE_PLUGIN_ROOT}/…`. It is substituted in skill text, but not set for Bash commands.
- `version` lives in `plugin.json` only, never in the marketplace entry. Installed copies stay on their version until it changes, so bump it for every change testers should receive (`0.1.x` while private). A local-path install ignores it. Bump it only in a release (see "Releasing"); a ticket branch never changes it.
- Every ticket adds a line under `## [Unreleased]` in `CHANGELOG.md`, in the same pull request.
- A limit of the app goes into `references/app-limits.md`, marked *reported* or *seen* with the date.
- Every text file is LF, in the repository and in every checkout: `.gitattributes` pins it, so Windows git stops warning that LF will be replaced by CRLF and diffs never show whole files changed by line endings alone.

## Checks

Run both before every commit:

```bash
claude plugin validate . --strict
```

```bash
claude plugin validate ./plugins/signalman --strict
```

CI (`.github/workflows/validate.yml`) runs the same two commands on every pull request into `dev` and `main`, as the `validate` check.

## Trying it locally

```bash
claude plugin marketplace add ./
```

```bash
claude plugin install signalman@signalman --scope user
```

A marketplace added from a local path loads the plugin in place: edits apply at the next session or after `/reload-plugins`. Test in a different, throwaway repository, never in this one.

## Releasing

Ticket branches merge into `dev`. A release is a pull request from `dev` into `main`, and `main` is what users install. Versions follow semantic versioning, below `1.0.0` while the repository is private, `1.0.0` at public launch (D-21). Only a release changes `version`; children never do.

A release never breaks the files a project already has in `.claude/signalman/` (profile, state files, tickets, reports). If a release changes their shape, the skills still read the old shape, and the version's `CHANGELOG.md` section says so.

Below, `X.Y.Z` is the new version. Work in a worktree of your own, never in `C:\work\signalman` (the plugin loads from there, D-20).

The first release, 0.1.0, starts at step 6: `plugin.json` already says `0.1.0` and `CHANGELOG.md` already has its dated section.

1. Cut the release branch from `dev`:

   ```bash
   git fetch origin
   ```

   ```bash
   git switch -c release/X.Y.Z origin/dev
   ```

2. Set `"version": "X.Y.Z"` in `plugins/signalman/.claude-plugin/plugin.json`. Nowhere else.
3. In `CHANGELOG.md`, rename `## [Unreleased]` to `## [X.Y.Z] - YYYY-MM-DD` (today's date), add a new empty `## [Unreleased]` above it, and update the two link lines at the bottom: `[Unreleased]` compares `signalman--vX.Y.Z...dev`, and a new `[X.Y.Z]` line points at `releases/tag/signalman--vX.Y.Z`.
4. Run both checks (see "Checks"), then commit the two files by name and push:

   ```bash
   git add plugins/signalman/.claude-plugin/plugin.json CHANGELOG.md
   ```

   ```bash
   git commit -m "Release X.Y.Z"
   ```

   ```bash
   git push -u origin release/X.Y.Z
   ```

5. Pull request into `dev`, and merge it once its checks pass:

   ```bash
   gh pr create --base dev --head release/X.Y.Z --title "Release X.Y.Z" --body "Version bump and changelog for X.Y.Z."
   ```

   ```bash
   gh pr merge release/X.Y.Z --merge
   ```

6. Pull request from `dev` into `main`, and merge it:

   ```bash
   gh pr create --base main --head dev --title "Release X.Y.Z" --body "Promotes dev to main for X.Y.Z. See CHANGELOG.md."
   ```

   ```bash
   gh pr merge dev --merge
   ```

7. Tag the merge on `main`. `claude plugin tag` tags `HEAD`, checks that `plugin.json` and the marketplace entry agree, and stops on a dirty working tree (its help says `-f` skips that check; don't use it), so check out `main` detached in a clean worktree first. Dry run, then tag and push:

   ```bash
   git fetch origin
   ```

   ```bash
   git switch --detach origin/main
   ```

   ```bash
   claude plugin tag ./plugins/signalman --dry-run
   ```

   ```bash
   claude plugin tag ./plugins/signalman -m "signalman %s" --push
   ```

   The dry run must print `Tag:     signalman--vX.Y.Z`.

8. Publish a GitHub release with the version's CHANGELOG section as its notes:

   ```bash
   awk '/^## \[X\.Y\.Z\]/{f=1;next} /^## \[/||/^\[[^]]*\]: /{f=0} f' CHANGELOG.md | gh release create signalman--vX.Y.Z --verify-tag --title "Signalman X.Y.Z" --notes-file -
   ```

9. Production check, on a machine whose `signalman` marketplace was added from GitHub (`claude plugin marketplace add elvisfernandesofficial/signalman`). A marketplace added from a local folder reads that folder, not `main`, so it proves nothing here.

   ```bash
   claude plugin marketplace update signalman
   ```

   ```bash
   claude plugin update signalman@signalman
   ```

   ```bash
   claude plugin details signalman
   ```

   Both updates must succeed, and the details must list all six skills: `parent`, `child`, `planner`, `setup`, `status`, `cleanup`. Then open a new session to load the new version.
