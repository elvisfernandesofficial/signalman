# Install, update and uninstall

## What you need

- **The Claude desktop app**, with its **Code** tab. Signalman doesn't work in a plain [terminal](glossary.md#terminal) yet.
- **The `claude` command** in a terminal. It comes with Claude Code.
- **A project that is a git [repository](glossary.md#repository)** with at least one [commit](glossary.md#commit).
- **The GitHub CLI (`gh`), signed in**, if your project uses [pull requests](glossary.md#pull-request) on GitHub.
- **For ClickUp:** the ClickUp [connector](glossary.md#connector), connected in the app. Signalman never asks for your ClickUp password or token. Without a ticket system you need nothing extra.
- **While Signalman's repository is private:** access to it from your computer. Ask Claude to *"sign the GitHub CLI in and set it up for git"*, or run `gh auth login` and then `gh auth setup-git` yourself.

## Install

Open a terminal (on Windows: Start menu, type **Terminal**; on a Mac: Cmd+Space, type **Terminal**). Paste these two commands, one at a time:

```bash
claude plugin marketplace add elvisfernandesofficial/signalman
```

```bash
claude plugin install signalman@signalman --scope user
```

Each one ends with a "Successfully" line.

![A terminal after adding the marketplace and installing the plugin, each with a success line](images/install.svg)

*Illustration: the terminal after a successful install.*

Then **open a new session** in the app. Sessions that were already open don't see Signalman.

Installing does nothing to your projects by itself. Signalman only starts working in a project after you run its [setup](setup.md) there.

### Check that it worked

In a new session, type `/signalman:`. The app should offer four choices: `parent`, `child`, `setup` and `status`.

### "Filename too long" on Windows

Run this once, then the first install command again:

```bash
git config --global core.longpaths true
```

## Update

```bash
claude plugin marketplace update signalman
```

```bash
claude plugin update signalman@signalman
```

Then open a new session. You only ever get finished, released versions. See [Versions and releases](releases.md).

## Uninstall

```bash
claude plugin uninstall signalman@signalman
```

```bash
claude plugin marketplace remove signalman
```

Your projects keep their Signalman notes (the `.claude/signalman/` folder). Delete that folder by hand if you don't want them any more.

## Next

[Set up a project](setup.md).

## For the curious

- **What the two install commands do.** The first adds Signalman's [marketplace](glossary.md#marketplace) (the list of Signalman versions). The second installs the [plugin](glossary.md#plugin) from it. `--scope user` installs it for you in every project.
- **Why the desktop app.** Signalman uses the app's own tools to start sessions, draw banners and set sidebar titles (see [Limits](limits.md)).
- **Checking from a terminal.** `claude plugin details signalman` should list the six skills `parent`, `child`, `planner`, `setup`, `status` and `cleanup`.
- **Why "Filename too long".** Git on Windows has an old limit on path length, and your Claude config folder can be deep. `core.longpaths` lifts it.
- **Private repository access.** Either `gh auth login` followed by `gh auth setup-git`, or an SSH key that GitHub knows.
- **Updating.** The first update command fetches the list of released versions, the second updates your installed copy. Sessions already running keep the old version until you start a new one.
- **Uninstalling.** The first command removes the plugin, the second forgets the marketplace. The `.claude/signalman/` folders are not part of your repository (see [Set up a project](setup.md#for-the-curious)), so you can delete them or keep them in case you install again.
