import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OG_IMAGE } from "@/lib/article-seo";
import { BASE_URL } from "@/lib/seo";

const TITLE = "Resume | Asadullah Shafique";
const DESCRIPTION =
  "Agentic AI System Engineer. I build multi-agent systems with orchestration, guardrails and tests. My reference projects use synthetic data.";

// page.tsx here is "use client", so route metadata can't live there directly
// -- a layout carries it instead (standard Next.js pattern). Unlike the
// other legacy routes, /resume is in sitemap.ts (priority 0.8) -- it's the
// real CV, not scaffolding -- so it gets unique, indexable metadata instead
// of noindex. Copy matches the page's own role line and positioning line
// (resume/page.tsx:388-394), not invented.
// Own canonical + openGraph: without them /resume inherited the homepage's
// og:url and og:title from the root layout.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/resume" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "profile",
    url: `${BASE_URL}/resume`,
    images: [OG_IMAGE],
  },
};

export default function ResumeLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
