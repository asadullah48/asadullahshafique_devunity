"use client";

import React from "react";
import { CREDENTIALS } from "@/lib/credentials";
import { Reveal } from "@/components/Reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import {
  FileDown,
  MapPin,
  Phone,
  Mail,
  Github,
  Linkedin,
  Globe,
  Trophy,
  Briefcase,
  GraduationCap,
  Code2,
  ArrowLeft,
  Award,
  ExternalLink,
} from "lucide-react";

/**
 * Agentic AI Mastery Matrix — the SAME twelve competencies rendered by
 * Skills.tsx and tabulated in README.md. Three surfaces, one set of claims.
 * If a row changes, it changes in all three, or a reader who checks two of
 * them catches us disagreeing with ourselves.
 *
 * Every row carries `evidence`: a path that demonstrates it. A competency
 * that cannot cite one does not belong on a résumé either — twelve rows
 * that survive an audit beat twenty that do not.
 *
 * `ar` rides along because Gulf clients read this page and there is no
 * /ar/resume route. A footnote that cannot drift beats a second page that
 * silently will.
 */
const mastery = [
  {
    category: "Agentic Orchestration",
    ar: "تنسيق الوكلاء",
    items: [
      { name: "Engineering Multi-Agent Ecosystem Design (MAS)", evidence: "backend/orchestration/" },
      { name: "Designing Graph-Based Agent Workflows", evidence: "LangGraph · Plan-Act-Verify" },
      { name: "Implementing Agentic Coding & SDLC Standardization", evidence: "CLAUDE.md · spec-first" },
    ],
  },
  {
    category: "Connectivity & Protocols",
    ar: "الاتصال والبروتوكولات",
    items: [
      { name: "Engineering MCP Interoperability Layers", evidence: "/mcp/server · FastMCP" },
      { name: "Standardizing Read-Only Agent Tool Contracts", evidence: "6 tools, read-only" },
      { name: "Architecting Provider-Agnostic Fallback Ladders", evidence: "SDK → LangGraph → static" },
    ],
  },
  {
    category: "Enterprise & Scale",
    ar: "المؤسسات والتوسّع",
    items: [
      { name: "Engineering Domain-Specific Intelligence (Finance)", evidence: "FinAgent-Nexus · 94 tests" },
      { name: "Architecting Domain-Specific ERP Intelligence (Textile)", evidence: "CMT · live" },
      { name: "Implementing Cloud-Native Scale-Out", evidence: "k8s/ · 11 manifests" },
    ],
  },
  {
    category: "Reliability & Safety",
    ar: "الموثوقية والأمان",
    items: [
      { name: "Implementing Deterministic Guardrails", evidence: "constitution/ · 4-of-4 blocked" },
      { name: "Designing Feedback-Driven Evaluation Loops", evidence: "evals/ · 3 suites" },
      { name: "Engineering Context Integrity & Trace Auditability", evidence: "orchestration/context.py" },
    ],
  },
];

/**
 * Flagship projects. Every impact line is transcribed from the project's own
 * verified figures — never rounded up, never invented. A résumé metric a
 * reader cannot reproduce is worth less than no metric at all, because the
 * one they check is the one they remember.
 */
