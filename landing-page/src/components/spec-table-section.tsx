import { SurfaceTile } from "@/components/tonal/surface-tile";
import { TonalChip } from "@/components/tonal/chip";
import { SPEC_TABLE_ROWS } from "@/lib/content";

export function SpecTableSection() {
  return (
    <section id="specs" className="scroll-mt-24 flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-3xl">
          <TonalChip tone="blue" className="mb-3">
            Specifications &amp; Pricing · Updated 2026
          </TonalChip>
          <h2 className="t-headline text-[28px] sm:text-[36px] mb-2">
            Zero-LLM agent memory to preserve rules across /compact.
          </h2>
          <p className="t-body text-[15px] sm:text-[16px]">
            <strong>compact-ledger</strong> is a $0, MIT-licensed{" "}
            <strong>Claude Code PreCompact hook</strong> and CLI tool built to{" "}
            <strong>prevent compaction drift</strong> with deterministic rule
            pinning, superseding override tracking, failing test trajectories,
            and <strong>edit thrash detection</strong> — local-only, no cloud,
            and no API key.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full bg-[var(--t-surface-mint)] text-[var(--t-chip-mint-fg,#137333)] px-4 py-2 text-[12.5px] font-medium self-start md:self-auto shrink-0">
          <span>$0 · MIT License · Zero LLM calls</span>
        </div>
      </div>

      <SurfaceTile
        tone="white"
        bordered
        padding="none"
        className="overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[13.5px]">
            <caption className="sr-only">
              compact-ledger technical specifications, pricing, hooks, supported
              agents, and verified 2026 performance benchmarks
            </caption>
            <thead>
              <tr className="bg-[var(--t-surface)] border-b border-[var(--t-border-subtle)] text-[11.5px] uppercase tracking-wider text-[var(--t-ink-muted)]">
                <th scope="col" className="py-3.5 pl-6 pr-4 font-medium w-48">
                  Specification
                </th>
                <th scope="col" className="py-3.5 px-4 font-medium w-72">
                  Value
                </th>
                <th scope="col" className="py-3.5 pl-4 pr-6 font-medium">
                  Verified Details
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--t-border-subtle)]">
              {SPEC_TABLE_ROWS.map((row) => (
                <tr
                  key={row.category}
                  className="hover:bg-[var(--t-surface)]/70 transition-colors"
                >
                  <th
                    scope="row"
                    className="py-3.5 pl-6 pr-4 align-top font-medium text-[var(--t-ink)] whitespace-nowrap"
                  >
                    {row.category}
                  </th>
                  <td className="py-3.5 px-4 align-top font-mono text-[12.5px] font-semibold text-[var(--t-blue)]">
                    {row.spec}
                  </td>
                  <td className="py-3.5 pl-4 pr-6 align-top text-[var(--t-ink-secondary)] leading-[1.55]">
                    {row.details}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SurfaceTile>
    </section>
  );
}
