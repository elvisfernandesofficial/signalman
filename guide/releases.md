# Versions and releases

## Version numbers

Each Signalman version has a number like `0.1.0`:

- a higher **last** number (`0.1.0` → `0.1.1`) means fixes and small changes;
- a higher **middle** number (`0.1.1` → `0.2.0`) means new features or changed behaviour;
- the **first** number becomes `1` at the public launch. Until then versions stay below `1.0.0`.

To see which version you have:

```bash
claude plugin list
```

## What you get

You only get **released** versions. Work in progress is collected on a separate branch and reaches you only when a release is made, so an update never gives you something half-finished. Each release is tagged `signalman--v<version>` (for example `signalman--v0.1.0`) and published on GitHub with its notes.

## Updating

```bash
claude plugin marketplace update signalman
```

```bash
claude plugin update signalman@signalman
```

Then open a new session. The new version loads when a session starts; sessions already open keep the old one.

Your projects' profiles and state files are not touched by an update. If a new version adds a profile field, the [changelog](../CHANGELOG.md) says so; run `/signalman:setup` again to fill it, and it keeps every value you already set.

Update between tickets rather than while a child is working: the parent and its children should run the same version.

## What changed

Every version's changes are in [CHANGELOG.md](../CHANGELOG.md), newest first. Lines under **Unreleased** are done but not yet released: you do not have them yet.

## Trying unreleased work

Only if you develop Signalman itself. A marketplace added from a local folder loads the plugin straight from that folder, ignoring versions:

```bash
claude plugin marketplace add ./
```

Do this in a clone of the Signalman repository, not in your own project. To go back to released versions, remove that marketplace and add `elvisfernandesofficial/signalman` again (see [Install](install.md)).
