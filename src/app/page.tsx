import type { Metadata } from "next";
import { ClaudeCredential } from "@/components/ClaudeCredential";
import Hero from "@/components/Hero";
import ProofStrip from "@/components/ProofStrip";
import GuardrailChallenge from "@/components/GuardrailChallenge";
import DeliveryEvidence from "@/components/DeliveryEvidence";
import FlagshipCaseStudies from "@/components/FlagshipCaseStudies";
import About from "@/components/About";
import Services from "@/components/Services";
import AgentEngineering from "@/components/AgentEngineering";
import AgentRuntime from "@/components/AgentRuntime";
import Projects from "@/components/Projects";
import Blog, { type PostSummary } from "@/components/Blog";
import { listArticleMeta, type ArticleMeta } from "@/lib/content";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWidgets from "@/components/FloatingWidgets";

// Page-scoped, NOT layout-scoped. In the root layout these inherit into every
// route in the app, which is how /resume ended up canonicalising itself to the
// homepage AND claiming an Arabic twin it does not have. Only "/" has a
// translation, so only "/" declares one. /ar declares the mirror image, and
// hreflang is discarded unless the pair is reciprocal.
export const metadata: Metadata = {
    alternates: {
        canonical: "/",
        languages: {
            en: "/",
            ar: "/ar",
            "x-default": "/",
        },
    },
};

// Frontmatter only — the homepage never receives article HTML. See Blog.tsx.
function toSummary(a: ArticleMeta): PostSummary {
    const { slug, title, excerpt, readTime, displayDate, tags, accentColor } = a;
    return { slug, title, excerpt, readTime, displayDate, tags, accentColor };
}

export default function Home() {
    const posts = {
        en: listArticleMeta("en").map(toSummary),
        ar: listArticleMeta("ar").map(toSummary),
    };
    return (
        // 100dvh, not 100vh — avoids the iOS Safari toolbar layout jump.
        <div className="portfolio-home min-h-[100dvh] bg-background">
            {/* Ambient substrate: two fixed, pointer-events-none paint layers —
                a masked cyan hairline grid, and an edge vignette that gives the
                flat carbon base a centre of gravity. Both are token-driven, so
                they retint with the theme instead of being pinned to a literal
                hex the way the previous #080808 grid was. */}
            <div
                className="command-field pointer-events-none fixed inset-0 -z-10 h-full w-full"
                aria-hidden="true"
            />
            <div
                className="command-vignette pointer-events-none fixed inset-0 -z-10 h-full w-full"
                aria-hidden="true"
            />

            {/* Shortened 2026-12-24: 21 sections became 13. The deep agent sections
                live on /how-i-build-agents, the full project list and hackathons
                on /projects, and track 3 on /marketing. AudiencePaths, OpenSource
                and Discord left the page; their components remain in
                src/components. Old #hash links forward: see AnchorSettle.tsx. */}
            <Hero />
            {/* Every cell links to the artefact that verifies it: src/lib/evidence.ts. */}
            <ProofStrip />
            {/* Proof the visitor operates: the backend's own rules, in the browser. */}
            <GuardrailChallenge />
            <FlagshipCaseStudies />
            <DeliveryEvidence />
            {/* Holds #engagements, the hero's primary button target. */}
            <Services />
            <AgentEngineering />
            <AgentRuntime />
            <Projects compact />
            <About />
            <section aria-label="Completed courses and certificates" className="container mx-auto px-6 py-10">
                <ClaudeCredential />
            </section>
            <Blog posts={posts} />
            <Contact />
            <Footer />
            <FloatingWidgets />
        </div>
    );
}
