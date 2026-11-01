# Install, update and uninstall

## What you need

- **The Claude desktop app**, with its **Code** tab. Signalman uses the app's own tools to start sessions, draw banners and set sidebar titles, so it does not work in a plain terminal yet (see [Limits](limits.md)).
- **The `claude` command** in a terminal, to add and update the plugin. It comes with Claude Code.
- **A git repository with at least one commit** for each project you want to run with Signalman.
- **The GitHub CLI (`gh`)**, signed in, if your project uses pull requests. Children open pull requests with it, and the parent checks them with it.
- **For ClickUp:** the ClickUp connector, connected in the app. Signalman never asks for a ClickUp token; the connector holds its own sign-in. Without a ticket system you need nothing extra (see [Ticket systems](tickets.md)).
- **While the Signalman repository is private:** git access to it on your machine. Either run `gh auth login` and then `gh auth setup-git`, or use an SSH key that GitHub knows.

## Install

In a terminal, add the Signalman marketplace (the list of Signalman versions), then install the plugin from it:

```bash
claude plugin marketplace add elvisfernandesofficial/signalman
```

```bash
claude plugin install signalman@signalman --scope user
```

`--scope user` installs it for you in every project. Signalman itself does nothing in a project until you run its setup there.

Then **open a new session** in the app. Plugins load when a session starts, so a session that was already open does not see Signalman.

### Check that it worked

```bash
claude plugin details signalman
```

It should list four skills: `parent`, `child`, `setup` and `status`. In a new session, typing `/signalman:` should offer the same four.

### On Windows: "Filename too long"

If adding the marketplace fails with `Filename too long`, git hit Windows' old limit on path length (your Claude config folder can be deep). Turn on long paths for git, then add the marketplace again:

```bash
git config --global core.longpaths true
```

```bash
claude plugin marketplace add elvisfernandesofficial/signalman
```

## Update

```bash
claude plugin marketplace update signalman
```

```bash
claude plugin update signalman@signalman
```

The first command fetches the list of released versions, the second updates your installed copy. Then open a new session: the new version loads when a session starts. Sessions already running keep the old version until you start a new one.

You only ever get released versions. Work in progress never reaches your install. See [Versions and releases](releases.md) for what the numbers mean and where to read what changed.

## Uninstall

```bash
claude plugin uninstall signalman@signalman
```

```bash
claude plugin marketplace remove signalman
```

The first removes the plugin, the second forgets the marketplace. Your projects keep their `.claude/signalman/` folders (profile, briefs, reports). They are not part of your repository (see [Set up a project](setup.md)), so you can delete them by hand when you no longer want them, or keep them in case you install again.

## Next

[Set up a project](setup.md).
