# Freeing disk space

Every [child](glossary.md#child) works in its own copy of your project, and those copies can get big. Signalman cleans up after itself. For older projects there is one command.

![The cleanup command listing three folders with their sizes, and asking whether to delete them](images/cleanup.svg)

*Illustration: `/signalman:cleanup --apply` lists the folders, then asks.*

## What happens by itself

- **After the parent's checks,** it deletes the copy it ran them in.
- **When a ticket is closed,** it saves the child's report, notes and screenshots, then deletes the child's installed packages (`node_modules`) and build output (like `.next`). The parent tells you in one line what went and how much space came back.

Your work is safe: it is in git, and the deleted folders can be made again.

To change this, set `Cleanup after task` in your [profile](profile.md#cleanup): `yes`, `no`, or `worktrees too`.

## Clean up an older project

1. Open a session on your project's main folder.
2. See what could go. This changes nothing:

   ```
   /signalman:cleanup
   ```

3. Happy with the list? Delete it. Signalman asks you first:

   ```
   /signalman:cleanup --apply
   ```

| Add this | What it does |
|---|---|
| `--dry-run` | Only list. This is what happens without any option. |
| `--apply` | Delete, after your yes. |
| `--worktrees` | Also remove whole [worktrees](glossary.md#worktree) of finished tickets. Their [branches](glossary.md#branch) stay. |
| `--older-than 30` | Only folders not changed for 30 days. |

**"Needs a manual delete"** means a program still has that folder open. Close it, then run the command again.

## What it never deletes

- files saved in git, and branches;
- your profile, tickets, reports, notes and screenshots;
- your main folder's own `node_modules`;
- a worktree with unsaved changes, an open [pull request](glossary.md#pull-request), a running session, or private files such as `.env`.

## For the curious

When the app makes a worktree, it also copies your project's ignored `.claude` files into it. Signalman can't switch that off, so it makes sure nothing big is there to be copied. Before each delete it checks that the folder is on a fixed list, is not a link to somewhere else, and holds nothing git tracks.
