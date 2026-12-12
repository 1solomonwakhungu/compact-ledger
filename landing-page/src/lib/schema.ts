import type { AccordionItemData } from "@/components/tonal/accordion";
import { SITE_LINKS } from "@/lib/content";

export const RELEASE_DATE = "2026-12-12";

export function buildSoftwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "compact-ledger",
    alternateName: [
      "compact-ledger CLI",
      "Claude Code PreCompact hook",
      "zero-LLM agent memory",
    ],
    description:
      "Deterministic, zero-LLM PreCompact and SessionStart memory injector for AI coding agents. Preserves verbatim user rules across /compact, tracks superseding mid-session overrides, records failing test trajectories, and detects edit thrash in Python 3.11+ stdlib with zero runtime dependencies.",
    url: SITE_LINKS.homepage,
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: "AI Coding Agent Compaction Memory",
    operatingSystem: "macOS, Linux",
    softwareRequirements: "Python >= 3.11",
    softwareVersion: "0.1.1",
    dateModified: RELEASE_DATE,
    license: "https://opensource.org/licenses/MIT",
    isAccessibleForFree: true,
    codeRepository: SITE_LINKS.github,
    downloadUrl: SITE_LINKS.pypi,
    installUrl: SITE_LINKS.pypi,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
    author: {
      "@type": "Person",
      name: "Solomon Wakhungu",
      url: SITE_LINKS.harlo,
    },
    publisher: {
      "@type": "Organization",
      name: "harlo.dev",
      url: SITE_LINKS.harlo,
    },
    sameAs: [SITE_LINKS.github, SITE_LINKS.pypi, SITE_LINKS.harlo],
    featureList: [
      "Preserve rules across /compact verbatim with 4-tier priority budgeting",
      "Native Claude Code PreCompact hook and SessionStart (compact|resume) hook",
      "Zero LLM calls, local-only JSON storage, no cloud, no API key",
      "Superseding mid-session override tracking with (supersedes: ...) provenance",
      "Structured failing test trajectories for pytest, vitest, jest, go test, and generic commands",
      "Edit thrash detection ([THRASH/REVERT]) for hunk reverts and stalled loops",
      "Strict --max-chars character budget enforcement (default 6,000 chars)",
      "Codex CLI rollout and generic JSONL transcript parsing via CLI",
      "Fail-open hook execution (exit 0 on error unless --strict)",
    ],
  };
}

export function buildFaqPageJsonLd(items: AccordionItemData[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildCompareBreadcrumbJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "compact-ledger",
        item: SITE_LINKS.homepage,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Compare Alternatives",
        item: `${SITE_LINKS.homepage}/compare`,
      },
    ],
  };
}
