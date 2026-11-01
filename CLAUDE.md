# Developing Signalman

This repository is a Claude Code plugin marketplace with one plugin, Signalman. Read `docs/handover.md` for the why and `docs/design-decisions.md` for what is settled.

## Layout

- `.claude-plugin/marketplace.json`: the marketplace (name `signalman`), pointing at `./plugins/signalman`.
- `plugins/signalman/`: the plugin itself. Only this folder is copied to users' machines.
  - `skills/<name>/SKILL.md`: `parent`, `child`, `setup`, `status`, run as `/signalman:<name>`.
  - `references/`: rules, authority table, report contract, app limits. Read by the skills through `${CLAUDE_PLUGIN_ROOT}`.
  - `templates/`: banner, brief, progress, final report, profile, state file shapes.
  - `adapters/`: the ticket-system contract and one file per system.
- `docs/`: design notes for people working on Signalman. Not shipped.

Keep this file at the repository root, not inside `plugins/signalman/`: a `CLAUDE.md` at a plugin root is not loaded and fails `--strict` validation.

## Rules for changes

- Nothing specific to one project goes into the plugin. Branch names, check commands, promotion steps, content rules and tone belong in a project's profile (`templates/profile.example.md` shows the shape).
- Ticket-system logic goes only in `adapters/`. The core uses the five actions in `adapters/contract.md`.
- Skill descriptions are YAML block scalars (`description: >-`). Keep the command words (BEGIN TASK and the rest) in the parent skill's description so it triggers on them.
- Reference other plugin files from a skill as `${CLAUDE_PLUGIN_ROOT}/…`. It is substituted in skill text, but not set for Bash commands.
- `version` lives in `plugin.json` only, never in the marketplace entry. Installed copies stay on their version until it changes, so bump it for every change testers should receive (`0.1.x` while private). A local-path install ignores it.
- A limit of the app goes into `references/app-limits.md`, marked *reported* or *seen* with the date.

## Checks

Run both before every commit:

```bash
claude plugin validate . --strict
```

```bash
claude plugin validate ./plugins/signalman --strict
```

## Trying it locally

```bash
claude plugin marketplace add ./
```

```bash
claude plugin install signalman@signalman --scope user
```

A marketplace added from a local path loads the plugin in place: edits apply at the next session or after `/reload-plugins`. Test in a different, throwaway repository, never in this one.
