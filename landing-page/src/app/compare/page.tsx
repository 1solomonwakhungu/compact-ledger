import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { ComparisonSection } from "@/components/comparison-section";
import { SpecTableSection } from "@/components/spec-table-section";
import { SurfaceTile } from "@/components/tonal/surface-tile";
import { TonalChip } from "@/components/tonal/chip";
import {
  COMPARE_DEEP_DIVES,
  FAQ_ITEMS,
  SIBLING_TOOLS,
  SITE_LINKS,
} from "@/lib/content";
import {
  buildCompareBreadcrumbJsonLd,
  buildFaqPageJsonLd,
  buildSoftwareApplicationJsonLd,
} from "@/lib/schema";

export const metadata: Metadata = {
  title:
    "Compare compact-ledger vs CLAUDE.md, Mem0, Zep, claude-mem & /compact (2026)",
  description:
    "Honest 2026 comparison of compact-ledger ($0 MIT, zero LLM calls, Claude Code PreCompact hook) against CLAUDE.md / AGENTS.md, Mem0, Zep, claude-mem, and manual /compact instructions — including when NOT to use compact-ledger.",
  alternates: {
    canonical: "/compare",
  },
  openGraph: {
    type: "article",
    url: `${SITE_LINKS.homepage}/compare`,
    siteName: "compact-ledger",
    title:
      "compact-ledger vs CLAUDE.md, Mem0, Zep, claude-mem & manual /compact (2026)",
    description:
      "Side-by-side comparison of cost, LLM token overhead, verbatim rule retention, failing-test trajectories, edit thrash detection, and honest trade-offs.",
  },
};

