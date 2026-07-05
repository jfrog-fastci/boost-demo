# Boost demo

> **Org publish:** if `github.com/jfrog/boost-demo` is not live yet, see [ADMIN.md](ADMIN.md). Staging copy: `github.com/yahav-ohana/boost-demo`.

A 5-minute demo for solution engineers, customer success, and TSMs. Install Boost, run a noisy Vitest suite in your coding agent, and watch Boost strip the noise before it hits the model — then prove it with `boost report -w`.

## What you'll see

This repo ships a small Node.js app with **224 tests**. Five fail on purpose (a tax-rounding bug in `src/pricing.js`); the other 219 pass and flood the terminal with `✓` lines.

Measured with the real `boost` binary on this exact repo:

| Test run | Raw output | With Boost | Reduction |
|---|---:|---:|---:|
| First run (5 failures) | 25.3 KB | 4.3 KB | **83%** |
| After the fix (all green) | 21.8 KB | 0.3 KB | **99%** |
| **Whole debug session** | **47.1 KB** | **4.6 KB** | **90% (~10,600 tokens saved)** |

Boost keeps every failure, stack trace, and the `Test Files` / `Tests` / `Duration` summary — nothing an agent needs to fix the bug is dropped. On the failing run it even leaves a `boost retrieve <id>` marker, so the agent (or you) can pull back the full raw output on demand — compression is lossy to the model's context, never to the data.

## Prerequisites

- **Node.js 18+** and npm
- A coding agent: [Cursor](https://cursor.com), [Claude Code](https://docs.anthropic.com/en/docs/claude-code), Codex, Gemini CLI, Copilot, or OpenCode
- macOS or Linux (Windows: use the PowerShell installer in step 1)

---

## Step 1 — Install Boost

Go to **[https://boost.jfrog.com](https://boost.jfrog.com)** and copy the install command, or run:

```bash
curl -fsSL https://raw.githubusercontent.com/jfrog/boost/main/install.sh | bash
```

Reload your shell if the installer patched your rc file:

```bash
source ~/.zshrc   # or ~/.bashrc
```

Verify:

```bash
boost version
```

<details>
<summary>Windows</summary>

```powershell
irm https://raw.githubusercontent.com/jfrog/boost/main/install.ps1 | iex
```

</details>

---

## Step 2 — Clone this repo

```bash
git clone https://github.com/jfrog/boost-demo.git
cd boost-demo
npm install
```

> **Private repo:** if your org restricts forking, clone directly (as above) or ask your JFrog admin for access.

---

## Step 3 — Wire Boost into your coding agent

From the repo root:

```bash
boost init
```

`boost init` auto-detects installed agents and installs global hooks. Or pick one explicitly:

```bash
boost init --cursor
# boost init --claude
# boost init --codex
# boost init --gemini
# boost init --copilot
# boost init --opencode
```

**Restart your agent / IDE** so the hook takes effect. After that, every shell command the agent runs (including `npm test`) is automatically piped through Boost — you don't type `boost` yourself.

---

## Step 4 — Run the demo task

Open this folder in your agent and paste:

> Run `npm test` and fix any failing tests. Keep re-running the tests until they all pass.

The agent will iterate on `src/pricing.js`. Each test run produces a wall of output; Boost keeps the failures and drops the passing noise before the model reads it.

**The bug:** `calculateTotal` uses `Math.floor` for tax cents; it should use `Math.round`. (Don't spoil this for the customer — let the agent find it.)

---

## Step 5 — See what Boost saved

After the agent finishes (or after a few test runs), open the interactive report:

```bash
boost report -w
```

Your browser opens a local dashboard with:

- Total **tokens saved** and estimated **$ saved**
- A scrollable list of every compressed command
- Collapsible **before / after** diffs per `npm test` run

Text summary:

```bash
boost report
boost report --days 1   # last 24 hours only
```

---

## Reset for the next demo

```bash
git checkout -- src/pricing.js
```

---

## No agent handy? Compare manually

```bash
npm test                 # raw — ~25 KB
npm test 2>&1 | boost    # filtered — ~4 KB (83% smaller)
```

Boost keeps the 5 failing tests, their stack traces, and the `Test Files` / `Tests` / `Duration` summary; it strips the ~219 passing `✓` lines. Fix the bug and run it again — an all-green suite compresses by **99%**, down to 3 summary lines.

---

## Optional — CI

To compress GitHub Actions logs too:

```bash
boost init --github-actions
```

See [Boost docs](https://boost.jfrog.com/docs/en/quickstart/) for details.

---

## Repo layout

```
boost-demo/
├── README.md           ← you are here
├── package.json        # npm test → vitest run --reporter=verbose
├── src/
│   ├── pricing.js      # intentional bug (Math.floor → Math.round)
│   └── inventory.js    # passing module, adds realistic noise
└── tests/
    ├── pricing.test.js
    ├── inventory.test.js
    └── catalog.test.js
```

## Questions?

- Website: [boost.jfrog.com](https://boost.jfrog.com)
- Docs: [boost.jfrog.com/docs/en/quickstart](https://boost.jfrog.com/docs/en/quickstart/)
- GitHub: [github.com/jfrog/boost](https://github.com/jfrog/boost)
