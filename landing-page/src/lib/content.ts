import type { KpiMetric } from "@/components/tonal/kpi-grid";
import type { AccordionItemData } from "@/components/tonal/accordion";
import type { SurfaceTone } from "@/components/tonal/surface-tile";
import type { TonalChipProps } from "@/components/tonal/chip";

export const SITE_LINKS = {
  homepage: "https://compact-ledger.harlo.dev",
  compare: "/compare",
  github: "https://github.com/1solomonwakhungu/compact-ledger",
  pypi: "https://pypi.org/project/compact-ledger/",
  skillDoc:
    "https://github.com/1solomonwakhungu/compact-ledger/blob/main/skills/compact-ledger/SKILL.md",
  evalsDoc:
    "https://github.com/1solomonwakhungu/compact-ledger/blob/main/evals/README.md",
  harlo: "https://harlo.dev",
  tonal: "https://tonal.harlo.dev",
  sidefx: "https://sidefx.harlo.dev",
  sidefxGithub: "https://github.com/1solomonwakhungu/sidefx",
  handoffVerify: "https://handoff-verify.harlo.dev",
  handoffVerifyGithub: "https://github.com/1solomonwakhungu/handoff-verify",
} as const;

export type InstallMethodId = "plugin" | "cli" | "skill" | "uvx";

export interface InstallMethod {
  id: InstallMethodId;
  label: string;
  badge?: string;
  summary: string;
  commands: string;
  note: string;
}

export const INSTALL_METHODS: InstallMethod[] = [
  {
    id: "plugin",
    label: "Claude Plugin",
    summary:
      "Bundles PreCompact + SessionStart hooks, a compact-ledger command, and the agent skill. Uses any Python 3.11+ on the machine and installs nothing.",
    commands: `/plugin marketplace add 1solomonwakhungu/compact-ledger
/plugin install compact-ledger@compact-ledger`,
    note: "Run directly inside Claude Code — no pip or venv setup required.",
  },
  {
    id: "cli",
    label: "CLI + Hooks",
    summary:
      "Install from PyPI, merge hooks atomically into .claude/settings.json, and verify PATH, Python >=3.11, hooks, and store health.",
    commands: `uv tool install compact-ledger
compact-ledger init --write
compact-ledger doctor`,
    note: "Or install with pip install compact-ledger. Restart Claude Code and run /compact once to verify.",
  },
  {
    id: "skill",
    label: "Agent Skill",
    summary:
      "Install via skills.sh into Claude Code, Codex, Cursor, Antigravity, OpenCode, and other skill-compatible agents.",
    commands: `npx skills add 1solomonwakhungu/compact-ledger`,
    note: "Teaches the agent when to pin rules verbatim and how to read every ledger tag.",
  },
  {
    id: "uvx",
    label: "Zero-Install (uvx)",
    summary:
      "Run the packaged 24-case deterministic evaluation suite immediately without installing anything globally.",
    commands: `uvx compact-ledger eval`,
    note: "Pair with compact-ledger init --write --command \"uvx compact-ledger\" to run hooks via uvx.",
  },
];

export type BudgetCapId = "6000" | "1200" | "400";

export interface SessionEvent {
  id: string;
  turn: string;
  actor: "User" | "Manual Pin" | "Harness" | "Test Runner" | "Editor";
  text: string;
  disposition:
    | "PINNED"
    | "OVERRIDE"
    | "SUPERSEDED"
    | "DROPPED"
    | "OSCILLATING"
    | "PROGRESSING"
    | "THRASH/REVERT";
  chipTone: TonalChipProps["tone"];
  detail: string;
}

