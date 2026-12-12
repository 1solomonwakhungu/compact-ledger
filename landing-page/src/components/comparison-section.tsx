import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SurfaceTile } from "@/components/tonal/surface-tile";
import { TonalChip } from "@/components/tonal/chip";
import { CopyButton } from "@/components/copy-button";
import {
  COMPARISON_ROWS,
  SITE_LINKS,
  SIXTY_SECOND_SETUP_STEPS,
  WHEN_NOT_TO_USE,
} from "@/lib/content";

export function ComparisonSection({
  showFullPageLink = true,
}: {
  showFullPageLink?: boolean;
}) {
  return (
    <section id="compare" className="scroll-mt-24 flex flex-col gap-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-3xl">
          <TonalChip tone="warm" className="mb-3">
            Honest Comparison · 2026
          </TonalChip>
          <h2 className="t-headline text-[28px] sm:text-[36px] mb-2">
            compact-ledger vs CLAUDE.md, Mem0, Zep, claude-mem &amp; manual
            /compact.
          </h2>
          <p className="t-body text-[15px] sm:text-[16px]">
            Different memory layers solve different problems. Static instruction
            files, cross-session vector RAG, LLM summarizers, and deterministic
            PreCompact ledgers each have clear strengths and real trade-offs.
          </p>
        </div>

        {showFullPageLink && (
          <Link
            href={SITE_LINKS.compare}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--t-surface)] hover:bg-[var(--t-surface-muted)] border border-[var(--t-border-subtle)] px-4 py-2 text-[13px] font-medium text-[var(--t-ink)] transition-colors self-start md:self-auto shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--t-blue)]"
          >
            <span>Full comparison guide</span>
            <ArrowRight className="h-3.5 w-3.5 text-[var(--t-ink-muted)]" />
          </Link>
        )}
      </div>

      {/* Plain SSR Comparison Table */}
      <SurfaceTile
        tone="white"
        bordered
        padding="none"
        className="overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13px]">
            <caption className="sr-only">
              Comparison of compact-ledger against CLAUDE.md / AGENTS.md, Mem0 /
              Zep vector memory MCPs, claude-mem / LLM summarizers, and manual
              /compact instructions
            </caption>
            <thead>
              <tr className="bg-[var(--t-surface)] border-b border-[var(--t-border-subtle)] text-[11.5px] uppercase tracking-wider text-[var(--t-ink-muted)]">
                <th scope="col" className="py-3.5 pl-6 pr-3 font-medium min-w-[170px]">
                  Tool / Approach
                </th>
                <th scope="col" className="py-3.5 px-3 font-medium min-w-[175px]">
                  Cost &amp; Setup
                </th>
                <th scope="col" className="py-3.5 px-3 font-medium min-w-[180px]">
                  LLM Overhead
                </th>
                <th scope="col" className="py-3.5 px-3 font-medium min-w-[210px]">
                  Verbatim Rules &amp; Overrides
                </th>
                <th scope="col" className="py-3.5 px-3 font-medium min-w-[210px]">
                  Test Trajectories &amp; Edit Thrash
                </th>
                <th scope="col" className="py-3.5 pl-3 pr-6 font-medium min-w-[180px]">
                  Best Fit
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--t-border-subtle)]">
              {COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.approach}
                  className={
                    row.isSelf
                      ? "bg-[var(--t-surface-sky)]/55"
                      : "hover:bg-[var(--t-surface)]/70 transition-colors"
                  }
                >
                  <th
                    scope="row"
                    className="py-4 pl-6 pr-3 align-top font-medium text-[var(--t-ink)]"
                  >
                    <div className="flex flex-col gap-1">
                      <span
                        className={
                          row.isSelf
                            ? "font-mono text-[13.5px] font-semibold text-[var(--t-blue)]"
                            : "text-[13.5px] font-semibold text-[var(--t-ink)]"
                        }
                      >
                        {row.approach}
                      </span>
                      {row.isSelf && (
                        <span className="inline-flex w-fit rounded-full bg-[var(--t-blue-tint)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--t-blue-hover)]">
                          Zero-LLM · Local-only
                        </span>
                      )}
                    </div>
                  </th>
                  <td className="py-4 px-3 align-top text-[var(--t-ink-secondary)] leading-[1.55]">
                    {row.costAndSetup}
                  </td>
                  <td className="py-4 px-3 align-top text-[var(--t-ink-secondary)] leading-[1.55]">
                    {row.llmOverhead}
                  </td>
                  <td className="py-4 px-3 align-top text-[var(--t-ink-secondary)] leading-[1.55]">
                    {row.verbatimRulesAndOverrides}
                  </td>
                  <td className="py-4 px-3 align-top text-[var(--t-ink-secondary)] leading-[1.55]">
                    {row.testTrajectoriesAndThrash}
                  </td>
                  <td className="py-4 pl-3 pr-6 align-top text-[var(--t-ink-secondary)] leading-[1.55]">
                    {row.bestFit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SurfaceTile>

      {/* Honest Trade-offs: When NOT to use compact-ledger */}
      <SurfaceTile
        tone="warm"
        bordered
        padding="md"
        className="flex flex-col gap-5"
      >
        <div className="max-w-3xl">
          <TonalChip tone="warning" className="mb-2.5">
            Honest Trade-Offs
          </TonalChip>
          <h3 className="t-headline text-[22px] sm:text-[26px] mb-1.5">
            When NOT to use compact-ledger
          </h3>
          <p className="t-body text-[14.5px]">
            <strong>compact-ledger</strong> is intentionally narrow:
            session-scoped, deterministic compaction memory. Reach for another
            tool when your problem is outside that boundary.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {WHEN_NOT_TO_USE.map((item) => (
            <div
              key={item.title}
              className="rounded-[18px] bg-[var(--t-elevated)] border border-[var(--t-border-subtle)] p-4 flex flex-col gap-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-medium text-[15px] text-[var(--t-ink)]">
                  {item.title}
                </h4>
              </div>
              <div className="text-[12px] font-mono text-[var(--t-blue)]">
                Better fit: {item.alternative}
              </div>
              <p className="text-[13.5px] leading-[1.55] text-[var(--t-ink-secondary)]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </SurfaceTile>

      {/* 60-Second Setup */}
      <SurfaceTile
        tone="cool"
        bordered
        padding="md"
        className="flex flex-col gap-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="max-w-2xl">
            <TonalChip tone="mint" className="mb-2.5">
              60-Second Setup
            </TonalChip>
            <h3 className="t-headline text-[22px] sm:text-[26px] mb-1.5">
              Try with uvx or wire Claude Code hooks in under a minute.
            </h3>
            <p className="t-body text-[14.5px]">
              No API keys, no Docker containers, no database server — just
              Python 3.11+ stdlib.
            </p>
          </div>
          <CopyButton
            text={`uv tool install compact-ledger\ncompact-ledger init --write\ncompact-ledger doctor`}
            label="Copy install steps"
            compact
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {SIXTY_SECOND_SETUP_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-[18px] bg-[var(--t-elevated)] border border-[var(--t-border-subtle)] p-4 flex flex-col justify-between gap-3"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--t-blue-tint)] font-mono text-[11.5px] font-semibold text-[var(--t-blue-hover)]">
                    {item.step}
                  </span>
                  <h4 className="font-medium text-[14.5px] text-[var(--t-ink)]">
                    {item.title}
                  </h4>
                </div>
                <pre className="rounded-[12px] bg-[var(--t-surface)] border border-[var(--t-border-subtle)] px-3 py-2.5 overflow-x-auto font-mono text-[12px] leading-[1.55] text-[var(--t-ink)]">
                  <code>{item.command}</code>
                </pre>
              </div>
              <p className="text-[12.5px] leading-[1.55] text-[var(--t-ink-secondary)]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </SurfaceTile>
    </section>
  );
}
