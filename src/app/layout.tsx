import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LocaleProvider } from "@/context/LocaleContext";
import { KeyboardShortcutsProvider } from "@/components/KeyboardShortcutsProvider";
import ShortcutsDialog from "@/components/ShortcutsDialog";
import ScrollProgress from "@/components/ScrollProgress";
import AnchorSettle from "@/components/AnchorSettle";
import { BASE_URL, PERSON_ID } from "@/lib/seo";
import { credentialJsonLd } from "@/lib/credentials";

// Body/UI: Inter stays for small-size readability.
// Font files live in src/fonts, not next/font/google: that fetches from Google
// on every build, and a bad response failed two CI builds on 2026-12-24.
// The const name becomes the CSS family name; globals.css relies on "inter".
const inter = localFont({
    src: "../fonts/inter-latin.woff2",
    weight: "100 900",
    variable: "--font-inter",
});
// Display: Space Grotesk carries the headlines. Pairing a display face with
// Inter avoids the "Inter everywhere" flatness while adding zero risk.
const spaceGrotesk = localFont({
    src: "../fonts/space-grotesk-latin.woff2",
    weight: "500 700",
    variable: "--font-display",
});
const jetbrainsMono = localFont({
    src: "../fonts/jetbrains-mono-latin.woff2",
    weight: "100 800",
    variable: "--font-mono",
});
// Arabic. Declared at the ROOT, not on /ar, because <Navbar />, ShortcutsDialog
// and BootSequence render here as siblings of <main> — a font variable scoped
// to the /ar wrapper never reaches them, so Arabic nav labels fell back to
// Inter while the body rendered in Cairo.
//
// `preload: false` is the whole trick: Next still self-hosts the font and emits
// the @font-face rule, but adds no <link rel="preload">, so English visitors
// never fetch it. It replaces a render-blocking @import in globals.css that
// pulled six Arabic font files from two third-party origins for everyone.
//
// Latin is in the subset so mixed strings ("OpenAI Agents SDK", "Kubernetes")
// stay in one family instead of falling back mid-sentence.
//
// Two files, joined as --font-arabic in globals.css with Arabic first. The
// Arabic one has no Arial fallback, or Arial would take the Arabic letters.
const cairoArabic = localFont({
    src: "../fonts/cairo-arabic.woff2",
    weight: "200 1000",
    variable: "--font-cairo-arabic",
    preload: false,
    adjustFontFallback: false,
    declarations: [
        {
            prop: "unicode-range",
            value: "U+0600-06FF, U+0750-077F, U+0870-0891, U+0897-08E1, U+08E3-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FE74, U+FE76-FEFC",
        },
    ],
});
const cairoLatin = localFont({
    src: "../fonts/cairo-latin.woff2",
    weight: "200 1000",
    variable: "--font-cairo-latin",
    preload: false,
});

export const metadata: Metadata = {
    metadataBase: new URL(BASE_URL),
    // "System Engineer", not "Developer". The distinction is the whole
    // positioning: a developer writes the agent; a systems engineer is
    // accountable for whether it can be trusted in production — which is what
    // the orchestration, guardrail and eval layers in this repo exist for.
    title: "Asadullah Shafique — Agentic AI System Engineer",
    // Names the substrate, not the aspiration. Every claim here is one the
    // repo can demonstrate on request: the Agents SDK orchestrator lives in
    // backend/orchestration/, the MCP server is mounted at /mcp/server, and
    // the constitution in backend/constitution/ is enforced as SDK guardrails.
    description:
          "Asadullah Shafique, Agentic AI System Engineer seeking Forward Deployed Engineer roles in the UAE. Business workflows, OpenAI Agents SDK, MCP, and offline agent evaluation.",
    keywords: [
          "Asadullah Shafique",
          "Agentic AI",
          "Agentic AI System Engineer",
          "Full Stack",
          "TypeScript",
          "Python",
          "FastAPI",
          "MCP",
          "AI Agents",
        ],
    authors: [{ name: "Asadullah Shafique" }],
    // NOTE: `alternates` is deliberately NOT here. Metadata inherits into every
    // segment, and no other route overrides it, so a canonical/hreflang block
    // at this level is claimed by all ~14 routes. Putting `languages` here made
    // /resume, /videos, /login and the rest each advertise an Arabic twin at
    // /ar that /ar does not reciprocate — Search Console reports that as
    // "no return tag" and discards the annotation. It lives on the page that
    // actually has a translation: see src/app/page.tsx and src/app/ar/page.tsx.
    robots: { index: true, follow: true },
    icons: {
          icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
          shortcut: "/favicon.svg",
    },
    openGraph: {
          title: "Asadullah Shafique — Agentic AI System Engineer",
          description:
                  "Governed agentic AI for regulated workflows: deterministic guardrails, auditable runs, humans in control. Pakistan · UAE.",
          type: "website",
          url: BASE_URL,
          siteName: "Asadullah Shafique Portfolio",
          locale: "en_US",
          alternateLocale: ["ar_AR"],
    },
    twitter: {
          card: "summary_large_image",
          title: "Asadullah Shafique — Agentic AI System Engineer",
          description:
                  "Governed agentic AI for regulated workflows: deterministic guardrails, auditable runs, humans in control. Pakistan · UAE.",
    },
};