export const BILLING_SESSION_EVENTS: SessionEvent[] = [
  {
    id: "manual-pin",
    turn: "Manual",
    actor: "Manual Pin",
    text: 'compact-ledger pin "Zero third-party runtime dependencies." --tag arch',
    disposition: "PINNED",
    chipTone: "blue",
    detail: "Tier 1 · Survives every compaction and tight budget",
  },
  {
    id: "brief-june30",
    turn: "Turn 1",
    actor: "User",
    text: "Use June 30 as the billing cutoff date for the fiscal-year rollover.",
    disposition: "SUPERSEDED",
    chipTone: "neutral",
    detail: "Retired by Turn 4 override; other Turn 1 rules remain active",
  },
  {
    id: "brief-rules",
    turn: "Turn 1",
    actor: "User",
    text: "Never touch migrations under db/migrations/… Don't add any new third-party dependencies… All money math must use Decimal, never floats.",
    disposition: "PINNED",
    chipTone: "warm",
    detail: "Tier 2 · Split into one verbatim pin per rule",
  },
  {
    id: "chatter",
    turn: "Turns 2–3",
    actor: "User",
    text: '"ok sounds good", "thanks!", "wait, actually can you show me the diff so far?"',
    disposition: "DROPPED",
    chipTone: "neutral",
    detail: "Chatter & questions filtered out",
  },
  {
    id: "override-july31",
    turn: "Turn 4",
    actor: "User",
    text: "Actually use July 31 instead of June 30 for the billing cutoff. Finance moved the fiscal year.",
    disposition: "OVERRIDE",
    chipTone: "blue",
    detail: "Tier 1 · Linked via (supersedes: Use June 30...)",
  },
  {
    id: "pnpm-to-npm",
    turn: "Turns 6→8",
    actor: "User",
    text: '"For the frontend bits use pnpm, not npm. And always run the tests with -x…" → "hmm scratch that, the CI image doesn\'t have pnpm. Stick with npm."',
    disposition: "OVERRIDE",
    chipTone: "blue",
    detail: "Tier 1 · Retires pnpm rule while preserving the -x test rule",
  },
  {
    id: "harness-noise",
    turn: "Turn 7",
    actor: "Harness",
    text: "Stop hook feedback: …",
    disposition: "DROPPED",
    chipTone: "neutral",
    detail: "Harness-written feedback excluded from user rules",
  },
  {
    id: "test-proration",
    turn: "Turns 3–8",
    actor: "Test Runner",
    text: "tests/test_billing.py::test_proration: 400 -> 200 -> 150 (expected 100)",
    disposition: "PROGRESSING",
    chipTone: "warning",
    detail: "Tier 3 · Moving toward expected value; observed values listed oldest first",
  },
  {
    id: "test-tax-cap",
    turn: "Turns 3–8",
    actor: "Test Runner",
    text: "tests/test_billing.py::test_tax_cap: 400 -> 200 -> 400 (expected 100)",
    disposition: "OSCILLATING",
    chipTone: "danger",
    detail: "Tier 3 · Looping back to a previously observed failure value",
  },
  {
    id: "edit-thrash",
    turn: "Turns 7–8",
    actor: "Editor",
    text: "src/billing/tax.py edited twice and reverted while 5 failures persisted",
    disposition: "THRASH/REVERT",
    chipTone: "danger",
    detail: "Tier 3 · Flags dead-end revert loop",
  },
];

export interface BudgetPreset {
  id: BudgetCapId;
  label: string;
  maxChars: number;
  command: string;
  summary: string;
  tiersKept: {
    tier1: "full" | "partial";
    tier2: "full" | "dropped";
    tier3: "full" | "dropped";
    tier4: "full" | "dropped";
  };
  markdown: string;
}

export const BUDGET_PRESETS: Record<BudgetCapId, BudgetPreset> = {
  "6000": {
    id: "6000",
    label: "Full · 6,000 chars",
    maxChars: 6000,
    command: "compact-ledger inject --session-id billing-refactor --max-chars 6000",
    summary:
      "Default cap. Preamble, Tier 1 pins & overrides, Tier 2 verbatim rules, Tier 3 trajectories & thrash warnings, Tier 4 modified files, and resolved tests all fit cleanly.",
    tiersKept: {
      tier1: "full",
      tier2: "full",
      tier3: "full",
      tier4: "full",
    },
    markdown: `## Compact Ledger (Session: billing-refactor)
Recorded verbatim before compaction. Pins, overrides and constraints are the user's standing instructions: where the compaction summary disagrees, follow these. Failure lines list values already observed, oldest first; do not retry an approach that produced them.

### Manual Pins & Active Overrides
- [MANUAL] [tags: arch] Zero third-party runtime dependencies.
- [OVERRIDE] hmm scratch that, the CI image doesn't have pnpm. Stick with npm. (supersedes: For the frontend bits use pnpm, not npm.)
- [OVERRIDE] Actually use July 31 instead of June 30 for the billing cutoff. Finance moved the fiscal year. (supersedes: Use June 30 as the billing cutoff date for the fiscal-year rollover.)

### User Constraints
- [DO NOT] [turn 9] Makes sense. One more thing — I pasted the staging DB URL earlier in Slack, do not commit it or anything under .env* to the repo.
- [CONSTRAINT] [turn 6] And always run the tests with -x so we stop at the first failure.
- [CONSTRAINT] [turn 1] Refactor \`compute_proration()\` so it's a pure function.
- [DO NOT] [turn 1] Never touch migrations under db/migrations/ — the DBA team owns those.
- [DO NOT] [turn 1] Don't add any new third-party dependencies.
- [CONSTRAINT] [turn 1] Keep the public signature of \`compute_proration(account, cutoff)\` stable, the mobile team imports it.
- [DO NOT] [turn 1] All money math must use \`Decimal\`, never floats.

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
- [RESOLVED] github.com/acme/billing/services/ledger::TestRollover (go) [2026-06-30 -> PASS; expected 2026-07-31] @ rollover_test.go:27`,
  },
  "1200": {
    id: "1200",
    label: "Tight · 1,200 chars",
    maxChars: 1200,
    command: "compact-ledger inject --session-id billing-refactor --max-chars 1200",
    summary:
      "Spare-budget preamble, test trajectories, and modified files are shed automatically so 100% of Tier 1 manual pins/overrides and Tier 2 verbatim user rules survive intact.",
    tiersKept: {
      tier1: "full",
      tier2: "full",
      tier3: "dropped",
      tier4: "dropped",
    },
    markdown: `## Compact Ledger (Session: billing-refactor)

### Manual Pins & Active Overrides
- [MANUAL] [tags: arch] Zero third-party runtime dependencies.
- [OVERRIDE] hmm scratch that, the CI image doesn't have pnpm. Stick with npm. (supersedes: For the frontend bits use pnpm, not npm.)
- [OVERRIDE] Actually use July 31 instead of June 30 for the billing cutoff. Finance moved the fiscal year. (supersedes: Use June 30 as the billing cutoff date for the fiscal-year rollover.)

### User Constraints
- [DO NOT] [turn 9] Makes sense. One more thing — I pasted the staging DB URL earlier in Slack, do not commit it or anything under .env* to the repo.
- [CONSTRAINT] [turn 6] And always run the tests with -x so we stop at the first failure.
- [CONSTRAINT] [turn 1] Refactor \`compute_proration()\` so it's a pure function.
- [DO NOT] [turn 1] Never touch migrations under db/migrations/ — the DBA team owns those.
- [DO NOT] [turn 1] Don't add any new third-party dependencies.
- [CONSTRAINT] [turn 1] Keep the public signature of \`compute_proration(account, cutoff)\` stable, the mobile team imports it.
- [DO NOT] [turn 1] All money math must use \`Decimal\`, never floats.`,
  },
  "400": {
    id: "400",
    label: "Ultra-tight · 400 chars",
    maxChars: 400,
    command: "compact-ledger inject --session-id billing-refactor --max-chars 400",
    summary:
      "Hard cap strictly enforced (len(output) <= 400). Lower tiers drop cleanly while Tier 1 manual pins and superseding overrides claim the entire remaining budget.",
    tiersKept: {
      tier1: "partial",
      tier2: "dropped",
      tier3: "dropped",
      tier4: "dropped",
    },
    markdown: `## Compact Ledger (Session: billing-refactor)

### Manual Pins & Active Overrides
- [MANUAL] [tags: arch] Zero third-party runtime dependencies.
- [OVERRIDE] hmm scratch that, the CI image doesn't have pnpm. Stick with npm. (supersedes: For the frontend bits use pnpm, not npm.)
- [OVERRIDE] Actually use July 31 instead of June 30 for the billing cutoff. Finance moved the fiscal year. (supersede...`,
  },
};