const flagship = [
  {
    name: "FinAgent-Nexus",
    tagline: "Multi-agent financial compliance",
    impact:
      "Three specialists on a fixed Plan-Act-Verify state machine; no graph edge lets a draft approve itself. Settles 8 of 14 compliance principles by arithmetic, in under 2 ms with zero model calls. 94 tests pass with no API key and no network.",
    href: "https://github.com/asadullah48/finagent-nexus",
    demo: "https://finagent-nexus.vercel.app",
    stack: ["LangGraph", "Constitutional AI", "Python"],
    badge: "Live demo",
  },
  {
    name: "Agent governance trio",
    tagline: "OrchestratorX · ProtoBridge · GuardrailAI",
    impact:
      "Typed supervisor routing (70 tests), an MCP × A2A interoperability layer (75 tests), and a deterministic compliance layer with a hash-chained audit ledger (53 tests). Reference implementations on synthetic data.",
    href: "https://asadullahshafique-devunity.vercel.app/systems/orchestratorx",
    stack: ["MCP", "A2A", "FastAPI"],
    badge: "Open source",
  },
  {
    name: "AI TradeFlow",
    tagline: "Inventory and accounting for wholesalers",
    impact:
      "Business-isolated books with a row-locked, idempotent posting path. 142 tests, including two-business leak tests and PostgreSQL oversell races. The Munshi assistant has 5 read-only tools behind a deterministic constitution. No production customer yet.",
    href: "https://github.com/asadullah48/ai-tradeflow",
    demo: "https://ai-tradeflow-demo.vercel.app",
    stack: ["OpenAI Agents SDK", "FastAPI", "PostgreSQL"],
    badge: "Live demo",
  },
  {
    name: "Portfolio platform",
    tagline: "This site, as its own proof",
    impact:
      "A triage orchestrator over four specialist agents, a real MCP server with six read-only tools, and a written constitution verified blocking 4 of 4 violations with no model reachable.",
    href: "https://github.com/asadullah48/asadullahshafique_devunity",
    demo: "https://asadullahshafique-devunity.vercel.app",
    stack: ["OpenAI Agents SDK", "FastMCP", "Next.js 15"],
    badge: "Live",
  },
  {
    name: "CMT Stitching & Packing System",
    tagline: "Production and billing for my own stitching unit",
    impact:
      "Order lifecycle to dispatch, QC sessions, four bill series and party ledgers. In daily use at the unit.",
    href: "https://github.com/asadullah48/cmt-stitching-system",
    stack: ["FastAPI", "PostgreSQL", "Next.js"],
    badge: "In daily use",
  },
  {
    name: "Textile ERP Platform",
    tagline: "Multi-tenant fabric mill ERP, Module 1 of 7",
    impact:
      "Roll register, yarn stock ledger, weaving and knitting, LC landed cost and roll traceability, isolated by PostgreSQL row-level security. 42 tests against real PostgreSQL. Later modules are specified, not built.",
    href: "https://github.com/asadullah48/textile-erp-platform",
    demo: "https://textile-erp-platform.vercel.app",
    stack: ["FastAPI", "PostgreSQL RLS", "Next.js 15"],
    badge: "Module 1 live",
  },
  {
    name: "Bazaar",
    tagline: "Unified B2B + B2C marketplace",
    impact:
      "One codebase serving both retail checkout and a wholesale RFQ engine, with JazzCash, Easypaisa and card payments. PKR-native, three languages.",
    href: "https://github.com/asadullah48/bazaar",
    stack: ["Next.js 15", "FastAPI", "Supabase"],
    badge: "Shipped",
  },
  {
    name: "Open-source reference implementations",
    tagline: "One multi-agent platform per problem domain",
    impact:
      "Each has its own FastAPI gateway, Helm chart, test suite and public repository. They run on synthetic data and demonstrate architecture, not production traffic.",
    href: "https://github.com/asadullah48?tab=repositories",
    stack: ["FastAPI", "Pytest", "Helm"],
    badge: "Open source",
  },
];

const skills = {
  Languages: ["TypeScript", "JavaScript", "Python", "HTML/CSS"],
  Frontend: ["Next.js 15", "React 19", "Tailwind CSS v4", "shadcn/ui"],
  Backend: ["FastAPI", "SQLAlchemy ORM", "PostgreSQL", "REST APIs"],
  "AI & Agents": ["OpenAI Agents SDK", "MCP Servers", "LangGraph (LangChain ecosystem)", "Constitutional AI", "RAG", "Qdrant", "OpenAI API"],
  "Cloud & DevOps": ["Kubernetes", "Docker", "Dapr", "Kafka", "Helm", "GitHub Actions", "Vercel", "Koyeb", "Minikube", "Oracle Cloud (OCI)"],
  Observability: ["Prometheus", "Grafana", "Jaeger", "Loki"],
};