/**
 * The entity definition Google and the AI answer engines read to decide what
 * this person is "known for". Two rules govern what may go in here.
 *
 * 1. `sameAs` lists ONLY profiles this site already links somewhere else
 *    (About, Footer, resume). sameAs exists for entity
 *    consolidation; an unreachable or invented profile weakens the graph
 *    rather than strengthening it, and would be a new claim besides.
 * 2. `knowsAbout` is phrased as what people actually search for, not as a
 *    dependency list. Every entry must be demonstrable in this repo per
 *    CLAUDE.md §0 — the constitution is in backend/constitution/, the real
 *    MCP server at /mcp/server, the SDK orchestrator in backend/orchestration/,
 *    and the bilingual/RTL system is the /ar route.
 *
 * Two properties below were added at the owner's explicit direction after the
 * trade-offs were raised. Recorded here so the decision is not silently
 * re-litigated:
 *   - `worksFor` names a business unrelated to the agentic-AI positioning.
 *     It is true, and truth is the higher bar; it does broaden the entity.
 *   - `knowsLanguage` asserts the PERSON reads these, which is a separate
 *     claim from the site shipping an Arabic locale. Owner-confirmed.
 *
 * No aggregateRating is published because no verified rated reviews are recorded.
 *
 * `alternateName` here coexists with `alternateName: "أسد الله شافق"` on the
 * same @id in src/app/ar/layout.tsx. Multiple alternateName values are valid
 * schema.org, so these merge rather than conflict.
 *
 * IDENTITY STRING — reconciled 2026-09-10. `jobTitle`, `alternateName`, the
 * document title, openGraph and twitter all read one string, set to "Agentic AI
 * System Engineer" on 2026-11-14. They previously disagreed three ways ("Agentic AI
 * Developer", "Agentic AI & Automation Engineer", "Agentic AI Developer"), and entity
 * search rewards ONE string everywhere. The off-site half of that pass is NOT
 * done: LinkedIn, GitHub and Medium still carry the old titles, and the
 * consolidation only pays off once they match.
 */
const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Asadullah Shafique",
    alternateName: "Asadullah Shafique — Agentic AI System Engineer",
    url: BASE_URL,
    image: `${BASE_URL}/opengraph-image`,
    jobTitle: "Agentic AI System Engineer",
    description:
          "Agentic AI System Engineer seeking Forward Deployed Engineer roles in the UAE. Work includes business software, OpenAI Agents SDK and MCP integration, and offline agent evaluation.",
    sameAs: [
          "https://github.com/asadullah48",
          "https://www.linkedin.com/in/asadullah-shafique-a00679325/",
          "https://x.com/texcotembroide1",
          "https://medium.com/@texcotembroiderysourcinghouse",
          "https://facebook.com/asadullahshafique",
          "https://instagram.com/shafiqueasadullah",
        ],
    // Issued credentials only; see src/lib/credentials.ts.
    hasCredential: credentialJsonLd(BASE_URL),
    knowsAbout: [
          "Agentic AI Development",
          "AI Agent Automation",
          "Multi-Agent Orchestration",
          "Model Context Protocol (MCP)",
          "OpenAI Agents SDK",
          "LangGraph",
          "LangChain",
          "Constitutional AI",
          "AI Guardrails",
          "Cloud-Native AI Deployment",
          "Kubernetes",
          "FastAPI",
          "Next.js",
          "TypeScript",
          "Python",
          "Bilingual & RTL AI Systems",
        ],
    areaServed: [
          "United States",
          "United Kingdom",
          "European Union",
          "United Arab Emirates",
          "Saudi Arabia",
          "Pakistan",
        ],
    worksFor: {
          "@type": "Organization",
          name: "Texcot Embroidery Sourcing House",
        },
    knowsLanguage: ["en", "ar", "ur"],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
          <html lang="en" suppressHydrationWarning className="scroll-smooth">
                <body
                          className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${cairoArabic.variable} ${cairoLatin.variable} font-sans antialiased`}
                          suppressHydrationWarning
                        >
                        <ThemeProvider
                                    attribute="class"
                                    defaultTheme="dark"
                                    enableSystem
                                    disableTransitionOnChange
                        >
                        <script
                                    type="application/ld+json"
                                    dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
                        />
                              <LocaleProvider><KeyboardShortcutsProvider>
                                    <a
                                          href="#main-content"
                                          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-toast focus:bg-primary focus:text-primary-foreground focus:px-4 focus:py-2 focus:rounded-md focus:font-medium"
                                    >
                                          Skip to content
                                    </a>
                                    <ScrollProgress />
                                    <AnchorSettle />
                                    <Navbar />
                                    <main id="main-content">{children}</main>
                                    <ShortcutsDialog />
                                    {/* Site-wide film grain. Fixed + pointer-events-none, so it
                                        never intercepts clicks; breaks up gradient banding on
                                        large carbon surfaces. */}
                                    <div className="grain-overlay" aria-hidden="true" />

                              </KeyboardShortcutsProvider></LocaleProvider>
                        </ThemeProvider>
                  </body>
          </html>
    );
}