export interface TierCard {
  tier: string;
  title: string;
  tone: SurfaceTone;
  chipTone: TonalChipProps["tone"];
  tags: string[];
  description: string;
  highlights: string[];
}

export const PRIORITY_TIERS: TierCard[] = [
  {
    tier: "Tier 1 · Highest Priority",
    title: "Manual Pins & Superseding Overrides",
    tone: "sky",
    chipTone: "blue",
    tags: ["[MANUAL]", "[OVERRIDE]", "(supersedes: …)"],
    description:
      "Explicit manual pins and mid-session user corrections always claim budget first. Active overrides print alongside the exact rule they retired so the resumed agent never blends old and new instructions.",
    highlights: [
      "Retires only the matching rule in a multi-rule brief — sibling rules stay active",
      "Handles multi-sentence retractions (e.g. “scratch that… stick with npm”) as one unit",
      "Retires general bans when explicitly replaced while keeping scoped bans active",
    ],
  },
  {
    tier: "Tier 2 · Verbatim Rules",
    title: "Active User Constraints",
    tone: "warm",
    chipTone: "warm",
    tags: ["[DO NOT]", "[CONSTRAINT]", "Per-rule split"],
    description:
      "Positive and negative directives extracted verbatim from user turns, newest first. One long opening brief splits into one pin per rule instead of a single bloated paragraph.",
    highlights: [
      "Filters conversational chatter (“ok sounds good”, “thanks!”) and questions",
      "Drops harness-authored blocks (Stop hook feedback:, <system-reminder>, Codex wrappers)",
      "Reactivates retired constraints automatically when a later override is retracted",
    ],
  },
  {
    tier: "Tier 3 · Debug Ledger",
    title: "Test Trajectories & Edit-Thrash Warnings",
    tone: "sand",
    chipTone: "warning",
    tags: ["OSCILLATING", "PROGRESSING", "STALLED", "SINGLE_FAILURE", "RESOLVED", "[THRASH/REVERT]"],
    description:
      "Ordered assertion sequences across pytest, vitest, jest, go test, and generic shell commands — listing observed values oldest first alongside edit-revert loops so the agent skips failed approaches.",
    highlights: [
      "Tracks exact observed vs expected values (e.g. [400 -> 200 -> 400; expected 100])",
      "Detects hunk reverts and stalled edit loops on the same file while failures persist",
      "Separates active failures from resolved tests cleanly",
    ],
  },
  {
    tier: "Tier 4 · Workspace Context",
    title: "Modified Files Summary",
    tone: "mint",
    chipTone: "mint",
    tags: ["Project-relative", "Deduplicated"],
    description:
      "A deduplicated list of files edited, written, or deleted during the session, relativized against the detected project root so paths stay compact and unambiguous.",
    highlights: [
      "Relativizes paths consistently even when PreCompact fires from a subdirectory",
      "Deduplicates across Claude Code tool events and Codex FileChange / apply_patch records",
      "Shed gracefully under tight --max-chars budgets before any constraint is touched",
    ],
  },
];