const hackathons = [
  { name: "Agent Factory (H5)", tier: "Completed", year: "2025", description: "A general agent (Claude Code) that builds custom agents; SKILL.md files as portable units. Kubernetes + Dapr." },
  { name: "Cloud-Native Deployment (H4)", tier: "Platinum", year: "2025", description: "Kubernetes, Dapr, Kafka, Helm, Prometheus/Grafana/Jaeger, GitHub Actions CI/CD." },
  { name: "Advanced Todo (H3)", tier: "Gold", year: "2025", description: "149 tests. Team collaboration and triple-layer Constitutional AI." },
  { name: "AI-Powered Todo (H2)", tier: "Silver", year: "2025", description: "89 tests. Full-stack Constitutional AI todo." },
  { name: "Course Companion FTE (H1)", tier: "Silver", year: "2024", description: "Zero-Backend-LLM architecture." },
  { name: "Personal AI CTO (H0)", tier: "Bronze", year: "2024", description: "Constitutional AI foundation; established the spec-first, four-session method." },
];

const experience = [
  {
    role: "Agentic AI Engineer",
    company: "Independent, open source",
    period: "2024 – Present",
    location: "Karachi, Pakistan",
    bullets: [
      "Designed and shipped the systems above end to end: specification, agents, APIs, databases, frontends, tests, CI and deployment",
      "Built a multi-agent layer for financial research and Shari'ah screening where separation of powers is structural: no agent holds two of market data, weighting and verdict",
      "Exposed agent capability as read-only tools on an MCP server, verified against a live client",
      "Built deterministic guardrails from a written constitution; the pattern layer needs no model, so it keeps working through a provider outage",
    ],
  },
  {
    role: "Founder & CEO",
    company: "Texcot Embroidery Sourcing House (CMT stitching unit)",
    period: "2020 – Present",
    location: "Karachi, Pakistan",
    bullets: [
      "Founded and run a small CMT stitching unit, from sample and design analysis through machine allocation, bulk production and inspection",
      "Built and run the unit's own production and billing software",
      "Lead the business's digital marketing across social channels and lead-generation funnels",
    ],
  },
  {
    role: "Marketing Manager",
    company: "JK Embroidery",
    period: "2016 – 2020",
    location: "Karachi, Pakistan",
    bullets: [
      "Directed marketing and production planning for embroidery manufacturing operations",
      "Engineered staff and equipment scheduling to clear production bottlenecks, implementing process improvements that held under peak order flow",
      "Led a team of 30–35 staff, setting priorities against available resources and work-order flow",
    ],
  },
  {
    role: "Production, Purchasing & Sales",
    company: "Textile and garment sector",
    period: "2005 – 2016",
    location: "",
    bullets: [
      "Purchased yarn and followed fabric through knitting, dyeing and finishing, with a focus on quality",
      "Followed orders through cutting, stitching, packing and loading",
    ],
  },
  {
    role: "Country Manager / Buying Agent",
    company: "Steven Berry",
    period: "2003 – 2005",
    location: "International",
    bullets: [
      "Managed and organized international shipments, providing clients guidance throughout procurement processes",
      "Ensured products met established international quality standards across garment and textile categories",
      "Conducted pre-production, in-production, and final inspection of apparel, accessories, and textile products",
    ],
  },
];

/**
 * `focus` and `certifications` are optional because only the in-progress
 * programme carries them — the completed rows stay exactly as they were.
 * Without the explicit type, TypeScript infers a union from the array literal
 * and `e.focus` fails to compile on the entries that lack it.
 *
 * `certifications` are NOT YET EARNED. They render under an explicit EXPECTED
 * label and must never be moved into `degree` or presented as awarded — a
 * résumé is the one document where an unearned credential read as earned is
 * the difference between a strong candidate and a withdrawn offer.
 */
type Education = {
  degree: string;
  institution: string;
  period: string;
  /** The named programme inside the institution, where there is one. */
  detail?: string;
  focus?: string[];
  /**
   * `body` is separate from `name` because the awarding bodies differ and
   * conflating them would misstate a credential. PCAR-F is Panaversity's own
   * exam, aligned to Anthropic's CCAR-F blueprint — it is NOT an Anthropic
   * exam, and the syllabus says so explicitly. A flat string list could not
   * carry that distinction, which is exactly why this is a pair.
   */
  certifications?: { body: string; name: string }[];
};

