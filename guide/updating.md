# Updating Signalman

Signalman gets new versions from time to time. Updating takes two commands and a fresh [session](glossary.md#session). Your project's settings and notes stay as they are.

## Which version do I have?

In a [terminal](glossary.md#terminal):

```bash
claude plugin details signalman
```

The first line says the name and the version, for example `signalman 0.4.1`.

Signalman also tells you when a newer version is out, when you run setup or type `TASK STATUS`:

![The parent answering TASK STATUS and saying a newer Signalman is out, with the two update commands](images/update-notice.svg)

*Illustration: the parent saying a newer version is out.*

## Update

Paste these into a terminal, one at a time. Each one ends with a success line.

```bash
claude plugin marketplace update signalman
```

```bash
claude plugin update signalman@signalman
```

![A terminal showing version 0.4.1, then both update commands with their success lines, ending at 0.5.0](images/update.svg)

*Illustration: the terminal after a successful update.*

Then open a new session in the app, or type `/reload-plugins` in the session you are in. Sessions that don't do either keep the old version.

## When to update

**Between tickets, not halfway through one.** A [child](glossary.md#child) that is already working keeps the old instructions until it reloads, while a new [parent](glossary.md#parent) would use the new ones. The two could then disagree.

A good moment: `TASK STATUS` shows no child working (just the two plain `STATE  DISCUSSION …` lines, or every ticket green).

## What happens to my project

Nothing. Your project's files in `.claude/signalman/` (the [profile](glossary.md#profile), your tickets, the reports) are kept. A new version always reads the files an older one wrote.

If a new version adds a profile setting, [CHANGELOG.md](../CHANGELOG.md) says so. Run `/signalman:setup` again to fill it in: it keeps everything you already set.

## Next

What the version numbers mean, and where to read what changed: [Versions and releases](releases.md).

## For the curious

- **What the two commands do.** The first fetches the latest list of Signalman versions from its [marketplace](glossary.md#marketplace). The second installs the newest one from that list.
- **Why a new session.** A session reads the [plugin](glossary.md#plugin) when it starts. `/reload-plugins` makes it read it again without starting over.
- **A marketplace added from a local folder.** Only for people developing Signalman itself. Such a marketplace reads that folder directly, so the update commands don't change anything: edits in the folder apply at the next session or after `/reload-plugins`. See [Versions and releases](releases.md#for-the-curious).