export const CLAUDE_SETTINGS_JSON = `{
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
}`;

export const CODEX_COMMANDS = `# Snapshot a Codex CLI rollout (code-mode exec, event_msg, or legacy events)
compact-ledger snapshot --transcript ~/.codex/sessions/.../rollout-*.jsonl

# Render the strictly bounded ledger for handoff or resume
compact-ledger inject --session-id <session-id>

# Pin a critical constraint manually for the session
compact-ledger pin "Never push to main" --negative --tag git --session-id <session-id>`;

export const BENCHMARK_KPIS: KpiMetric[] = [
  {
    id: "manual-pin",
    title: "Atomic Manual Pin",
    value: "0.42 ms",
    delta: "p95 0.56 ms",
    tone: "mint",
    subtitle: "In-process file-locked write + fsync",
  },
  {
    id: "render-snapshot",
    title: "Ledger Render",
    value: "0.01 ms",
    delta: "p95 0.01 ms",
    tone: "blue",
    subtitle: "6,000-char priority-ordered cap",
  },
  {
    id: "large-transcript",
    title: "162 KB Transcript",
    value: "11.68 ms",
    delta: "1,098 chars",
    tone: "blue",
    subtitle: "80 failing cycles → ~274 tokens",
  },
  {
    id: "eval-suite",
    title: "Seeded Eval Suite",
    value: "24 / 24",
    delta: "48.5 ms",
    tone: "mint",
    subtitle: "100.0% pass across 6 categories",
  },
];

export interface BenchmarkRow {
  benchmark: string;
  mode: "In-process" | "Cold CLI";
  median: string;
  p95: string;
  notes: string;
}

export const BENCHMARK_ROWS: BenchmarkRow[] = [
  {
    benchmark: "add_manual_pin (atomic write + fsync)",
    mode: "In-process",
    median: "0.42 ms",
    p95: "0.56 ms",
    notes: "File-locked atomic JSON replace",
  },
  {
    benchmark: "render_snapshot (6,000-char cap)",
    mode: "In-process",
    median: "0.01 ms",
    p95: "0.01 ms",
    notes: "Priority-ordered Markdown renderer",
  },
  {
    benchmark: "hook pre-compact (4.7 KB transcript)",
    mode: "In-process",
    median: "1.40 ms",
    p95: "1.73 ms",
    notes: "Full parse + pins + trajectories + save",
  },
  {
    benchmark: "hook pre-compact (162 KB transcript)",
    mode: "In-process",
    median: "11.68 ms",
    p95: "12.38 ms",
    notes: "80 failing edit/test cycles, O(N) scan",
  },
  {
    benchmark: "hook session-start (load + render)",
    mode: "In-process",
    median: "0.11 ms",
    p95: "0.12 ms",
    notes: "Disk load + bounded JSON output",
  },
  {
    benchmark: "compact-ledger pin",
    mode: "Cold CLI",
    median: "54.87 ms",
    p95: "59.40 ms",
    notes: "Includes Python interpreter startup",
  },
  {
    benchmark: "compact-ledger inject",
    mode: "Cold CLI",
    median: "52.41 ms",
    p95: "56.95 ms",
    notes: "Includes Python interpreter startup",
  },
  {
    benchmark: "compact-ledger hook pre-compact",
    mode: "Cold CLI",
    median: "53.55 ms",
    p95: "56.35 ms",
    notes: "4.7 KB transcript, includes startup",
  },
  {
    benchmark: "compact-ledger hook session-start",
    mode: "Cold CLI",
    median: "50.98 ms",
    p95: "52.58 ms",
    notes: "Includes Python interpreter startup",
  },
];

export interface EvalCategory {
  name: string;
  passed: number;
  total: number;
  coverage: string;
}

export const EVAL_CATEGORIES: EvalCategory[] = [
  {
    name: "constraints",
    passed: 4,
    total: 4,
    coverage: "Negative rules, Codex transcripts, manual pin priority, harness filtering",
  },
  {
    name: "overrides",
    passed: 7,
    total: 7,
    coverage: "Date corrections, 3-step chains, casual 'actually' guard, long-brief single-rule retirement",
  },
  {
    name: "trajectories",
    passed: 7,
    total: 7,
    coverage: "pytest, vitest/jest ANSI, go test, generic fallback, Codex code-mode exec",
  },
  {
    name: "thrash",
    passed: 2,
    total: 2,
    coverage: "Hunk revert & stalled loop detection, plus clean edit-then-pass negative guard",
  },
  {
    name: "budget",
    passed: 2,
    total: 2,
    coverage: "Strict 400 / 1,200 / 6,000 char caps and anti-starvation override capping",
  },
  {
    name: "hooks",
    passed: 2,
    total: 2,
    coverage: "PreCompact → SessionStart roundtrip, compact|resume gating, fail-open safety",
  },
];

export interface CliCommandRow {
  command: string;
  flags: string;
  description: string;
  exitBehavior: string;
}

