# Is there a newer Signalman?

Setup and `TASK STATUS` say once per conversation when a newer Signalman is out. No code: two read-only commands, run in one message.

1. **The installed version:** `claude plugin details signalman`. Its first line reads `Signalman (signalman) <version>`.
2. **The latest version:** `git ls-remote --tags --sort=-v:refname https://github.com/elvisfernandesofficial/signalman`. Release tags are `signalman--v<version>`; take the highest, ignoring lines ending in `^{}`. If that fails, `gh release list -R elvisfernandesofficial/signalman --limit 1`.

If the latest is higher than the installed version (compare the numbers part by part), say, once, in these words:

> A newer Signalman is out (you have <installed>, the latest is <latest>). To update, paste these two lines into a terminal, one at a time, then start a new session:
>
> ```bash
> claude plugin marketplace update signalman
> ```
>
> ```bash
> claude plugin update signalman@signalman
> ```

Say nothing when the versions match, when the installed one is higher (a copy loaded from a local folder can be ahead), or when either command fails: a missing notice is better than a wrong one. Never update by yourself; the owner runs the commands.
