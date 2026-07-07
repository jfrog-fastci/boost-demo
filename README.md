# Boost demo

Watch Boost cut the tokens a coding agent burns on noisy command output — in about 5 minutes.

## 1. Install Boost

**macOS / Linux:**

```bash
curl -fsSL https://raw.githubusercontent.com/jfrog/boost/main/install.sh | bash
```

**Windows:**

```powershell
irm https://raw.githubusercontent.com/jfrog/boost/main/install.ps1 | iex
```

Or grab it from **[boost.jfrog.com](https://boost.jfrog.com)**.

## 2. Clone this repo

```bash
git clone https://github.com/jfrog-fastci/boost-demo.git
cd boost-demo
npm install
```

## 3. Connect Boost to your coding agent

```bash
boost init
```

This auto-detects Cursor, Claude Code, Codex, and others. Restart your agent afterward.

## 4. Ask your agent to run the task

Open this folder in your agent and paste:

> Run `npm test` and fix any failing tests.

Don't peek at `src/pricing.js` first — let the agent find the bug.

## 5. See what Boost saved

```bash
boost report -w
```

This opens a dashboard showing the tokens Boost saved, with a before/after of everything the agent ran.

## 6. Reset for the next demo

Boost's history (used by `boost report`) is a single local SQLite database,
separate from this repo. Wipe it so the next run starts from zero:

```bash
boost uninstall -y            # removes agent hooks, .boost/ config, and the boost binary
```

`boost uninstall` intentionally leaves the history database alone (it's global,
shared across every repo you've used Boost in). Delete it too for a truly clean slate:

```bash
# macOS
rm -f ~/"Library/Application Support/boost/history.db"*

# Linux
rm -f ~/.local/share/boost/history.db*   # or $XDG_DATA_HOME/boost/history.db*

# Windows (PowerShell)
Remove-Item "$env:LOCALAPPDATA\boost\history.db*"
```

Reinstall with the command from [step 1](#1-install-boost) and you're back to a fresh Boost, with an empty `boost report`.

---

**Run it again without a full reset?** `git checkout -- src/pricing.js` puts the bug back.

**Want the numbers, a no-agent comparison, or CI setup?** See [DETAILS.md](DETAILS.md).