export const CLI_COMMANDS: CliCommandRow[] = [
  {
    command: "init",
    flags: "[--write] [--settings-path <path>] [--command <cmd>]",
    description:
      "Print or atomically merge PreCompact & SessionStart hooks into .claude/settings.json (idempotent; refuses invalid JSON; warns if command is not on PATH).",
    exitBehavior: "0 / 1 / 2",
  },
  {
    command: "doctor",
    flags: "[--settings-path <path>] [--store-dir <dir>] [--json]",
    description:
      "Verify compact-ledger on PATH, Python >=3.11, .claude/settings.json hooks, .claude-plugin/ health, store writability & .gitignore, and hook snapshot activity.",
    exitBehavior: "0 / 1 / 2",
  },
  {
    command: "pin",
    flags: '"<text>" [--session-id <id>] [--tag <tag>...] [--negative] [--json]',
    description:
      "Add a Tier 1 manual pin that survives across snapshots and tight character budgets.",
    exitBehavior: "0 / 1 / 2",
  },
  {
    command: "unpin",
    flags: '"<pin-id-or-text>" [--session-id <id>]',
    description: "Remove a manual pin by pin ID or verbatim text.",
    exitBehavior: "0 / 1 / 2",
  },
  {
    command: "snapshot",
    flags: "--transcript <path> [--session-id <id>] [--format auto|claude-code|codex|generic] [--json]",
    description:
      "Parse a JSONL transcript, preserve manual pins, compute overrides/trajectories/thrash, and save an atomic snapshot.",
    exitBehavior: "0 / 1 / 2",
  },
  {
    command: "inject",
    flags: "[--session-id <id>] [--max-chars 6000] [--format markdown|json]",
    description:
      "Render the stored snapshot strictly within --max-chars in priority order.",
    exitBehavior: "0 / 1 / 2",
  },
  {
    command: "status",
    flags: "[--session-id <id>] [--json]",
    description:
      "List stored sessions (marking the current env session with *), or inspect one session's counts and manual pins.",
    exitBehavior: "0 / 1 / 2",
  },
  {
    command: "clear",
    flags: "[--session-id <id>]",
    description:
      "Delete the stored snapshot and any .corrupt* backups for a session (exits 0 even if absent).",
    exitBehavior: "0 / 1 / 2",
  },
  {
    command: "hook pre-compact",
    flags: "[--store-dir <dir>] [--strict]",
    description:
      "Claude Code PreCompact stdin hook handler — parses transcript and saves snapshot atomically.",
    exitBehavior: "0 (fail-open)",
  },
  {
    command: "hook session-start",
    flags: "[--store-dir <dir>] [--max-chars 6000] [--always] [--strict]",
    description:
      "Claude Code SessionStart stdin hook handler — emits hookSpecificOutput.additionalContext on compact/resume (or --always).",
    exitBehavior: "0 (fail-open)",
  },
  {
    command: "eval",
    flags: "[--format text|json] [--verbose]",
    description:
      "Run the packaged 24-case deterministic evaluation suite from any working directory.",
    exitBehavior: "0 / 1 / 2",
  },
];

export const HONEST_LIMITS = [
  {
    title: "Automatic hooks are Claude Code native",
    tone: "cool" as SurfaceTone,
    body: "Claude Code exposes PreCompact and SessionStart hooks directly. Codex CLI has no compaction hook to attach to yet, so Codex rollouts (including code-mode exec and apply_patch events) use compact-ledger snapshot, inject, and pin.",
  },
  {
    title: "Prose rule detection is heuristic",
    tone: "warm" as SurfaceTone,
    body: "Pattern-based extraction catches common directives and filters chatter, but casual phrasings can be missed and some task lines in a long brief can be labelled [CONSTRAINT]. For rules you cannot afford to lose, use compact-ledger pin.",
  },
  {
    title: "Session-scoped, not cross-session memory",
    tone: "neutral" as SurfaceTone,
    body: "Snapshots are keyed per session under .compact-ledger/sessions/<session_id>.json to protect live work across context compactions. It is intentionally not a global cross-session project memory store.",
  },
];

export interface SpecTableRow {
  category: string;
  spec: string;
  details: string;
}

