# Glossary

The words this guide uses, each in one plain sentence. Other pages link here the first time they use a word.

![A sidebar with a parent session and three child sessions, and a status line in the chat](images/sidebar.svg)

*Illustration: several of these words on one screen: the sessions in the sidebar (a parent and three children), a status line, and a ticket.*

## App

The Claude desktop app, where you talk to Claude; Signalman works in its **Code** tab.

## Branch

A separate line of changes in your project, so new work can be built without touching the version that already works.

## Checks

Automatic tests that must pass before work is accepted, such as `npm test`, which runs your project's tests.

## Child

A session that does one ticket and nothing else; Signalman starts one child per ticket.

## CI

Short for "continuous integration": a service, such as GitHub Actions, that runs your checks by itself every time new work is sent to GitHub.

## Commit

A saved snapshot of your project's files, with a short note of what changed.

## Connector

A link between the Claude app and another service, such as ClickUp, that you sign in to once in the app's settings.

## Decision note

A short file a planning session writes at the end of a discussion: what was decided, why, and how the work will go. You approve it, and the parent keeps only this.

## Dev and main

Two common branch names: `dev` is where finished tickets are collected (Signalman calls it the integration branch), and `main` is what your users get (the production branch).

## Gate

A point where the work stops until you say yes.

## Main folder

Your project's own folder on your computer, for example `C:\work\my-app`, as opposed to a worktree.

## Marketplace

A list of plugins you can install in Claude; Signalman has its own, called `signalman`.

## Merge

Bringing the changes from one branch into another, for example a finished ticket into `dev`.

## Owner

You: the person who types the commands and says yes or no.

## Parent

The session that manages your tickets like a project manager; it never builds anything itself.

## Planning session

A session the parent starts when you type `DISCUSS TASK`. You talk the ticket through there, and the parent isn't told about it. It changes nothing; when you type `CLOSE DISCUSSION`, it ends with a [decision note](#decision-note).

## Plugin

An add-on that teaches Claude new skills; Signalman is a plugin.

## Profile

A small settings file, `profile.md`, that tells Signalman how your project works.

## Promote

Moving finished work from `dev` to `main`, so it reaches your users.

## Pull request

A request to merge one branch into another, on a page (usually on GitHub) where the changes and their checks can be looked at first.

## Release

A finished, numbered version of something, such as Signalman 0.3.0, that people can install.

## Repository

Your project's folder together with its whole history of commits, kept by git (often called a "repo").

## Session

One conversation with Claude in the app, listed in the sidebar on the left.

## State folder

The folder `.claude/signalman/` in your main folder, where Signalman keeps its notes about your project, on your computer only.

## Status line

The two plain lines at the top of each Signalman message, `STATE …` and `Latest: …`, with a coloured dot that tells you the state of a ticket at a glance.

## Terminal

A window where you type commands, such as PowerShell on Windows or Terminal on a Mac.

## Ticket

One piece of work to do, such as "Fix login on Safari", kept in ClickUp or in a small text file.

## Worktree

An extra copy of your project in another folder, with its own branch, so a child can work without getting in anyone's way.
