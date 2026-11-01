# Signalman profile: <project name>

Written by `/signalman:setup`. Everything specific to this project lives here, not in the plugin. Edit freely; the parent reads it at the start of every conversation.

## Ticket system

- System: <clickup | none>
- Adapter settings: <for ClickUp: workspace, list id and name; for none: "local files only">
- Status words: in progress = "<word>", in review = "<word or none>", done = "<word>"

## Branches

- Integration branch: <e.g. dev, or main when there is only one>
- Production branch: <e.g. stable, main, or none>
- Ticket branch pattern: <e.g. feat/{id}_{Short-name}; ticket/{id}-{short-name} when the project has no rule>
- Pull requests: <yes, through gh | no, local merges>

## Checks before a merge

- Checks source: <local | github | local + github | none>
- `<command>`: <what it covers>

## Promotion

- How: <e.g. a pull request from dev to stable>
- Production build confirmed by: <e.g. the host's build log, a deploy status check>
- One real check after promotion: <e.g. open the changed page and confirm X>

## Project rules the children must keep

- Rule files: <CLAUDE.md, .claude/rules/…>
- Also: <anything agents tend to miss>

## Standing permissions (children may, without asking)

With pull requests (`yes, through gh`):

- Push to their own ticket branch
- Open a pull request into the integration branch

With local merges (`no, local merges`), instead:

- Commit to their own ticket branch

Keep the form that fits, then add any more:

- <more>

## Authority

- Allow: <rows from authority.md the parent may decide here, or none>
- Always ask: <extra rows, or none>

## Tone

- <plain everyday words (default) | neutral | …>

## Lessons

- <dated corrections learned in this project>