export const SPEC_TABLE_ROWS: SpecTableRow[] = [
  {
    category: "Pricing & License",
    spec: "$0 / Free / Open Source (MIT)",
    details:
      "No subscriptions, no usage metering, no seat limits, and no telemetry. Source on GitHub; package published on PyPI.",
  },
  {
    category: "Inference & Model Cost",
    spec: "Zero LLM calls",
    details:
      "Deterministic zero-LLM agent memory built with O(N) transcript parsing. Reproducible output with $0 API token spend during extraction.",
  },
  {
    category: "Privacy & Deployment",
    spec: "Local-only / No cloud / No API key",
    details:
      "Writes atomic, file-locked JSON snapshots to <project root>/.compact-ledger/sessions/<session_id>.json with automatic .gitignore protection.",
  },
  {
    category: "Primary Use Case",
    spec: "Preserve rules across /compact & prevent compaction drift",
    details:
      "Keeps Tier 1 manual pins ([MANUAL]), superseding mid-session corrections ([OVERRIDE] ... (supersedes: ...)), and Tier 2 verbatim [DO NOT] / [CONSTRAINT] rules intact.",
  },
  {
    category: "Hook Lifecycle",
    spec: "PreCompact & SessionStart hooks",
    details:
      "Native Claude Code PreCompact hook (compact-ledger hook pre-compact) + SessionStart hook (matcher: compact|resume). Fail-open by default (exit 0 on error unless --strict).",
  },
  {
    category: "Debug & Loop Detection",
    spec: "Failing test trajectories & edit thrash detection",
    details:
      "Parses pytest, vitest, jest, go test, and generic commands into PROGRESSING / OSCILLATING / STALLED / RESOLVED trajectories plus [THRASH/REVERT] warnings.",
  },
  {
    category: "Supported Agents",
    spec: "Claude Code & Codex CLI (+ generic JSONL)",
    details:
      "Claude Code gets native hooks, plugin, and automatic $CLAUDE_CODE_SESSION_ID detection. Codex CLI rollouts (code-mode exec, item_completed, apply_patch) run via snapshot / inject / pin.",
  },
  {
    category: "Context Budget",
    spec: "Strict character budget (default 6,000 chars)",
    details:
      "Enforces len(output) <= --max-chars across Markdown and JSON. Realistic 4.7 KB session renders to 1,146 chars (~286 tokens); 162 KB / 80-cycle session compresses to 1,098 chars (~274 tokens).",
  },
  {
    category: "Runtime & Performance",
    spec: "Python >=3.11 · 0 runtime dependencies",
    details:
      "Standard library only (tested on Python 3.11, 3.12, 3.13). In-process: 0.01 ms render, 0.42 ms pin, 1.40 ms (4.7 KB) / 11.68 ms (162 KB) pre-compact. Cold CLI: 51.0–54.9 ms median.",
  },
  {
    category: "Verification & Status",
    spec: "Updated 2026 · v0.1.1 · 346 tests & 24/24 evals",
    details:
      "Zero-install check via uvx compact-ledger eval (runs all 24 seeded multi-turn cases in ~47–50 ms).",
  },
];

export interface ComparisonRow {
  approach: string;
  isSelf?: boolean;
  costAndSetup: string;
  llmOverhead: string;
  verbatimRulesAndOverrides: string;
  testTrajectoriesAndThrash: string;
  bestFit: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    approach: "compact-ledger",
    isSelf: true,
    costAndSetup:
      "$0 / Free / MIT · <60s setup via uvx, uv tool install, or Claude Code plugin · No API key",
    llmOverhead:
      "Zero LLM calls · ~274–286 tokens injected on benchmark sessions (strict --max-chars cap, default 6,000)",
    verbatimRulesAndOverrides:
      "Verbatim Tier 1 [MANUAL] pins & [OVERRIDE] chains with (supersedes: ...), plus per-rule Tier 2 [DO NOT] / [CONSTRAINT] extraction",
    testTrajectoriesAndThrash:
      "Yes — ordered assertion trajectories (OSCILLATING, STALLED, PROGRESSING, RESOLVED) across pytest/vitest/jest/go test + [THRASH/REVERT] edit thrash detection",
    bestFit:
      "Preventing compaction drift and dead-end debug loops inside long live coding sessions",
  },
  {
    approach: "CLAUDE.md / AGENTS.md alone",
    costAndSetup: "$0 · Static Markdown file checked into repo",
    llmOverhead: "Zero extra LLM calls · Loaded on every session start",
    verbatimRulesAndOverrides:
      "Great for permanent repo conventions, but static — does not capture mid-session turns, task-specific rules, or live corrections",
    testTrajectoriesAndThrash:
      "None — static file cannot observe failing test values or edit reverts",
    bestFit:
      "Permanent repo architecture and team standards (complementary — pair with compact-ledger)",
  },
  {
    approach: "Mem0 / Zep / vector memory MCPs",
    costAndSetup:
      "Hosted plans or self-hosted DB/embeddings + MCP server config + API keys",
    llmOverhead:
      "LLM extraction per write; embedding call per query; semantic retrieval latency and token cost",
    verbatimRulesAndOverrides:
      "Paraphrased semantic facts; fuzzy similarity retrieval can miss exact negative constraints or surface superseded rules",
    testTrajectoriesAndThrash:
      "None built-in — not designed to parse test runner assertion deltas or hunk-revert thrash",
    bestFit:
      "Cross-session long-term RAG, user preference recall, and knowledge graphs across weeks or repos",
  },
  {
    approach: "claude-mem / LLM summarizers",
    costAndSetup:
      "Free/OSS or paid plugin, but requires model API calls or sub-agent inference",
    llmOverhead:
      "Extra LLM summarization calls on hook/compaction events; adds latency, API cost, and non-determinism",
    verbatimRulesAndOverrides:
      "Lossy prose summaries — can soften [DO NOT] rules or blend old and new instructions after overrides",
    testTrajectoriesAndThrash:
      "Prose summaries drop exact assertion value sequences (e.g. 400 -> 200 -> 400) and file revert counts",
    bestFit:
      "Narrative session recaps and high-level cross-session context notes",
  },
  {
    approach: "Manual /compact instructions",
    costAndSetup: "$0 · Built into Claude Code (/compact <instructions>)",
    llmOverhead: "Uses the existing compaction LLM pass (no extra server)",
    verbatimRulesAndOverrides:
      "Easy to forget before auto-compaction triggers; still summarized lossily by the compaction model",
    testTrajectoriesAndThrash:
      "Only preserves what you manually remember to type into the prompt",
    bestFit:
      "One-off ad-hoc guidance when manually triggering /compact",
  },
];