export default function ComparePage() {
  const softwareJsonLd = buildSoftwareApplicationJsonLd();
  const breadcrumbJsonLd = buildCompareBreadcrumbJsonLd();

  return (
    <div className="min-h-screen bg-[var(--t-bg)] text-[var(--t-ink)] flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <header className="sticky top-0 z-40 bg-[var(--t-bg)]/90 backdrop-blur-md border-b border-[var(--t-border-subtle)]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-[16px] sm:text-[17px] font-medium tracking-[-0.02em] text-[var(--t-ink)] shrink-0 rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--t-blue)]"
            >
              <BrandMark className="h-7 w-7 shrink-0" />
              <span>compact-ledger</span>
            </Link>
            <span
              aria-hidden="true"
              className="hidden sm:inline text-[var(--t-border)]"
            >
              /
            </span>
            <span className="hidden sm:inline text-[13px] text-[var(--t-ink-muted)]">
              Compare
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--t-surface)] hover:bg-[var(--t-surface-muted)] border border-[var(--t-border-subtle)] px-3.5 h-8 sm:h-9 text-[12.5px] font-medium text-[var(--t-ink)] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[var(--t-ink-muted)]" />
              <span>Overview</span>
            </Link>
            <a
              href={SITE_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--t-surface)] hover:bg-[var(--t-surface-muted)] border border-[var(--t-border-subtle)] px-3.5 h-8 sm:h-9 text-[12.5px] font-medium text-[var(--t-ink)] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--t-ink-muted)]" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-6xl px-5 sm:px-8 pt-12 sm:pt-16 pb-20 flex flex-col gap-16 sm:gap-20">
        <section className="max-w-3xl flex flex-col gap-4">
          <TonalChip tone="blue" className="w-fit">
            2026 Comparison Guide · $0 MIT · Zero LLM Calls
          </TonalChip>
          <h1 className="t-display text-[34px] sm:text-[48px]">
            How compact-ledger compares to CLAUDE.md, Mem0, Zep, claude-mem, and
            manual /compact.
          </h1>
          <p className="t-body text-[16px] sm:text-[17.5px] text-[var(--t-ink-muted)]">
            An honest architectural breakdown of{" "}
            <strong>zero-LLM agent memory</strong> for preserving rules across{" "}
            <code className="font-mono text-[0.9em] text-[var(--t-ink)]">
              /compact
            </code>{" "}
            — including cost, token overhead, verbatim rule retention, failing
            test trajectories, edit thrash detection, and when another tool is a
            better fit.
          </p>
        </section>

        <ComparisonSection showFullPageLink={false} />

        {/* Per-Alternative Deep Dives */}
        <section aria-labelledby="head-to-head-heading" className="flex flex-col gap-6">
          <div className="max-w-2xl">
            <TonalChip tone="neutral" className="mb-3">
              Head-to-Head Breakdown
            </TonalChip>
            <h2
              id="head-to-head-heading"
              className="t-headline text-[28px] sm:text-[34px]"
            >
              Choosing the right memory layer for your workflow.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {COMPARE_DEEP_DIVES.map((item) => (
              <SurfaceTile
                key={item.title}
                tone="white"
                bordered
                padding="md"
                className="flex flex-col gap-3.5"
              >
                <div>
                  <h3 className="t-headline text-[19px] mb-1">{item.title}</h3>
                  <p className="text-[13px] font-medium text-[var(--t-blue)]">
                    {item.verdict}
                  </p>
                </div>
                <div className="text-[13.5px] leading-[1.58] text-[var(--t-ink-secondary)]">
                  <strong className="font-medium text-[var(--t-ink)]">
                    Keep the alternative when:
                  </strong>{" "}
                  {item.whenToKeep}
                </div>
                <div className="text-[13.5px] leading-[1.58] text-[var(--t-ink-secondary)] pt-2 border-t border-[var(--t-border-subtle)]">
                  <strong className="font-medium text-[var(--t-ink)]">
                    Where compact-ledger wins:
                  </strong>{" "}
                  {item.whereCompactLedgerWins}
                </div>
              </SurfaceTile>
            ))}
          </div>
        </section>

        {/* Core Specifications Table */}
        <SpecTableSection />

        {/* Plain Visible SSR FAQ */}
        <section aria-labelledby="compare-faq-heading" className="flex flex-col gap-6">
          <div className="max-w-2xl">
            <TonalChip tone="mint" className="mb-3">
              Frequently Asked Questions
            </TonalChip>
            <h2
              id="compare-faq-heading"
              className="t-headline text-[28px] sm:text-[34px]"
            >
              Common questions on compaction memory and trade-offs.
            </h2>
          </div>

          <SurfaceTile tone="white" bordered padding="md">
            <dl className="divide-y divide-[var(--t-border-subtle)]">
              {FAQ_ITEMS.map((item) => (
                <div key={item.question} className="py-5 first:pt-1 last:pb-1">
                  <dt className="text-[16px] font-medium text-[var(--t-ink)] mb-2">
                    {item.question}
                  </dt>
                  <dd className="text-[14.5px] leading-[1.6] text-[var(--t-ink-secondary)] max-w-3xl">
                    {item.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </SurfaceTile>
        </section>
      </main>

      <footer className="border-t border-[var(--t-border-subtle)] mt-auto">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-9 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[var(--t-ink-muted)]">
          <div className="flex items-center gap-2.5">
            <BrandMark />
            <span className="font-medium text-[var(--t-ink)]">
              compact-ledger
            </span>
            <span>· MIT License · Updated 2026</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/" className="hover:text-[var(--t-ink)] transition-colors">
              Home
            </Link>
            <a
              href={SITE_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--t-ink)] transition-colors"
            >
              GitHub
            </a>
            <a
              href={SITE_LINKS.pypi}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--t-ink)] transition-colors"
            >
              PyPI
            </a>
            {SIBLING_TOOLS.map((tool) => (
              <a
                key={tool.name}
                href={tool.url}
                className="hover:text-[var(--t-ink)] transition-colors"
              >
                {tool.name}
              </a>
            ))}
            <a
              href={SITE_LINKS.harlo}
              className="hover:text-[var(--t-ink)] transition-colors"
            >
              harlo.dev
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
