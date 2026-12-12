import type { Metadata } from "next";
import { SITE_LINKS } from "@/lib/content";
import "./globals.css";

const SITE_URL = SITE_LINKS.homepage;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "compact-ledger — Zero-LLM Agent Memory & Claude Code PreCompact Hook",
    template: "%s — compact-ledger",
  },
  description:
    "$0 MIT-licensed zero-LLM agent memory and Claude Code PreCompact / SessionStart hook. Preserve rules across /compact, prevent compaction drift, track superseding overrides, failing test trajectories, and edit thrash detection in Python 3.11+ stdlib.",
  keywords: [
    "compact-ledger",
    "Claude Code PreCompact hook",
    "preserve rules across /compact",
    "zero-LLM agent memory",
    "prevent compaction drift",
    "edit thrash detection",
    "SessionStart hook",
    "Codex CLI",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "compact-ledger",
    title:
      "compact-ledger — Zero-LLM Agent Memory & Claude Code PreCompact Hook",
    description:
      "Preserve rules across /compact, track superseding overrides, failing test trajectories, and edit thrash detection. $0 MIT open source, zero LLM calls, local-only Python 3.11+ stdlib.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "compact-ledger — Zero-LLM Agent Memory & Claude Code PreCompact Hook",
    description:
      "Deterministic PreCompact + SessionStart memory injector for Claude Code & Codex CLI. $0 MIT, zero LLM calls, 24/24 evals passing.",
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var d=document.documentElement;var p=new URLSearchParams(window.location.search);var qT=p.get('theme');var t=(qT==='dark'||qT==='light')?qT:localStorage.getItem('compact-ledger-theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}d.dataset.tonalTheme=t;d.dataset.tonalMode='pill';}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans:opsz,wght@17..18,400;17..18,500;17..18,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