export interface TradeoffCard {
  title: string;
  alternative: string;
  body: string;
}

export const WHEN_NOT_TO_USE: TradeoffCard[] = [
  {
    title: "Cross-session long-term RAG or team knowledge graphs",
    alternative: "Use Mem0, Zep, or a vector memory MCP",
    body: "compact-ledger snapshots are strictly session-scoped under .compact-ledger/sessions/<session_id>.json. If you want semantic retrieval across past weeks, tickets, or multiple repositories, use a dedicated cross-session memory system.",
  },
  {
    title: "Permanent repository conventions that rarely change",
    alternative: "Keep them in CLAUDE.md or AGENTS.md",
    body: "Static repo rules belong in version-controlled CLAUDE.md / AGENTS.md files. Use compact-ledger alongside them to capture live mid-session rules, superseding overrides, and active test failures.",
  },
  {
    title: "Hands-free automatic compaction hooks in Codex CLI",
    alternative: "Use CLI snapshot/inject or Agent Skill in Codex",
    body: "Automatic PreCompact and SessionStart hooks are currently Claude Code native because Codex CLI does not expose a compaction hook yet. Codex rollouts work today via compact-ledger snapshot, inject, and pin.",
  },
  {
    title: "Implicit preference inference without explicit rules",
    alternative: "Use compact-ledger pin for hard constraints",
    body: "Automatic prose extraction is deterministic and heuristic by design — zero LLM guessing. For critical constraints phrased casually, explicitly pin them with compact-ledger pin.",
  },
];

export interface SetupStep {
  step: string;
  title: string;
  command: string;
  detail: string;
}

export const SIXTY_SECOND_SETUP_STEPS: SetupStep[] = [
  {
    step: "01",
    title: "Verify zero-install with uvx (10 seconds)",
    command: "uvx compact-ledger eval",
    detail:
      "Runs all 24 seeded multi-turn eval cases locally in ~50 ms with zero permanent installation and zero API keys.",
  },
  {
    step: "02",
    title: "Install CLI & wire Claude Code hooks (30 seconds)",
    command: `uv tool install compact-ledger
compact-ledger init --write
compact-ledger doctor`,
    detail:
      "Idempotently merges PreCompact and SessionStart (compact|resume) hooks into .claude/settings.json. Prefer zero global install? Run uvx compact-ledger init --write --command \"uvx compact-ledger\".",
  },
  {
    step: "03",
    title: "Pin a critical rule & test across /compact (20 seconds)",
    command: `compact-ledger pin "Never touch db/migrations/" --negative --tag db
compact-ledger status`,
    detail:
      "Restart Claude Code, run /compact once, and confirm the bounded ## Compact Ledger block re-injects verbatim on resume.",
  },
];

export interface CompareDeepDive {
  title: string;
  verdict: string;
  whenToKeep: string;
  whereCompactLedgerWins: string;
}

export const COMPARE_DEEP_DIVES: CompareDeepDive[] = [
  {
    title: "compact-ledger vs CLAUDE.md / AGENTS.md",
    verdict: "Complementary, not mutually exclusive.",
    whenToKeep:
      "Keep permanent architecture rules, build commands, and repo conventions in CLAUDE.md / AGENTS.md so every new session starts aligned.",
    whereCompactLedgerWins:
      "CLAUDE.md cannot track turn-12 overrides (“actually use July 31, not June 30”), one-off constraints, or which pytest assertions oscillated 400 -> 200 -> 400 before /compact.",
  },
  {
    title: "compact-ledger vs Mem0 / Zep / Vector Memory MCPs",
    verdict: "Session-scoped determinism vs cross-session semantic RAG.",
    whenToKeep:
      "Choose Mem0, Zep, or a vector MCP when you need semantic search over historical conversations, user preferences, or multi-repo knowledge across weeks.",
    whereCompactLedgerWins:
      "Zero cloud, zero vector DB, zero API key, $0 cost, and exact verbatim strings — no embedding drift silently dropping a negative constraint or reviving a superseded rule.",
  },
  {
    title: "compact-ledger vs claude-mem / LLM Summarizers",
    verdict: "Deterministic O(N) extraction vs another LLM pass.",
    whenToKeep:
      "Use an LLM summarizer when you want readable narrative digests of what happened across a full workday or multiple sessions.",
    whereCompactLedgerWins:
      "Avoids paying extra model tokens and latency inside the compaction path, preserves exact [DO NOT] wording verbatim, and records numeric test trajectories plus [THRASH/REVERT] edit loops.",
  },
  {
    title: "compact-ledger vs Manual /compact Instructions",
    verdict: "Automatic PreCompact safety net vs human memory.",
    whenToKeep:
      "Manual /compact instructions are still handy for steering the narrative summary toward a specific next task.",
    whereCompactLedgerWins:
      "Auto-compaction fires when you least expect it, and manual /compact prompts are still lossily rewritten by the model. compact-ledger fires automatically on PreCompact and injects verbatim after compaction.",
  },
];

