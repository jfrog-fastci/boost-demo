# Boost demo

Watch Boost cut the tokens a coding agent burns on noisy command output — in about 5 minutes.

> **Note:** if `github.com/jfrog/boost-demo` isn't live yet, use `github.com/yahav-ohana/boost-demo` (see [ADMIN.md](ADMIN.md)).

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
git clone https://github.com/jfrog/boost-demo.git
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

---

**Run it again?** `git checkout -- src/pricing.js` resets the bug.

**Want the numbers, a no-agent comparison, or CI setup?** See [DETAILS.md](DETAILS.md).
