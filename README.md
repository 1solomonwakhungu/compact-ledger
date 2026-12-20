<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/brand/compact-ledger-logo-dark-256.png" />
  <source media="(prefers-color-scheme: light)" srcset="docs/brand/compact-ledger-logo-256.png" />
  <img alt="compact-ledger" src="docs/brand/compact-ledger-logo-256.png" width="72" height="72" />
</picture>

# compact-ledger

**Deterministic, zero-LLM agent memory (`PreCompact` + `SessionStart` hooks) to preserve rules across `/compact` and prevent compaction drift in AI coding agents.**

Website: [compact-ledger.harlo.dev](https://compact-ledger.harlo.dev) · Comparison Guide: [compact-ledger.harlo.dev/compare](https://compact-ledger.harlo.dev/compare) · PyPI: [pypi.org/project/compact-ledger](https://pypi.org/project/compact-ledger/) · Ecosystem: [harlo.dev](https://harlo.dev)

Long coding sessions hit context compaction right when precision matters most. Lossy summaries routinely drop or blur verbatim user rules, forget mid-session corrections (*"actually use July 31, not June 30"*), and erase the exact assertion values observed across failed test runs — causing the post-compaction agent to break constraints or repeat dead-end edits.

`compact-ledger` is a **$0 / Free / Open Source (MIT)** Claude Code `PreCompact` hook and CLI tool (with full Codex CLI & generic JSONL transcript parsing) that runs right before compaction and re-injects a short, strictly budgeted ledger on resume:

1. **Manual pins & superseding corrections (Tier 1)**: verbatim user overrides linked to what they superseded, so the agent sees both the active rule and the stale one.
2. **Active verbatim user constraints (Tier 2)**: positive and negative (`[DO NOT]`) directives, one pin per rule even when they arrive in one long brief, with chatter and harness-written messages filtered out.
3. **Structured attempt & edit-thrash detection ledger (Tier 3)**: ordered failure trajectories across `pytest`, `vitest`, `jest`, `go test`, and generic commands (`PROGRESSING`, `OSCILLATING`, `STALLED`, `RESOLVED`) plus `[THRASH/REVERT]` warnings when edits loop or revert.
4. **Modified files summary (Tier 4)**: deduplicated list of files touched in the session.

### At a Glance (Updated 2026 · v0.1.1)

- **Pricing & License:** `$0 / Free / Open Source` (MIT License, no telemetry, no paid tiers)
- **Inference Cost:** `Zero LLM calls` — deterministic, local, reproducible output
- **Privacy & Storage:** `Local-only / No cloud / No API key` — atomic, file-locked JSON under `.compact-ledger/` (auto-gitignored)
- **Hooks & Agents:** Native `PreCompact & SessionStart hooks` for **Claude Code**; full rollout parser (`snapshot` / `inject` / `pin`) for **Codex CLI** and generic JSONL
- **Context Budget:** `Strict character budget` (`len(output) <= --max-chars`, default `6,000` chars; 162 KB transcript compresses to `1,098` chars / ~274 tokens)
- **Runtime & Performance:** Python `>=3.11` standard library only (**0 third-party runtime dependencies**); O(N) linear scan (`11.68 ms` in-process on 162 KB transcript, `0.01 ms` render, `~51–55 ms` cold CLI including Python startup)
- **Fail-Open Safety:** Hook commands exit `0` without polluting stdout on malformed input, bad flags, broken pipes, or unexpected errors (unless `--strict` is passed)
- **Verification:** `346/346` tests and `24/24` seeded multi-turn eval cases passing in `~50 ms` (`uvx compact-ledger eval`)

---

## Quick start (60 seconds)

### Zero-install via `uvx` (fastest way to try)

```bash
# Run the 24-case deterministic eval suite with zero permanent install (~50 ms):
uvx compact-ledger eval

# Or wire Claude Code PreCompact + SessionStart hooks directly with uvx:
uvx compact-ledger init --write --command "uvx compact-ledger"
```

### CLI + Claude Code hooks (PyPI)

```bash
uv tool install compact-ledger   # or: pip install compact-ledger
cd your-project
compact-ledger init --write      # merges PreCompact + SessionStart hooks into .claude/settings.json
compact-ledger doctor            # verifies PATH, Python >=3.11, hooks, plugin & store
```

Restart Claude Code, run `/compact` once, then `compact-ledger doctor` or `compact-ledger status`
to confirm a snapshot was written. `init` warns if `compact-ledger` is not on `PATH`, because a
hook that cannot find its command fails silently.

### Claude Code plugin (no Python setup)

```text
/plugin marketplace add 1solomonwakhungu/compact-ledger
/plugin install compact-ledger@compact-ledger
```

The plugin bundles the hooks, a `compact-ledger` command for the Bash tool, and a skill that
teaches the agent when to pin a rule. It runs from the plugin's own source with any Python
3.11+ already on the machine and installs nothing.

### Codex CLI plugin

```bash
codex plugin marketplace add 1solomonwakhungu/compact-ledger
codex plugin add compact-ledger@compact-ledger
```

Codex reads `plugin.json` and `.agents/plugins/marketplace.json` to install the `compact-ledger`
skill. Automatic compaction hooks remain Claude Code native, and the Codex plugin does not add
`bin/` to `PATH`, so run `uvx compact-ledger snapshot`, `inject`, and `pin` (or install the CLI
with `uv tool install compact-ledger`).

### Agent Skill ([skills.sh](https://skills.sh))

Install into Claude Code, Codex, Cursor, Antigravity, OpenCode, and other skill-compatible agents:

```bash
npx skills add 1solomonwakhungu/compact-ledger
```

Local development:

```bash
git clone https://github.com/1solomonwakhungu/compact-ledger.git
cd compact-ledger
uv sync --dev
uv run pytest
```

---

## What the agent sees after compaction

A messy session: a long opening brief with four rules, a date correction, a tool choice that
gets reversed, chatter, a hook complaint, and two tests that keep failing.

- Turn 1 (brief): *"…Use June 30 as the billing cutoff… Never touch migrations under
  db/migrations/… Don't add any new third-party dependencies… All money math must use
  `Decimal`, never floats."*
- *"ok sounds good"*, *"thanks!"*, *"wait, actually can you show me the diff so far?"* (chatter and questions, dropped)
- *"Actually use July 31 instead of June 30 for the billing cutoff. Finance moved the fiscal year."*
- *"For the frontend bits use pnpm, not npm. And always run the tests with -x…"* then
  *"hmm scratch that, the CI image doesn't have pnpm. Stick with npm."*
- `Stop hook feedback: …` (written by the harness, dropped)
- `test_proration` fails with `400 -> 200 -> 150`; `test_tax_cap` fails with `400 -> 200 -> 400`
  while `src/billing/tax.py` is edited and reverted

This is the exact block injected on resume:

```markdown
## Compact Ledger (Session: billing-refactor)
Recorded verbatim before compaction. Pins, overrides and constraints are the user's standing instructions: where the compaction summary disagrees, follow these. Failure lines list values already observed, oldest first; do not retry an approach that produced them.

### Manual Pins & Active Overrides
- [MANUAL] [tags: arch] Zero third-party runtime dependencies.
- [OVERRIDE] hmm scratch that, the CI image doesn't have pnpm. Stick with npm. (supersedes: For the frontend bits use pnpm, not npm.)
- [OVERRIDE] Actually use July 31 instead of June 30 for the billing cutoff. Finance moved the fiscal year. (supersedes: Use June 30 as the billing cutoff date for the fiscal-year rollover.)

### User Constraints
- [DO NOT] [turn 9] Makes sense. One more thing — I pasted the staging DB URL earlier in Slack, do not commit it or anything under .env* to the repo.
- [CONSTRAINT] [turn 6] And always run the tests with -x so we stop at the first failure.
- [CONSTRAINT] [turn 1] Refactor `compute_proration()` so it's a pure function.
- [DO NOT] [turn 1] Never touch migrations under db/migrations/ — the DBA team owns those.
- [DO NOT] [turn 1] Don't add any new third-party dependencies.
- [CONSTRAINT] [turn 1] Keep the public signature of `compute_proration(account, cutoff)` stable, the mobile team imports it.
- [DO NOT] [turn 1] All money math must use `Decimal`, never floats.

### Active Test Failures & Thrash Warnings
- [OSCILLATING] tests/test_billing.py::test_tax_cap (pytest) [400 -> 200 -> 400; expected 100] @ tests/test_billing.py:88
- [PROGRESSING] tests/test_billing.py::test_proration (pytest) [400 -> 200 -> 150; expected 100] @ tests/test_billing.py:42
- [SINGLE_FAILURE] npm run lint (generic) [exit 1: ✖ 2 problems (2 errors, 0 warnings)]
- [SINGLE_FAILURE] src/ui/Invoice.test.ts > Invoice > shows prorated amount (vitest) ['$4.00'; expected '$1.00'] @ src/ui/Invoice.test.ts:31
- [THRASH/REVERT] src/billing/tax.py (2 edits, 5 failures): Reverted prior edit from turn 7 while failures persisted

### Modified Files
- src/billing/proration.py
- src/billing/tax.py
- services/ledger/rollover.go
- CHANGELOG.md

### Resolved Tests
- [RESOLVED] github.com/acme/billing/services/ledger::TestRollover (go) [2026-06-30 -> PASS; expected 2026-07-31] @ rollover_test.go:27
```

How to read it:

- A long message becomes **one pin per rule**. The July 31 correction retires only the
  June 30 line; the other rules from the same brief stay active.
- `(supersedes: …)` shows the dead instruction next to the live one.
- Failure lines list observed values oldest first. `400 -> 200 -> 400` on `test_tax_cap` plus
  the `[THRASH/REVERT]` line says the last change to `tax.py` was already tried and undone.
- Paths are relative to the project. The preamble is only added when it fits in spare budget.

Output is strictly bounded (`len(output) <= --max-chars`, default 6000). Under a tight
budget, pins and overrides come first, then constraints, then failures, then files.

---

## For agents

Inside Claude Code every shell command gets `CLAUDE_CODE_SESSION_ID`, so `--session-id` is
optional:

```bash
compact-ledger pin "Never push to main" --negative --tag git   # survives every compaction
compact-ledger inject                                           # what will be injected
compact-ledger status --json                                    # sessions, store dir, current session
compact-ledger status --session-id "$CLAUDE_CODE_SESSION_ID"    # pin IDs and text, for unpin
```

Rule detection is pattern-based. Pin anything the user would be upset to see forgotten.
[skills/compact-ledger/SKILL.md](https://github.com/1solomonwakhungu/compact-ledger/blob/main/skills/compact-ledger/SKILL.md) is a ready-made skill with
the same guidance and a table for reading each ledger tag; the plugin installs it, or copy it
into `.claude/skills/compact-ledger/`.

Exit codes: `0` ok (including `clear` on a missing session), `1` not found, corrupt
store/settings, symlink violation, or runtime error, `2` usage error (such as invalid flags
or missing `--session-id`). Hook commands always exit `0` unless `--strict` is passed.

---

## Claude Code hooks

`compact-ledger init --write` adds these entries to `.claude/settings.json`. It preserves
existing hooks and settings, writes atomically, and changes nothing on a second run. Without
`--write` it prints the merged file.

```json
{
  "hooks": {
    "PreCompact": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "compact-ledger hook pre-compact"
          }
        ]
      }
    ],
    "SessionStart": [
      {
        "matcher": "compact|resume",
        "hooks": [
          {
            "type": "command",
            "command": "compact-ledger hook session-start"
          }
        ]
      }
    ]
  }
}
```

- **`PreCompact`** reads Claude Code's stdin JSON (`session_id`, `transcript_path`, `cwd`, `trigger`), parses the transcript, and atomically writes `.compact-ledger/sessions/<session_id>.json`.
- **`SessionStart`** reads stdin JSON (`session_id`, `source`, `cwd`) and, only when `source` is `"compact"` or `"resume"` (or `--always` is passed), emits `hookSpecificOutput.additionalContext` with the bounded Markdown ledger.

Use `--command` to change the hook command prefix, for example `--command "uvx compact-ledger"`.

### Where snapshots live

One store per project, at `<project root>/.compact-ledger/`. The project root is the nearest
ancestor that already has a `.compact-ledger` directory, else the nearest ancestor with
`.git`, else the starting directory. Hooks start from `CLAUDE_PROJECT_DIR` (or the payload
`cwd`), CLI commands from the current directory, so a hook and an agent running
`compact-ledger pin` from a subdirectory reach the same store.

Override with `--store-dir` or `COMPACT_LEDGER_DIR`. The store writes its own `.gitignore`,
because snapshots contain user messages verbatim.

---

## Codex CLI & Generic Transcripts

`compact-ledger` ships a Codex CLI plugin manifest (`plugin.json` and `.agents/plugins/marketplace.json`; see [Codex CLI plugin](#codex-cli-plugin) above) and parses real Codex CLI rollouts end-to-end: modern code-mode `exec` tool calls (`tools.exec_command`, `tools.shell_command`, `tools.apply_patch`), `event_msg` `item_completed` (`CommandExecution`, `FileChange`, `UserMessage`) records, legacy `function_call` / `local_shell_call` / `apply_patch` events, and generic JSONL transcripts, extracting user rules, test trajectories (`pytest`, `vitest`, `jest`, `go test`, generic), edit-thrash warnings, and modified files.

Hook integration (`PreCompact` + `SessionStart`) is currently **Claude Code native**; for Codex CLI sessions, use the CLI directly (`uvx compact-ledger` if not installed on `PATH`):

```bash
uvx compact-ledger snapshot --transcript ~/.codex/sessions/.../rollout-*.jsonl
uvx compact-ledger inject --session-id <session-id>
```

---

## Comparison vs Alternatives

Full breakdown: [compact-ledger.harlo.dev/compare](https://compact-ledger.harlo.dev/compare)

| Tool / Approach | Cost & Setup | LLM Overhead | Verbatim Rules & Overrides | Test Trajectories & Edit Thrash | Best Fit |
| --- | --- | --- | --- | --- | --- |
| **`compact-ledger`** | `$0` / MIT · `<60s` (`uvx`, `uv tool`, or Claude plugin) · No API key | **Zero LLM calls** · ~274–286 tokens injected on benchmark sessions (strict `--max-chars`) | Verbatim `[MANUAL]` pins, `[OVERRIDE]` chains with `(supersedes: ...)`, per-rule `[DO NOT]` / `[CONSTRAINT]` | Yes — `OSCILLATING` / `STALLED` / `PROGRESSING` / `RESOLVED` across `pytest`, `vitest`, `jest`, `go test` + `[THRASH/REVERT]` | Preventing compaction drift and dead-end debug loops inside live sessions |
| **`CLAUDE.md` / `AGENTS.md` alone** | `$0` · Static Markdown file in repo | Zero extra LLM calls · Loaded on session start | Great for static repo conventions, but cannot track live mid-session turns or overrides | None — static file cannot observe failing test values or edit reverts | Permanent repo conventions (pair alongside `compact-ledger`) |
| **Mem0 / Zep / vector memory MCPs** | Hosted plans or self-hosted DB/embeddings + MCP setup + API keys | LLM extraction per write; embedding call per query | Paraphrased semantic facts; similarity retrieval can miss exact bans or revive superseded rules | None built-in | Cross-session long-term RAG and knowledge graphs across weeks or repos |
| **`claude-mem` / LLM summarizers** | Free/OSS or paid plugin; requires model API / sub-agent calls | Extra LLM inference per hook/compaction; adds latency & non-determinism | Lossy prose summaries — can soften `[DO NOT]` rules or blend old and new instructions | Prose summaries drop exact assertion sequences (`400 -> 200 -> 400`) and revert counts | Narrative digests and cross-session summaries |
| **Manual `/compact` instructions** | `$0` · Built into Claude Code (`/compact <instructions>`) | Uses existing compaction LLM pass | Easy to miss before auto-compaction fires; still summarized lossily by the model | Only keeps what you manually type into the prompt | One-off guidance when manually triggering `/compact` |

### When NOT to use `compact-ledger`

- **Cross-session long-term RAG or team memory across weeks/repos:** Snapshots are intentionally session-scoped under `.compact-ledger/sessions/<session_id>.json`. Use Mem0, Zep, or a vector memory MCP for long-term semantic retrieval.
- **Static repository conventions:** Keep permanent coding standards in `CLAUDE.md` / `AGENTS.md` and run `compact-ledger` alongside them for live session overrides and debug state.
- **Hands-free automatic compaction hooks in Codex CLI:** Automatic `PreCompact` / `SessionStart` hooks are Claude Code native because Codex CLI does not expose a compaction hook yet. Codex rollouts work today via `compact-ledger snapshot`, `inject`, and `pin`.
- **Implicit preference inference without explicit rules:** Rule extraction is deterministic and heuristic by design — zero LLM guessing. Use `compact-ledger pin` for anything you cannot afford to lose.

---

## Known limits

- **Automatic compaction hooks are Claude Code native.** Codex CLI has no compaction hook to attach to yet; Codex rollouts are supported via `compact-ledger snapshot` / `inject` / `pin`.
- **Rule detection is heuristic.** Casual phrasings can be missed and some task lines in a
  long brief are labelled `[CONSTRAINT]`. Manual pins (`compact-ledger pin`) are the reliable path.
- **Session-scoped by design.** Snapshots protect live work across context compactions rather than acting as a cross-session RAG store.

---

## CLI Reference

All session commands accept `--store-dir <dir>` (or `COMPACT_LEDGER_DIR`). For `pin`, `unpin`, `inject`, and `clear`, `--session-id` defaults to `COMPACT_LEDGER_SESSION_ID`, then `CLAUDE_CODE_SESSION_ID` (`snapshot` falls back to the transcript's embedded ID; `status` without `--session-id` lists all sessions and marks the env session with `*`).

| Command | Description |
| --- | --- |
| `compact-ledger init [--write] [--settings-path <path>] [--command <cmd>]` | Print or atomically merge `PreCompact` & `SessionStart` hooks into `.claude/settings.json` (idempotent; refuses invalid JSON without corruption; warns when the hook command is not on `PATH`). |
| `compact-ledger doctor [--settings-path <path>] [--store-dir <dir>] [--json]` | Verify `compact-ledger` on `PATH`, Python `>=3.11`, `.claude/settings.json` `PreCompact` & `SessionStart` hooks, `.claude-plugin/` health (if present), store writability & `.gitignore`, and hook snapshot activity — with exact copy-pasteable fix commands. |
| `compact-ledger pin "<text>" [--session-id <id>] [--tag <tag>...] [--negative] [--json]` | Add a high-priority manual pin that survives across snapshots and tight budgets. |
| `compact-ledger unpin "<pin-id-or-text>" [--session-id <id>]` | Remove a manual pin by pin ID or verbatim text. |
| `compact-ledger snapshot --transcript <path> [--session-id <id>] [--format auto\|claude-code\|codex\|generic] [--json]` | Parse a JSONL transcript, preserve manual pins, compute overrides/trajectories/thrash, and save an atomic snapshot. |
| `compact-ledger inject [--session-id <id>] [--max-chars 6000] [--format markdown\|json]` | Render the stored snapshot strictly within `--max-chars`. |
| `compact-ledger status [--session-id <id>] [--json]` | List stored sessions (the current one is marked `*`), or show one session's counts and manual pins. |
| `compact-ledger clear [--session-id <id>]` | Delete the stored snapshot and any `.corrupt*` backups for a session (exits `0` even if absent). |
| `compact-ledger hook pre-compact [--store-dir <dir>] [--strict]` | Claude Code `PreCompact` stdin hook handler (fail-open unless `--strict`). |
| `compact-ledger hook session-start [--store-dir <dir>] [--max-chars 6000] [--always] [--strict]` | Claude Code `SessionStart` stdin hook handler (injects on `compact`/`resume` or `--always`; fail-open unless `--strict`). |
| `compact-ledger eval [--format text\|json] [--verbose]` | Run the packaged 24-case deterministic evaluation suite from any working directory. |

---

## Benchmarks

### Measured Performance & Footprint

Measured with `uv run python evals/bench.py` on macOS (`Darwin arm64`, Python `3.13.14`):

| Benchmark | Median | p95 | Notes |
| --- | ---: | ---: | --- |
| `add_manual_pin` (in-process, atomic write + `fsync`) | 0.42 ms | 0.56 ms | File-locked atomic JSON replace |
| `render_snapshot` (in-process, 6,000-char cap) | 0.01 ms | 0.01 ms | Priority-ordered Markdown renderer |
| `hook pre-compact` (in-process, 4.7 KB transcript) | 1.40 ms | 1.73 ms | Full parse + pins + trajectories + save |
| `hook pre-compact` (in-process, 162 KB transcript) | 11.68 ms | 12.38 ms | 80 failing edit/test cycles, O(N) scan |
| `hook session-start` (in-process, load + render) | 0.11 ms | 0.12 ms | Disk load + bounded JSON output |
| `compact-ledger pin` (cold CLI subprocess) | 54.87 ms | 59.40 ms | Includes Python interpreter startup |
| `compact-ledger inject` (cold CLI subprocess) | 52.41 ms | 56.95 ms | Includes Python interpreter startup |
| `compact-ledger hook pre-compact` (cold CLI) | 53.55 ms | 56.35 ms | 4.7 KB transcript, includes startup |
| `compact-ledger hook session-start` (cold CLI) | 50.98 ms | 52.58 ms | Includes Python interpreter startup |

**Footprint (from the same benchmark run):**
- **4,719 B** realistic session transcript -> **4,939 B** snapshot JSON -> **1,146 chars (~286 tokens)** injected Markdown.
- **161,841 B** (162 KB) transcript with 80 failing edit/test cycles -> **1,098 chars (~274 tokens)** injected Markdown.
- Strict budget enforcement: `--max-chars 1200` emits `1,146` chars; `--max-chars 400` emits `400` chars (never exceeding the cap).

Reproduce locally:

```bash
uv run python evals/bench.py        # human-readable table
uv run python evals/bench.py --json # machine-readable JSON
```

---

## Related Deterministic Agent Tools ([harlo.dev](https://harlo.dev))

`compact-ledger` is part of a zero-LLM, Python 3.11+ stdlib toolkit for reliable AI coding agents:

- **[compact-ledger](https://compact-ledger.harlo.dev)** ([GitHub](https://github.com/1solomonwakhungu/compact-ledger)) — Deterministic `PreCompact` / `SessionStart` memory injector that preserves verbatim rules, overrides, and failing test trajectories across `/compact`.
- **[sidefx](https://sidefx.harlo.dev)** ([GitHub](https://github.com/1solomonwakhungu/sidefx)) — Local SQLite write-ahead journal and stdio MCP proxy so external writes (`git push`, `gh`, `curl`, webhooks, deploys) never double-send on timeouts or retries.
- **[handoff-verify](https://handoff-verify.harlo.dev)** ([GitHub](https://github.com/1solomonwakhungu/handoff-verify)) — Deterministic, zero-LLM claim and scope verifier that checks `path:line` citations, quoted code snippets, and absence claims in agent handoffs against tool-call transcripts.

---

## License

MIT