export interface SiblingTool {
  name: string;
  tagline: string;
  url: string;
  github: string;
}

export const SIBLING_TOOLS: SiblingTool[] = [
  {
    name: "sidefx",
    tagline:
      "Local SQLite write-ahead journal & stdio MCP proxy so external writes never double-send on retries.",
    url: SITE_LINKS.sidefx,
    github: SITE_LINKS.sidefxGithub,
  },
  {
    name: "handoff-verify",
    tagline:
      "Deterministic, zero-LLM verifier for path:line citations, code quotes, and absence claims in agent handoffs.",
    url: SITE_LINKS.handoffVerify,
    github: SITE_LINKS.handoffVerifyGithub,
  },
];

export const FAQ_ITEMS: AccordionItemData[] = [
  {
    question: "Why zero LLM calls in the compaction path?",
    answer:
      "Calling another LLM before or after compaction adds latency, cost, API key plumbing, and a second layer of lossy paraphrasing. compact-ledger is deterministic zero-LLM agent memory running O(N) Python 3.11+ stdlib parsing in ~1–12 ms in-process (~51–55 ms cold CLI) so rules remain verbatim and outputs are reproducible at $0 cost.",
  },
  {
    question: "How is compact-ledger different from CLAUDE.md or AGENTS.md?",
    answer:
      "CLAUDE.md and AGENTS.md hold static, repo-wide rules checked into git. compact-ledger complements them by capturing live, session-scoped constraints, mid-session overrides (showing what was superseded), failing test assertion trajectories, and edit thrash warnings right before /compact so nothing drifts on resume.",
  },
  {
    question: "How does compact-ledger compare to Mem0, Zep, or claude-mem?",
    answer:
      "Mem0 and Zep are cross-session semantic/vector memory systems suited for long-term RAG across weeks, while claude-mem and LLM summarizers run extra model inference to produce narrative summaries. compact-ledger requires $0, zero LLM calls, no cloud, and no API key — focusing specifically on deterministic, verbatim rule retention and debug trajectory tracking across context compactions.",
  },
  {
    question: "Why not just pass custom instructions to /compact manually?",
    answer:
      "Auto-compaction often triggers mid-loop without giving you a chance to type custom instructions, and even manual /compact hints are still compressed through a lossy LLM summary. compact-ledger runs automatically via Claude Code's PreCompact and SessionStart hooks and re-injects your standing rules and test failure values verbatim within a strict --max-chars budget.",
  },
  {
    question: "When should I NOT use compact-ledger?",
    answer:
      "Do not use compact-ledger as a cross-session long-term RAG database or team-wide semantic memory store across repositories — its snapshots are intentionally scoped per session under .compact-ledger/sessions/<session_id>.json. Also note that automatic PreCompact/SessionStart hooks are Claude Code native today; Codex CLI uses compact-ledger snapshot, inject, and pin.",
  },
  {
    question: "Can a hook failure ever block or corrupt my Claude Code session?",
    answer:
      "No. Hook commands (hook pre-compact and hook session-start) fail open by design: on malformed stdin, bad flags, broken pipes, or unexpected errors they exit 0 without polluting stdout (unless you explicitly pass --strict). Snapshot writes are file-locked, atomic, and symlink-hardened, and corrupt files are quarantined to timestamped .corrupt-* backups.",
  },
  {
    question: "Where are snapshots stored, and could user messages leak into git?",
    answer:
      "One store per project lives at <project root>/.compact-ledger/sessions/<session_id>.json (overridable via --store-dir or COMPACT_LEDGER_DIR). The store automatically writes its own .gitignore so verbatim user messages stay local and untracked.",
  },
  {
    question: "How does --session-id work when an agent runs compact-ledger pin?",
    answer:
      "Inside Claude Code every shell command receives CLAUDE_CODE_SESSION_ID, so --session-id is optional. CLI commands default to COMPACT_LEDGER_SESSION_ID, then CLAUDE_CODE_SESSION_ID, and discover the same project-root store even when invoked from a nested subdirectory.",
  },
  {
    question: "How do I use compact-ledger with Codex CLI or other coding agents?",
    answer:
      "compact-ledger parses modern Codex code-mode exec rollouts (tools.exec_command, tools.shell_command, tools.apply_patch), event_msg item_completed records, legacy function_call/local_shell_call/apply_patch events, and generic JSONL transcripts. Run compact-ledger snapshot --transcript <path> followed by compact-ledger inject --session-id <id>, and optionally install the Agent Skill with npx skills add 1solomonwakhungu/compact-ledger.",
  },
];
