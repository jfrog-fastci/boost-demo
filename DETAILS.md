# Details

Background info for the [README](README.md) walkthrough: what's in this repo, the measured numbers, and extra setup.

## What's in this repo

A small Node.js app with 224 Vitest tests. Five fail on purpose (a tax-rounding bug in `src/pricing.js`); the other 219 pass and flood the terminal with `✓` lines — that noise is what Boost strips.

```
boost-demo/
├── package.json        # npm test → vitest run --reporter=verbose
├── src/
│   ├── pricing.js       # intentional bug (Math.floor should be Math.round)
│   └── inventory.js     # passing module, adds realistic noise
└── tests/
    ├── pricing.test.js
    ├── inventory.test.js
    └── catalog.test.js
```

## Measured numbers

Measured with the real `boost` binary on this exact repo:

| Test run | Raw output | With Boost | Reduction |
|---|---:|---:|---:|
| First run (5 failures) | 25.3 KB | 4.3 KB | **83%** |
| After the fix (all green) | 21.8 KB | 0.3 KB | **99%** |
| **Whole debug session** | **47.1 KB** | **4.6 KB** | **90% (~10,600 tokens saved)** |

Boost keeps every failure, stack trace, and the `Test Files` / `Tests` / `Duration` summary — nothing an agent needs to fix the bug is dropped. On the failing run it even leaves a `boost retrieve <id>` marker, so the agent (or you) can pull back the full raw output on demand: compression is lossy to the model's context, never to the data.

## No agent handy? Compare it yourself

```bash
npm test                 # raw — ~25 KB
npm test 2>&1 | boost    # filtered — ~4 KB (83% smaller)
```

Fix the bug and run it again — an all-green suite compresses by 99%, down to 3 summary lines.

## Prerequisites

- Node.js 18+ and npm
- A coding agent: [Cursor](https://cursor.com), [Claude Code](https://docs.anthropic.com/en/docs/claude-code), Codex, Gemini CLI, Copilot, or OpenCode
- macOS, Linux, or Windows

## Picking a specific agent

`boost init` auto-detects what's installed, or target one explicitly:

```bash
boost init --cursor
boost init --claude
boost init --codex
boost init --gemini
boost init --copilot
boost init --opencode
```

## Text-only report

```bash
boost report
boost report --days 1   # last 24 hours only
```

## Optional — compress CI logs too

```bash
boost init --github-actions
```

See the [Boost docs](https://boost.jfrog.com/docs/en/quickstart/) for details.

## Forking a private repo

If your org restricts forking a private repo, clone it directly instead (see README step 2), or ask your JFrog admin for access.

## Links

- Website: [boost.jfrog.com](https://boost.jfrog.com)
- Docs: [boost.jfrog.com/docs/en/quickstart](https://boost.jfrog.com/docs/en/quickstart/)
- GitHub: [github.com/jfrog/boost](https://github.com/jfrog/boost)
