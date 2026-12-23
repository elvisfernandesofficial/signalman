# Privacy policy

For the Signalman plugin. Last updated: 2026-12-24.

**In short:** Signalman has no server. Its author receives nothing from you or your projects, and there is no tracking.

## What Signalman reads

- Your project: its files, its git history and, if you use GitHub, its pull requests and checks.
- Your tickets: their names, descriptions, statuses and comments, from ClickUp or from text files in your project.
- What you type in Signalman's sessions.

Signalman doesn't look for personal data and doesn't need any. Tickets, comments and git history can contain names, email addresses or other personal details, and Signalman may read those as part of its work.

## What it stores, and where

Signalman saves ticket details, decision notes, reports, check results and its own state in the `.claude/signalman/` folder of your project, on your computer. Child sessions keep their notes in the same folder of their own worktree. Setup tells git to ignore this folder. These files can include personal details if your tickets or your own words do.

They stay until you delete them. Signalman's cleanup removes installed packages and build output, not your notes and reports. To remove everything, delete the `.claude/signalman/` folder in your project and in any worktrees that are left.

## What leaves your computer

- **Claude (Anthropic).** Signalman runs inside Claude, so what your sessions read and write is processed by Anthropic under your own Claude account and its terms.
- **ClickUp**, only if you choose it as your ticket system. Signalman reads your tickets, changes their status, adds comments and, when you ask, creates tickets, through the ClickUp connector you connected yourself.
- **GitHub**, if your project uses it. Signalman fetches and pushes branches, and opens, reads and merges pull requests, with your own git and GitHub sign-in. It also asks GitHub for the list of Signalman's released versions, to tell you when a newer one is out. That request carries nothing about you or your project beyond what any connection to GitHub shows, such as your IP address.

If your project's own commands contact other services, for example to install packages or deploy, that is up to your project.

These companies handle data under their own privacy policies.

## What the author receives

Nothing. There is no Signalman service, account, analytics or tracking, so there is nothing for the author to keep, share or sell.

## Children

Signalman is a tool for building software and isn't intended for anyone under 18.

## Changes and questions

Changes to this policy are published on this page, and its history is public on GitHub. Questions: [open an issue](https://github.com/elvisfernandesofficial/signalman/issues). Issues are public, so please leave personal details out.
