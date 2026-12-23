# Versions and releases

Signalman gets better over time. Each finished version is a [release](glossary.md#release) with a number, like `0.3.0`.

![A simplified GitHub release page for Signalman 0.3.0, with its notes and downloads](images/release.svg)

*Illustration: a Signalman release page on GitHub.*

## What the numbers mean

- The **last** number goes up (`0.3.0` → `0.3.1`): fixes and small changes.
- The **middle** number goes up (`0.3.1` → `0.4.0`): new features, or something works differently.
- The **first** number goes up (`1.4.0` → `2.0.0`): a big change to how you use Signalman. `1.0.0` is the first public version.

To see which version you have, in a [terminal](glossary.md#terminal):

```bash
claude plugin list
```

## Getting the newest version

Two commands and a new session: see [Updating](updating.md). Do it between tickets, not while a child is working.

You only ever get finished releases. Work in progress never reaches you, so an update never gives you something half-done.

## What changed

Every version's changes are in [CHANGELOG.md](../CHANGELOG.md), newest first. Lines under **Unreleased** are done but not released yet: you don't have them yet.

Your profile and notes are not touched by an update. If a new version adds a profile setting, the changelog says so: run `/signalman:setup` again to fill it in. It keeps everything you already set.

## For the curious

- **Tags.** Each release is tagged `signalman--v<version>` (for example `signalman--v0.3.0`) and published on GitHub with its notes.
- **Where unreleased work waits.** Finished tickets are collected on a separate [branch](glossary.md#branch), `dev`, and reach you only when a release moves them to `main`.
- **Trying unreleased work.** Only if you develop Signalman itself. A [marketplace](glossary.md#marketplace) added from a local folder loads the plugin straight from that folder, ignoring versions:

  ```bash
  claude plugin marketplace add ./
  ```

  Do this in a clone of the Signalman repository, not in your own project. To go back to released versions, remove that marketplace and add `elvisfernandesofficial/signalman` again (see [Install](install.md)).