const education: Education[] = [
  {
    /* Both affiliations named: the initiative is the Governor Sindh
       programme, delivered through Panaversity. Naming only one of them
       misstates the other. */
    degree:
      "Governor Sindh Initiative for Artificial Intelligence & Computing (Panaversity)",
    institution: "Advanced study in Agentic AI and Generative AI",
    period: "Feb 2024 – Present",
    detail:
      "Forward Deployed Engineer Training — Track B (Accelerated), 13 weeks: governed Vertical Systems of Record, stateless MCP (rev. 2026-07-28), multi-agent research systems, and structured extraction pipelines with validation and human review.",
    focus: [
      "TypeScript / JavaScript",
      "React / Next.js",
      "Python",
      "Agent SDKs & AI frameworks",
      "Loop / Harness / Graph architectures",
    ],
    /* Certification titles are quoted as the awarding body writes them,
       verified against anthropic-partners.skilljar.com on 2026-08-28. A
       paraphrased credential is an unverifiable one, and the en dash is
       Anthropic's own. */
    certifications: [
      { body: "Sindh Board / University of Karachi", name: "Programme certification" },
      {
        body: "Panaversity",
        name: "PCAR-F — Architect Foundations, aligned to Anthropic's CCAR-F blueprint",
      },
      {
        body: "Anthropic",
        name: "Claude Certified Associate – Foundations → Architect – Foundations",
      },
    ],
  },
  { degree: "Alim (5-Year Islamic Studies Course)", institution: "Burooj Institute, Karachi", period: "" },
  { degree: "Associate Degree in Textile Technology", institution: "Textile Institute of Pakistan (APTMA)", period: "1997" },
  { degree: "H.S.C Pre-Engineering", institution: "Pakistan Shipowner's Government College, Karachi", period: "1994" },
  { degree: "S.S.C Science", institution: "Ladybird Grammar School, Karachi", period: "1992" },
];

const MONTH = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="bg-gradient-to-br from-background via-surface-1 to-background border-b border-border">
        <div className="container mx-auto px-4 pb-10 pt-24 print:py-4 max-w-5xl">
          <div>
            {/* data-print="hide": public/resume.pdf is printed from this very
                page, so anything that only does something when clicked would
                otherwise become dead furniture inside the PDF. */}
            <Reveal className="mb-8" data-print="hide">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-brand transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Portfolio
              </Link>
            </Reveal>

            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              <Reveal >
                <div className="flex items-center gap-3 mb-1">
                  <Code2 className="w-8 h-8 text-brand" />
                  <h1 className="text-3xl sm:text-4xl font-bold text-foreground">Asadullah Shafique</h1>
                </div>
                <p className="text-brand font-medium text-lg mb-1 ml-11">
                  Agentic AI System Engineer
                </p>
                <p className="text-muted-foreground text-sm mb-4 ml-11 max-w-2xl leading-relaxed">
                  I build multi-agent systems with orchestration, guardrails and tests. My reference
                  projects use synthetic data.
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground ml-11">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-brand" /> Karachi, Pakistan
                  </span>
                  <span className="flex items-center gap-1.5 whitespace-nowrap">
                    <Phone className="w-3.5 h-3.5 text-brand" /> +92 321 3771445
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-brand" /> asadullahshafique@hotmail.com
                  </span>
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-2 mt-2 text-sm text-muted-foreground ml-11">
                  <Link href="https://github.com/asadullah48" target="_blank" className="flex items-center gap-1.5 hover:text-brand transition-colors">
                    <Github className="w-3.5 h-3.5" /> github.com/asadullah48
                  </Link>
                  <Link href="https://linkedin.com/in/asadullah-shafique-a00679325" target="_blank" className="flex items-center gap-1.5 hover:text-brand transition-colors">
                    <Linkedin className="w-3.5 h-3.5" /> LinkedIn
                  </Link>
                  <Link href="https://asadullahshafique-devunity.vercel.app" target="_blank" className="flex items-center gap-1.5 hover:text-brand transition-colors">
                    <Globe className="w-3.5 h-3.5" /> Portfolio
                  </Link>
                  <Link href="https://medium.com/@texcotembroiderysourcinghouse" target="_blank" className="flex items-center gap-1.5 hover:text-brand transition-colors">
                    Medium
                  </Link>
                </div>
              </Reveal>

              <Reveal className="flex flex-col gap-2 flex-shrink-0" data-print="hide">
                {/* Two PDFs, two sources. resume.pdf is the 2-page recruiter
                    version, printed from scripts/resume/resume.html by
                    `npm run resume:short`. resume-full.pdf is THIS page,
                    printed by `npm run resume:pdf`. Regenerate the one whose
                    source you changed. */}
                <a href="/resume.pdf" download="Asadullah_Shafique_Resume_2026.pdf">
                  <Button className="w-full bg-brand text-primary-foreground font-semibold hover:bg-brand/90 h-11 px-6">
                    <FileDown className="w-4 h-4 mr-2" />
                    Download résumé (2 pages)
                  </Button>
                </a>
                <a href="/resume-full.pdf" download="Asadullah_Shafique_Full_Profile_2026.pdf">
                  <Button variant="outline" className="w-full border-border text-muted-foreground hover:border-brand/50 hover:text-brand h-9 px-6 text-sm">
                    <FileDown className="w-3.5 h-3.5 mr-2" />
                    Full profile (PDF)
                  </Button>
                </a>
                {/* resume.md on disk so it pairs with resume.pdf (the 2-page version), but served
                    to the visitor under the full name — the same split the
                    PDF link above already uses. The file must stay in public/
                    to be served at all; only its name was the problem. */}
                <a href="/resume.md" download="Asadullah_Shafique_Resume_2026.md">
                  <Button variant="outline" className="w-full border-border text-muted-foreground hover:border-brand/50 hover:text-brand h-9 px-6 text-sm">
                    <FileDown className="w-3.5 h-3.5 mr-2" />
                    Download Markdown
                  </Button>
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 print:py-6 max-w-5xl space-y-12 print:space-y-7">

        {/* Summary */}
        <Section title="Professional Summary" icon={<Briefcase className="w-5 h-5" />}>
          <p className="text-foreground/80 leading-relaxed">
            I build multi-agent systems that can be audited: typed orchestration with a recorded route, a
            written constitution whose first layer needs no model, and evaluations that read the execution
            trace instead of trusting the prose. AI pilots in regulated work can stall at compliance review
            because the system cannot show <em>why</em> it reached a conclusion. My work makes that reviewable.
          </p>
          <p className="text-foreground/80 leading-relaxed mt-3">
            Before and alongside software, I have spent{" "}
            <span className="text-foreground font-medium">25+ years in textile manufacturing and sourcing</span>,
            and I founded and run a small stitching unit in Karachi that uses the production system I built for
            it. I design for real operating constraints because I work inside them.
          </p>
        </Section>

        {/* Proof comes first in source order, so phones and the PDF lead with
            projects and experience; on lg the capability rail moves to the left. */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8 print:gap-7">
          <div className="lg:col-span-3 lg:order-2 space-y-12 print:space-y-7">

        {/* Flagship Projects — the evidence column's opening argument. */}
        <Section title="Flagship Projects" icon={<Trophy className="w-5 h-5" />}>
          <div className="grid gap-3 sm:grid-cols-2">
            {flagship.map((p) => (
              <Card key={p.name} data-print="keep" className="bg-surface-1/60 border-border hover:border-brand/30 transition-colors">
                <CardContent className="p-4 flex flex-col h-full">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <Link
                      href={p.href}
                      target="_blank"
                      className="font-semibold text-foreground text-sm hover:text-brand transition-colors flex items-center gap-1"
                    >
                      {p.name}
                      <ExternalLink className="w-3 h-3 flex-shrink-0" />
                    </Link>
                    {/* A status is a claim about the world: say exactly what is live. */}
                    <Badge variant="outline" className="text-[10px] flex-shrink-0 border-brand/40 text-brand">
                      {p.badge}
                    </Badge>
                  </div>
                  <p className="text-brand/80 text-xs mb-2">{p.tagline}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-grow">{p.impact}</p>
                  <div className="flex flex-wrap items-center gap-1 mt-3">
                    {p.stack.map((s) => (
                      <Badge key={s} variant="outline" className="border-border text-muted-foreground text-[10px]">
                        {s}
                      </Badge>
                    ))}
                    {p.demo && (
                      <Link href={p.demo} target="_blank" className="ml-auto text-xs text-brand underline underline-offset-4">
                        Open demo
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Section>

        {/* Experience */}
        <Section title="Professional Experience" icon={<Briefcase className="w-5 h-5" />}>
          <div className="space-y-4">
            {experience.map((job) => (
              <Reveal
                key={job.role}
                data-print="keep"
              >
                <Card className="bg-surface-1/60 border-border hover:border-border transition-colors">
                  <CardContent className="p-5">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
                      <div>
                        <h3 className="font-semibold text-foreground">{job.role}</h3>
                        <p className="text-brand text-sm">{job.company}</p>
                      </div>
                      <div className="text-sm text-muted-foreground flex-shrink-0 sm:text-right">
                        <p>{job.period}</p>
                        {job.location && <p>{job.location}</p>}
                      </div>
                    </div>
                    <ul className="space-y-1.5">
                      {job.bullets.map((b) => (
                        <li key={b} className="text-sm text-muted-foreground flex gap-2">
                          <span className="text-brand mt-0.5 flex-shrink-0">›</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </Reveal>
            ))}
          </div>
        </Section>

          </div>
          <div className="lg:col-span-2 lg:order-1 space-y-12 print:space-y-7">

        {/* Core Competencies — the Agentic AI Mastery Matrix */}
        <Section title="Agentic AI Mastery" icon={<Code2 className="w-5 h-5" />}>
          <p className="text-xs text-muted-foreground mb-5 leading-relaxed">
            Twelve competencies, four categories. Each cites the path that demonstrates it.
          </p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {mastery.map((cat) => (
              <div key={cat.category} data-print="keep">
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <p className="text-brand text-xs font-semibold uppercase tracking-wider">
                    {cat.category}
                  </p>
                  {/* The bilingual footnote, inlined per category so a Gulf
                      reader meets the Arabic beside the claim rather than
                      hunting for it at the foot of the page. dir/lang are
                      required: without them the bidi algorithm hands Arabic
                      to an LTR run and the punctuation migrates. */}
                  <span dir="rtl" lang="ar" className="text-[11px] text-muted-foreground flex-shrink-0">
                    {cat.ar}
                  </span>
                </div>
                <ul className="space-y-2">
                  {cat.items.map((it) => (
                    <li key={it.name} className="flex flex-col gap-0.5">
                      <span className="text-sm text-foreground/80 flex gap-2">
                        <span className="text-brand mt-0.5 flex-shrink-0">›</span>
                        {it.name}
                      </span>
                      {/* Gold = provenance, the same meaning it carries
                          everywhere else on this site. Never clickable. */}
                      <span dir="ltr" className="ml-4 text-[10px] font-mono text-gold/70 break-all">
                        {it.evidence}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        {/* Technical Skills */}
        <Section title="Technical Skills" icon={<Code2 className="w-5 h-5" />}>
          <div className="grid gap-4 sm:grid-cols-2">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} data-print="keep">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">{category}</p>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="border-border text-foreground/80 hover:border-brand/50 hover:text-brand transition-colors text-xs"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Certifications" icon={<Award className="w-5 h-5" />}>
          <ul className="space-y-3">
            {CREDENTIALS.map((c) => {
              const href = c.verifyUrl ?? c.certificateUrl;
              return (
                <li key={c.title} data-print="keep" className="text-sm leading-snug">
                  <span className="font-medium text-foreground">{c.title}</span>
                  <span className="block text-xs text-muted-foreground mt-0.5">
                    {c.issuer}
                    {c.date && ` · ${MONTH.format(new Date(c.date))}`}
                    {c.proofPending && " · passed, official proof link pending"}
                    {href && (
                      <>
                        {" · "}
                        <a href={href} target="_blank" rel="noopener noreferrer" className="text-brand underline underline-offset-4">
                          {c.verifyUrl ? "Verify" : "View"}
                          <span className="sr-only"> {c.title}</span>
                        </a>
                      </>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </Section>

          </div>
        </div>

        <Section title="Hackathons" icon={<Trophy className="w-5 h-5" />}>
          {/* A ladder, not six competitive wins: say builds, never wins. */}
          <p className="text-sm text-muted-foreground mb-3">
            Panaversity series: six consecutive builds, 2024–2025.
          </p>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {hackathons.map((h) => (
              <li key={h.name} data-print="keep" className="border-t border-border/60 py-3">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm font-medium text-foreground">{h.name}</span>
                  <span className="text-xs text-muted-foreground flex-shrink-0">
                    <span className="font-semibold text-brand">{h.tier}</span> · {h.year}
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground leading-relaxed">{h.description}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Education" icon={<GraduationCap className="w-5 h-5" />}>
          <div className="space-y-0">
            {education.map((e) => (
              <div
                key={e.degree}
                data-print="keep"
                /* items-start, not items-center: the in-progress entry is
                   several lines tall, and centring pushed its period out of
                   line with the degree it belongs to. */
                className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 py-3.5 border-b border-border/60 last:border-0"
              >
                <div>
                  <p className="font-medium text-foreground text-sm">{e.degree}</p>
                  <p className="text-muted-foreground text-sm">{e.institution}</p>

                  {/* max-w-2xl: the training line is a full sentence and would
                      otherwise run the width of the page against the short
                      degree titles above it. */}
                  {e.detail && (
                    <p className="mt-2 text-sm text-muted-foreground/80 leading-relaxed max-w-2xl text-pretty">
                      {e.detail}
                    </p>
                  )}

                  {e.focus && (
                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                      {e.focus.map((f) => (
                        <span
                          key={f}
                          className="font-mono text-[11px] leading-none px-2 py-1 rounded-full border border-border text-muted-foreground/80"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* EXPECTED carries the whole meaning of this line, so it is
                      a filled badge rather than a parenthetical — a reader
                      skimming must not be able to mistake these for earned. */}
                  {e.certifications && (
                    <div className="mt-3">
                      <span className="inline-block px-1.5 py-0.5 rounded bg-brand/15 text-brand font-semibold text-[10px] uppercase tracking-wider">
                        Expected
                      </span>
                      {/* One row per awarding body. Stacked rather than
                          comma-joined so no reader can attach a credential to
                          the wrong institution by skim-reading a run-on line. */}
                      <ul className="mt-1.5 space-y-1">
                        {e.certifications.map((c) => (
                          <li
                            key={c.body}
                            className="text-xs text-muted-foreground leading-relaxed"
                          >
                            <span className="text-muted-foreground/90 font-medium">
                              {c.body}
                            </span>
                            {" — "}
                            {c.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                {e.period && (
                  <span className="text-muted-foreground text-sm flex-shrink-0 sm:pt-0.5">
                    {e.period}
                  </span>
                )}
              </div>
            ))}
          </div>
        </Section>

        {/* CTA */}
        <Reveal
          className="border border-border rounded-xl p-8 text-center bg-surface-1/40"
          data-print="hide"
        >
          <h3 className="text-xl font-bold text-foreground mb-2">Let&apos;s Work Together</h3>
          <p className="text-muted-foreground text-sm mb-6">
            Open to collaborating on AI projects, digital marketing strategy, or textile tech.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="mailto:asadullahshafique@hotmail.com">
              <Button variant="outline" className="border-border text-foreground/80 hover:border-brand hover:text-brand">
                <Mail className="w-4 h-4 mr-2" /> Email Me
              </Button>
            </Link>
            <Link href="https://wa.me/923213771445" target="_blank">
              <Button variant="outline" className="border-border text-foreground/80 hover:border-brand hover:text-brand">
                WhatsApp
              </Button>
            </Link>
            <Link href="/">
              <Button className="bg-brand text-primary-foreground font-semibold hover:bg-brand/90">
                View Portfolio
              </Button>
            </Link>
          </div>
        </Reveal>

      </div>
    </main>
  );
}

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Reveal as="section">
      <div className="flex items-center gap-3 mb-5">
        <span className="text-brand">{icon}</span>
        <h2 className="text-xl font-bold text-foreground">{title}</h2>
        <div className="flex-1 h-px bg-surface-2" />
      </div>
      {children}
    </Reveal>
  );
}
