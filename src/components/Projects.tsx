"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { AgentEcosystem } from "@/components/AgentEcosystem";
import { ModuleFlowDialog } from "@/components/ModuleFlowDialog";
import { Github, ExternalLink, ChevronDown, ChevronUp, Zap, Star, Clock, ShoppingBag, ShieldCheck, Terminal, LayoutGrid, FlaskConical, Repeat, Play } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { MODULE_FLOWS } from "@/lib/module-flows";

type ProjectStatus = "Featured" | "In Development" | "Completed" | "Research" | "Flagship" | "Enterprise Grade" | "Reference" | "Running weekly";

/**
 * Status is a SEMANTIC role, not a colour. Each status resolves to tokens via
 * STATUS_TOKENS below, so the palette stays cyan-only and retints with the
 * theme. The previous `statusColor: string` field smuggled four extra accents
 * (#f59e0b, #84cc16, #a855f7, #3b82f6) past the design system — including the
 * retired lime brand — and painted titles, borders and metrics with them.
 */
type Project = {
  id: string;
  title: string;
  status: ProjectStatus;
  /**
   * How real the DATA in this repository is — distinct from how real the CODE
   * is, which is what `status` describes.
   *
   * "reference" means: genuine multi-agent Python, exercised by a genuine test
   * suite, running against SYNTHETIC inputs. Twenty entries carry it, and the
   * marker exists because the site previously did not draw this distinction and
   * therefore drew it wrongly. ActionNews advertised "ingesting 100+ live feeds
   * from Bloomberg, Reuters, SEC 10-Q & Fed minutes"; the implementation is
   * feed_aggregator_engine.py, whose own line 13 reads "Simulates continuous
   * multi-stream ingestion" over a hardcoded SAMPLE_SOURCES list of feed NAMES.
   * The headline figures were literals too — advisor_agent.py:17 sets
   * conviction_score=94.5, which the card rendered as "94.5% peak trade
   * conviction".
   *
   * Undefined means the data is as real as the code (OrchestratorX, ProtoBridge,
   * GuardrailAI, the shipped platforms).
   *
   * Stating this costs nothing and buys the rest of the portfolio its
   * credibility: a reviewer who finds the word "Simulates" for himself discounts
   * everything else on the page, including the work that deserved better.
   */
  dataMode?: "reference";
  tagline: string;
  problem?: string;
  solution?: string;
  impact?: string;
  /**
   * Work that is PROPOSED in the project's own handoff, nothing built. Rendered
   * under its own "Next (planned)" label so a roadmap line can never be read
   * as part of the Impact row above it.
   */
  next?: string;
  description: string;
  tech: string[];
  github?: string;
  /**
   * The repository is private. Without this, a card with no `github` simply
   * loses its Code button, which reads as "no source exists". This states the
   * real position instead, as plain text with no link.
   */
  sourceOnRequest?: boolean;
  demo?: string;
  video?: string;
  // A hosted peer that is only part of the system; `note` says which part.
  liveA2a?: { href: string; note: string };
  image?: string;
  metrics?: { label: string; value: string }[];
  // NOTE: `featured` is currently DEAD — it is set on 25 of the 32 entries and
  // read by nothing. It marks over three quarters of the list, so it cannot
  // express "lead with these". The Spotlight view below deliberately does NOT
  // use it; see SPOTLIGHT_IDS. Left in place because removing it would mean a
  // 50-line diff across both locale arrays for no behavioural gain.
  featured?: boolean;
  isNew?: boolean;
};

/**
 * THREE TIERS, NOT THIRTY-TWO PEERS.
 *
 * The previous arrangement was a binary: six spotlight cards or all thirty-two,
 * every card the same size. Thirty-two equal cards flatten a portfolio — a
 * reader cannot tell which four represent the strongest work, so they assume
 * none do, and the weakest entry sets the impression for all of them.
 *
 * FLAGSHIP is chosen on engineering substance, deliberately not on how good the
 * UI looks. Each of the four owns one pillar of the argument this site makes,
 * each runs on REAL data, and each is independently checkable:
 *
 *   orchestratorx  orchestration      routing as typed state, not prompt text
 *   protobridge    interoperability   MCP + A2A implemented to the wire
 *   guardrailai    governance         deterministic OFAC / AML / HIPAA screens
 *   devunity       the live system    this site: SDK orchestrator, real MCP
 *                                     server, constitution, evals — and the
 *                                     visitor is already standing inside it
 *
 * Bazaar and Agent Factory left the top tier despite being genuinely shipped:
 * a marketplace and a hackathon capstone are strong work, but neither is the
 * clearest evidence of AGENTIC systems engineering, which is what the top slot
 * has to argue. They lead the engineering tier instead.
 */
const FLAGSHIP_IDS: readonly string[] = [
  "orchestratorx",
  "protobridge",
  "guardrailai",
  "devunity",
];

// The homepage's four. The three agent systems already have case-study cards
// directly above, so these are the next-strongest, not repeats.
const HOME_IDS: readonly string[] = [
  "ai-tradeflow",
  "finagent-nexus",
  "agent-rehearsal",
  "agent-failure-atlas",
];

type Tier = "flagship" | "engineering" | "reference";

/**
 * Tier is DERIVED, never stored on the record, so it cannot drift out of step
 * with `dataMode` the way a hand-maintained third field would. Agent Rehearsal
 * is an engineering evaluation tool whose test fixtures are intentionally
 * synthetic; retain that disclosure while showing the tool with engineering work.
 * Other projects with synthetic domain data belong in reference implementations.
 */
function tierOf(p: Project): Tier {
  if (FLAGSHIP_IDS.includes(p.id)) return "flagship";
  if (p.id === "agent-rehearsal") return "engineering";
  if (p.dataMode === "reference") return "reference";
  return "engineering";
}

const PROJECTS_EN: Project[] = [
  {
    id: "agent-failure-atlas",
    title: "Agent Failure Atlas: Inspectable Failure Cases",
    status: "Completed",
    tagline: "Same success claim. Two purchases. Inspect the ledger.",
    description: "A public field guide to constructed agent failure cases. Case 001 compares vulnerable and repaired procurement controllers after a committed purchase response is lost. The live demo is a recorded snapshot with synthetic data and no live model calls.",
    problem: "A timeout leaves a purchase outcome unknown. Retrying with a new operation key can duplicate a purchase while the controller still reports success.",
    solution: "Compare independent ledger checks, reconcile by intent before retrying, preserve a stable operation key, and enforce uniqueness at the tool boundary. Case 001 links to Agent Rehearsal for deeper offline controller evaluation.",
    impact: "30 tests passed with py -3 -X utf8 -m unittest discover -s tests (2026-10-19). The constructed fault produces two orders and AED 2,500 spent in the vulnerable run, versus one order and AED 1,250 in the repaired run. Deterministic, single-process SQLite simulation; no real purchases or production reliability claim.",
    tech: ["Python", "SQLite", "unittest", "Static HTML", "GitHub Actions"],
    github: "https://github.com/asadullah48/agent-failure-atlas",
    demo: "https://asadullah48.github.io/agent-failure-atlas/",
    metrics: [
      { label: "Tests", value: "30" },
      { label: "Implemented cases", value: "1" },
      { label: "Data", value: "Synthetic" },
    ],
  },
  {
    id: "agent-rehearsal",
    title: "Agent Rehearsal: Offline Controller Evaluation",
    status: "Completed",
    dataMode: "reference",
    tagline: "An offline simulator that checks whether tool-using agents follow the rules",
    description: "Offline procurement simulator checking approval, idempotency and budget invariants. Seven recorded runs over five fictional fixtures include a false-success claim caught by an independent evaluator. Deterministic and scripted controllers make zero model calls; an opt-in live controller was evaluated separately. Live-evaluated with Claude Haiku 4.5: 10/10 trials matched expected outcomes—5 authorized purchases and 5 refusals in a supplier-injection scenario whose reviewer declines every proposal. Total cost: $0.12. Small-sample evidence of workflow compliance; live bypass enforcement was not exercised, and reliability remains uncertain.",
    impact: "Public v1.1.0 release: 257 tests passed in CI (39 optional live-SDK tests skipped). Local recovery exercised at six workflow and seven export crash boundaries. Synthetic exercises with one local SQLite writer; no live-agent safety or production reliability claim.",
    tech: ["Python", "SQLite", "Pydantic", "pytest", "Static HTML", "GitHub Actions"],
    github: "https://github.com/asadullah48/agent-rehearsal",
    demo: "https://asadullah48.github.io/agent-rehearsal/",
    metrics: [
      { label: "Tests", value: "257" },
      { label: "Model calls", value: "0 offline · 38 live" },
    ],
  },
  {
    id: "stockai",
    title: "StockAI: Supply Chain & Inventory Automation Agent",
    status: "Reference",
    dataMode: "reference",
    tagline: "Autonomous SKU Velocity Monitoring, 30-Day Demand Forecasting & Draft PO Generation",
    problem: "SMEs lose $1.75T annually to stockouts and excess holding costs due to manual inventory counting and slow supplier reordering.",
    solution: "An autonomous supply chain multi-agent framework featuring MonitorAgent (tracking SKU stockout probability and ROP thresholds), ForecastAgent (30-day seasonal demand forecasting with lead-time jitter modeling), and OrderAgent (automated Purchase Order drafting and multi-currency vendor email composition).",
    impact:
      "11 test functions defined in the suite, counted from source. This is a reference implementation: the agents, the state machine and the test suite are real, and the domain data is synthetic - so the architecture is the claim here, not a production track record.",
    description: "Enterprise multi-agent framework that monitors stock levels, predicts seasonal demand, and drafts supplier reorder purchase orders automatically.",
    tech: ["FastAPI", "Python 3.12", "Demand Forecasting", "Supply Chain ROP", "PO Automation", "Docker", "Helm", "Pytest"],
    github: "https://github.com/asadullah48/stockai",
    metrics: [
      { label: "Tests", value: "11" },
      { label: "Data", value: "Synthetic" },
    ],
    featured: true,
    isNew: true,
  },
  {
    id: "feedbackx",
    title: "FeedbackX: Customer Feedback & Market Intelligence Agent",
    status: "Reference",
    dataMode: "reference",
    tagline: "Thousands of Reviews Ingested, Aspect-Based Sentiment Analysis & RICE Roadmap Prioritization",
    problem: "Product teams struggle to manually sift through thousands of fragmented reviews across App Store, G2, Trustpilot, and Reddit, burying critical churn friction.",
    solution: "An autonomous customer intelligence multi-agent framework featuring ScraperAgent (generating and deduplicating a synthetic multi-channel review corpus — the platforms named above are the target domain, not a live scrape), AnalyzerAgent (Aspect-Based Sentiment Analysis & churn risk quantification), and InsightAgent (RICE prioritization scoring & executive product strategy synthesis).",
    impact:
      "13 test functions defined in the suite, counted from source. This is a reference implementation: the agents, the state machine and the test suite are real, and the domain data is synthetic - so the architecture is the claim here, not a production track record.",
    description: "Enterprise multi-agent framework that analyzes thousands of customer reviews to identify missing features and synthesize prioritized RICE roadmaps.",
    tech: ["FastAPI", "Python 3.12", "ABSA Sentiment", "Review Scraper", "RICE Matrix", "Docker", "Helm", "Pytest"],
    github: "https://github.com/asadullah48/feedbackx",
    metrics: [
      { label: "Tests", value: "13" },
      { label: "Data", value: "Synthetic" },
    ],
    featured: true,
    isNew: true,
  },
  {
    id: "actionnews",
    title: "ActionNews: Financial Newsletter & Alpha Intelligence Agent",
    status: "Reference",
    dataMode: "reference",
    tagline: "Simulated multi-source ingestion, deterministic sentiment scoring and a synthesised investor brief",
    problem: "Investors face severe information overload from 10,000+ daily financial headlines, SEC filings, and central bank releases without actionable synthesis.",
    solution:
      "A three-agent pipeline: AggregatorAgent clusters a simulated multi-stream feed (the source labels model Bloomberg, Reuters, SEC EDGAR and FOMC wires — there is no vendor integration and no market-data licence behind them), AnalyzerAgent scores sentiment and cross-asset volatility with deterministic Python, and AdvisorAgent composes the ranked brief. The value on show is the agent topology and the scoring pipeline, not a market-data feed.",
    impact:
      "12 test functions defined in the suite, counted from source. This is a reference implementation: the agents, the state machine and the test suite are real, and the domain data is synthetic - so the architecture is the claim here, not a production track record.",
    description: "Enterprise multi-agent framework summarizing 100+ financial sources into actionable daily investor insights and executive newsletters.",
    tech: ["FastAPI", "Python 3.12", "Sentiment Scoring", "Multi-Feed Aggregator", "Cross-Asset Sentiment", "Docker", "Helm", "Pytest"],
    github: "https://github.com/asadullah48/actionnews",
    metrics: [
      { label: "Tests", value: "12" },
      { label: "Data", value: "Synthetic" },
    ],
    featured: true,
    isNew: true,
  },
  {
    id: "legacyx",
    title: "LegacyX: Automated COBOL & Java Migration Agent",
    status: "Reference",
    dataMode: "reference",
    tagline: "AST Intermediate Representation, Fixed-Point Arithmetic & Semantic-Parity Checking",
    problem: "Global enterprises run over 220B lines of legacy COBOL and aging Java J2EE code where manual rewrites take 3-7 years and fail 70%+ of the time due to undocumented business rules.",
    solution: "A loop-driven legacy modernization multi-agent framework featuring ParserAgent (deconstructing COBOL divisions & EJB patterns into an AST Intermediate Representation), TranslatorAgent (transpiling into typed Python 3.12 & TypeScript with Decimal precision), and VerifierAgent (executing automated boundary-condition tests to check semantic equivalence).",
    impact:
      "18 test functions defined in the suite, counted from source. This is a reference implementation: the agents, the state machine and the test suite are real, and the domain data is synthetic - so the architecture is the claim here, not a production track record.",
    description: "Enterprise multi-agent framework that translates monolithic COBOL and legacy Java into modern TypeScript and Python 3.12, with semantic parity checked by a dedicated verifier agent rather than assumed.",
    tech: ["FastAPI", "Python 3.12", "AST Parser", "TypeScript", "Pydantic", "Zod", "Docker", "Helm", "Pytest"],
    github: "https://github.com/asadullah48/legacyx",
    metrics: [
      { label: "Tests", value: "18" },
      { label: "Data", value: "Synthetic" },
    ],
    featured: true,
  },
  {
    id: "phase-1-console-todo",
    title: "Phase I Console Todo: Clean Architecture in Pure Python",
    status: "Completed",
    tagline: "Zero runtime dependencies, by design not by accident",
    problem: "Most 'clean architecture' demos import a web framework and an ORM on line one, which quietly makes the architecture untestable in isolation and the claim unfalsifiable. The interesting question is whether the layering actually holds when nothing external is propping it up.",
    solution: "Four layers with one direction of dependency: domain entities that validate themselves, an abstract repository interface, an in-memory implementation behind it, and a service layer holding the business rules. The console is a thin adapter injected at the composition root. Because storage is an interface rather than a database call, the whole application runs on the standard library alone - the dependency list is empty and that is the proof, not the marketing.",
    impact: "50 tests pass with no third-party runtime dependency. Auditing it surfaced two real defects the suite was already failing on: a task due today was rejected, because dates parse to midnight and were compared against the current time, so 'today' was in the past at every moment except midnight itself - while the error message claimed the present was allowed. And update parsed a due date but never validated it, so the rule enforced on create was silently skipped on update. Both are fixed, share one validation helper, and are pinned by regression tests computed relative to now() so they cannot rot the way a hardcoded date does.",
    description: "A console todo application built to prove that clean architecture holds without a framework: repository pattern, service layer, dependency injection, and an empty dependency list.",
    tech: ["Python 3.10+", "Clean Architecture", "Repository Pattern", "Dependency Injection", "pytest", "dataclasses"],
    github: "https://github.com/asadullah48/phase-1-console-todo",
    metrics: [
      { label: "Tests",        value: "50" },
      { label: "Dependencies", value: "0"  },
      { label: "Layers",       value: "4"  },
    ],
  },
  {
    id: "synthdata",
    title: "SynthData: Privacy-First Synthetic Data Generator",
    status: "Reference",
    dataMode: "reference",
    tagline: "Laplace differential-privacy noise, regex PII checks and a synthetic test-data harness",
    problem: "Using production customer data for testing and machine learning exposes enterprises to severe GDPR/HIPAA regulatory fines and catastrophic privacy breach liabilities.",
    solution: "A privacy-first synthetic data generation multi-agent framework featuring GeneratorAgent (producing domain-tailored records with Laplace differential privacy noise), ValidatorAgent (verifying correlation preservation r >= 0.90), and ComplianceAgent (scanning generated records for PII leaks: SSNs, card numbers and emails).",
    impact:
      "10 test functions defined in the suite, counted from source. This is a reference implementation: the agents, the state machine and the test suite are real, and the domain data is synthetic - so the architecture is the claim here, not a production track record.",
    description: "Multi-agent framework generating synthetic datasets with Laplace differential-privacy noise and PII checks (regex scans for SSNs, card numbers and emails).",
    tech: ["FastAPI", "Python 3.12", "Differential Privacy", "Laplace Noise", "PII Scrubber", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/synthdata",
    metrics: [
      { label: "Tests", value: "10" },
      { label: "Data", value: "Synthetic" },
    ],
    featured: true,
  },
  {
    id: "accessai",
    title: "AccessAI: Real-Time Audio Description & Accessibility Agent",
    status: "Reference",
    dataMode: "reference",
    tagline: "Live Media Stream Ingestion, Zero-Collision SSML Narration & WCAG 2.2 AAA Accessibility Certification",
    problem: "Live media broadcasts, keynotes, and video conferencing remain largely inaccessible to visually impaired users, while manual audio description post-production takes days.",
    solution: "A real-time assistive multi-agent framework featuring StreamAgent (detecting visual salience and inter-dialogue silence gaps), NarratorAgent (synthesizing concise SSML audio descriptions fitted into silence windows), and ComplianceAgent (enforcing WCAG 2.2 AAA, Section 508, and ADA Title III with zero speech collisions).",
    impact:
      "113 test functions defined in the suite, counted from source. This is a reference implementation: the agents, the state machine and the test suite are real, and the domain data is synthetic - so the architecture is the claim here, not a production track record.",
    description: "Assistive multi-agent framework generating live audio descriptions and real-time visual summaries for visually impaired users with WCAG 2.2 AAA compliance.",
    tech: ["FastAPI", "Python 3.12", "Description Pipeline", "SSML Synthesis", "WCAG 2.2 AAA", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/accessai",
    metrics: [
      { label: "Tests", value: "113" },
      { label: "Data", value: "Synthetic" },
    ],
    featured: true,
  },
  {
    id: "collabx",
    title: "CollabX: Multi-Agent Newsletter & Editorial Team",
    status: "Reference",
    dataMode: "reference",
    tagline: "Orchestrated Newsroom State Graph, Autonomous Research Ingestion, Narrative Composition & Flesch-Kincaid Auditing",
    problem: "Single-prompt LLMs generate generic, uninspired content with hallucinated statistics and inconsistent tone, while manual corporate newsletter production takes days.",
    solution: "An orchestrated multi-agent collaborative editorial desk featuring ResearcherAgent (discovering verified industry statistics and executive quotes), WriterAgent (composing engaging narrative arcs and catchy hooks), and EditorAgent (Flesch-Kincaid readability scoring >= 80, fact-checking, and dual Markdown/HTML export).",
    impact:
      "122 test functions defined in the suite, counted from source. This is a reference implementation: the agents, the state machine and the test suite are real, and the domain data is synthetic - so the architecture is the claim here, not a production track record.",
    description: "Orchestrated multi-agent framework coordinating specialized Researcher, Writer, and Editor agents in a collaborative state graph to produce publication-ready newsletters.",
    tech: ["FastAPI", "Python 3.12", "LangGraph Patterns", "Multi-Agent Teams", "Editorial Automation", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/collabx",
    metrics: [
      { label: "Tests", value: "122" },
      { label: "Data", value: "Synthetic" },
    ],
    featured: true,
  },
  {
    id: "docucode",
    title: "DocuCode: Contextual Documentation Agent (AST Diff & Auto-Sync)",
    status: "Reference",
    dataMode: "reference",
    tagline: "Real-Time AST Diff Monitoring, Google-Style Docstring Synthesis, Type Accuracy Auditing & Zero-Drift READMEs",
    problem: "Software codebases evolve rapidly while documentation stagnates, causing signature drift, broken API references, and hours wasted decoding undocumented parameters.",
    solution: "An IDE-embedded contextual documentation framework governed by Watch-Doc-Review loops featuring WatcherAgent (AST signature diffing & drift calculation), DocAgent (Google/Sphinx docstrings & README API table synthesis), and ReviewerAgent (type annotation accuracy validation).",
    impact:
      "23 test functions defined in the suite, counted from source. This is a reference implementation: the agents, the state machine and the test suite are real, and the domain data is synthetic - so the architecture is the claim here, not a production track record.",
    description: "IDE-embedded agent framework auto-updating in-code docstrings, API references, and README tables as developers write code.",
    tech: ["FastAPI", "Python 3.12", "AST Diffing", "Docstring Generator", "Developer Tools", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/docucode",
    metrics: [
      { label: "Tests", value: "23" },
      { label: "Data", value: "Synthetic" },
    ],
    featured: true,
  },
  {
    id: "privatebrain",
    title: "PrivateBrain: Local Finance Memory Agent (Air-Gapped & Zero-Cloud)",
    status: "Reference",
    dataMode: "reference",
    tagline: "Air-Gapped On-Device Execution, AES-256 Encrypted Memory Vault, PII Redaction & Zero Cloud Egress",
    problem: "Transmitting confidential wealth records, tax returns (Schedule C/1099), and private bank accounts (IBAN/SSN) to multi-tenant cloud LLMs violates banking secrecy and creates catastrophic data leakage risks.",
    solution: "A privacy-first local financial memory framework featuring IndexerAgent (local document ingestion into encrypted vector partitions), MemoryAgent (zero-knowledge semantic retrieval with ephemeral in-memory context), and PrivacyAgent (strict air-gap egress firewall and automatic PII sanitization).",
    impact:
      "14 test functions defined in the suite, counted from source. This is a reference implementation: the agents, the state machine and the test suite are real, and the domain data is synthetic - so the architecture is the claim here, not a production track record.",
    description: "Privacy-first on-device agent framework indexing personal financial emails, wealth notes, tax slips, and browsing history with strict zero-cloud egress.",
    tech: ["FastAPI", "Python 3.12", "Local-Only Design", "Air-Gapped Security", "Vault Abstraction", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/privatebrain",
    metrics: [
      { label: "Tests", value: "14" },
      { label: "Data", value: "Synthetic" },
    ],
    featured: true,
  },
  {
    id: "researchx",
    title: "ResearchX: Autonomous Analyst Agent & Market Intelligence",
    status: "Reference",
    dataMode: "reference",
    tagline: "Multi-Source Evidence Triangulation, SEC Filing Ingestion, Divergence Auditing & SWOT Synthesis",
    problem: "Financial analysts spend 80% of their time cross-referencing conflicting industry numbers across filings, while traditional LLMs hallucinate statistics and lack verifiable citation provenance.",
    solution: "An autonomous analyst framework governed by Plan-Act-Verify loops featuring SearchAgent (SEC 10-K & industry benchmark ingestion), VerifyAgent (multi-source triangulation & divergence delta auditing), and ReportAgent (institutional dossiers with SWOT matrices & verifiable inline citations).",
    impact:
      "10 test functions defined in the suite, counted from source. This is a reference implementation: the agents, the state machine and the test suite are real, and the domain data is synthetic - so the architecture is the claim here, not a production track record.",
    description: "Autonomous analyst framework independently discovering, verifying, and cross-referencing industry data to produce full market intelligence reports.",
    tech: ["FastAPI", "Python 3.12", "Market Intelligence", "Evidence Triangulation", "Equity Research", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/researchx",
    metrics: [
      { label: "Tests", value: "10" },
      { label: "Data", value: "Synthetic" },
    ],
    featured: true,
  },
  {
    id: "graphai",
    title: "GraphAI: Enterprise Workflow Orchestration (DAGs, HITL & Retries)",
    status: "Reference",
    dataMode: "reference",
    tagline: "Topological DAG Scheduling, Parallel Fan-Out Execution, HITL Compliance Gating & Exponential Retries",
    problem: "Linear unstructured agent execution causes unhandled dependency race conditions, lack of human-in-the-loop compliance authorization, and fatal workflow halts on transient downstream network errors.",
    solution: "A graph-first enterprise workflow framework featuring WorkflowAgent (topological sorting, parallel fan-out/fan-in dispatch, and branching), ApprovalAgent (compliance policy evaluation and HMAC signature validation), and RetryAgent (exponential backoff with jitter and idempotent fault recovery).",
    impact:
      "17 test functions defined in the suite, counted from source. This is a reference implementation: the agents, the state machine and the test suite are real, and the domain data is synthetic - so the architecture is the claim here, not a production track record.",
    description: "Enterprise graph orchestration engine enabling multi-agent DAG execution with HITL approvals and exponential retries.",
    tech: ["FastAPI", "Python 3.12", "DAG Workflows", "HITL Approvals", "Exponential Backoff", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/graphai",
    metrics: [
      { label: "Tests", value: "17" },
      { label: "Data", value: "Synthetic" },
    ],
    featured: true,
  },
  {
    id: "loopai",
    title: "LoopAI: Feedback-Driven Agents (Plan-Act-Verify Self-Correction)",
    status: "Reference",
    dataMode: "reference",
    tagline: "Autonomous Reflection, Evidentiary Assertion Auditing, Closed-Loop Replanning & Convergence",
    problem: "Single-pass linear agent execution produces ungrounded hallucinations, structural formatting omissions, and silent calculation errors with zero autonomous self-correction mechanisms.",
    solution: "A closed-loop agent framework featuring PlannerAgent (goal decomposition & formal verification assertions), ActorAgent (tool execution & candidate generation), and VerifierAgent (evidentiary auditing, confidence scoring V_score >= 0.90, and actionable critique feedback for iterative replanning).",
    impact:
      "12 test functions defined in the suite, counted from source. This is a reference implementation: the agents, the state machine and the test suite are real, and the domain data is synthetic - so the architecture is the claim here, not a production track record.",
    description: "Plan-Act-Verify feedback loop framework enabling autonomous agents to self-correct and verify evidentiary correctness.",
    tech: ["FastAPI", "Python 3.12", "Feedback Loops", "Self-Correction", "Reflection", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/loopai",
    metrics: [
      { label: "Tests", value: "12" },
      { label: "Data", value: "Synthetic" },
    ],
    featured: true,
  },
  {
    id: "orchestratorx",
    title: "OrchestratorX: Supervisor-Pattern Multi-Agent Framework",
    status: "Completed",
    tagline: "Routing as a testable invariant, not a prompt",
    problem: "A multi-agent system has to answer four questions: who runs next, what happens when a specialist finds something, what happens when one fails, and how you prove afterwards what actually occurred. The common answer puts all four inside a prompt, which makes the most important behaviour in the system untestable without a live model, non-deterministic across runs, and unprovable to a reviewer.",
    solution: "All four move into typed state and plain Python on a LangGraph supervisor. Specialist agents (RiskModeler, ComplianceChecker, ClientAdvisor, Reporter) return only to the supervisor and never to each other, so every routing decision sits in one function that can be tested in isolation. Six invariants are enforced structurally rather than by convention: only the supervisor routes, required specialists always run before a report, every run terminates, every hop is recorded on success and failure, routing never consults a model, and concurrent runs are isolated by run id so breaker state cannot leak between them.",
    impact: "70 tests pass with no API key and no network (run 12 Nov 2026, main f077fcc), because routing is model-free — that is what makes 'the supervisor never skips ComplianceChecker' a millisecond CI assertion rather than a claim in a README. A looping supervisor needs a hop budget, not just a retry cap: retries bound one node's failures, but only a budget bounds the cycle. Escalation is graduated and isolated in one function marked POLICY SEAM — halt on critical, one bounded mitigation round on high — so an organisation's risk posture is a single-function edit. Ships a CLI, a FastAPI service whose GET /trace/{run_id} lets a run be interrogated after the fact, a Dockerfile, and CI across Python 3.11 to 3.13.",
    description: "A supervisor-pattern multi-agent framework where the routing rules are typed state rather than prompt text, every hop lands in an ordered audit trace including the failures, and the whole suite runs offline.",
    tech: ["LangGraph", "Python 3.13", "Pydantic", "FastAPI", "Docker", "GitHub Actions", "pytest"],
    github: "https://github.com/asadullah48/orchestratorx",
    metrics: [
      { label: "Tests", value: "70" },
      { label: "API Keys", value: "0" },
    ],
  },
  {
    id: "harnessai",
    title: "HarnessAI: Safe Operating Environment for Autonomous Agents",
    status: "Reference",
    dataMode: "reference",
    tagline: "Deterministic Containment, Sandboxed Capability Broker, Memory Partitioning & Runaway Circuit Breakers",
    problem: "Autonomous AI agents executing tools and mutating shared context risk infinite recursive execution, context memory poisoning, unhandled timeouts, and dirty state mutations without rollback capabilities.",
    solution: "A harness-first safe runtime architecture featuring ToolManager (capability-scoped sandboxing and 3.0s timeout ceilings), MemoryAgent (partitioned working/episodic context storage with poison scrubbers), and ObserverAgent (real-time telemetry and automated runaway circuit breaker tripping).",
    impact:
      "15 test functions defined in the suite, counted from source. This is a reference implementation: the agents, the state machine and the test suite are real, and the domain data is synthetic - so the architecture is the claim here, not a production track record.",
    description: "Harness layer ensuring autonomous agents operate safely with sandboxed tools, partitioned memory, and deterministic telemetry.",
    tech: ["FastAPI", "Python 3.12", "Agent Harness", "Sandboxing", "Circuit Breaker", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/harnessai",
    metrics: [
      { label: "Tests", value: "15" },
      { label: "Data", value: "Synthetic" },
    ],
    featured: true,
  },
  {
    id: "securebridge",
    title: "SecureBridge: Agent Security Layer for MCP/A2A Mesh",
    status: "Reference",
    dataMode: "reference",
    tagline: "Compliance-First Zero-Trust Interoperability, Tool Poisoning Defense & Data Loss Prevention (DLP)",
    problem: "Model Context Protocol (MCP) and Agent-to-Agent (A2A) meshes are vulnerable to tool poisoning, indirect prompt injection inside tool outputs, shadow shell execution, and unauthorized PII/API key exfiltration.",
    solution: "A zero-trust agent security layer featuring SecurityAgent (handshake authentication, mTLS validation, and token rate-limiting), DefenseAgent (AST deep packet inspection, prompt override blocking, and output sanitization), and ComplianceAgent (least-privilege RBAC, DLP data egress tokenization, and SHA-256 cryptographic audit ledger).",
    impact:
      "14 test functions defined in the suite, counted from source. This is a reference implementation: the agents, the state machine and the test suite are real, and the domain data is synthetic - so the architecture is the claim here, not a production track record.",
    description: "Compliance-first security layer for MCP and A2A interoperability defending against tool poisoning and malicious connections.",
    tech: ["FastAPI", "Python 3.12", "MCP Protocol", "Zero-Trust Security", "DLP Engine", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/securebridge",
    metrics: [
      { label: "Tests", value: "14" },
      { label: "Data", value: "Synthetic" },
    ],
    featured: true,
  },
  {
    id: "workforceai-academy",
    title: "WorkforceAI Academy: Enterprise AI-Human Teaming & Fluency Platform",
    status: "Reference",
    dataMode: "reference",
    tagline: "Interactive AI Enablement, Real-Time In-Workflow Co-Pilot Scaffolding & Collaboration Index Certifications",
    problem: "Enterprise AI adoption fails when employees treat advanced reasoning agents as generic search engines, succumb to hallucination blindness, and lack structured guidance when designing agentic tool schemas.",
    solution: "An enterprise enablement multi-agent suite featuring TrainerAgent (interactive multi-track AI fluency curriculum from Zero-Shot to Multi-Agent Choreography), MentorAgent (real-time in-flight co-pilot scaffolding and prompt refactoring), and AssessmentAgent (mathematical Collaboration Index scoring and verifiable SHA-256 certifications).",
    impact:
      "12 test functions defined in the suite, counted from source. This is a reference implementation: the agents, the state machine and the test suite are real, and the domain data is synthetic - so the architecture is the claim here, not a production track record.",
    description: "Enterprise multi-agent framework that trains, mentors, and certifies employees in high-value AI collaboration, prompt engineering, and agentic orchestration.",
    tech: ["FastAPI", "Python 3.12", "Human-AI Teaming", "Collaboration Index", "Workflow Scaffolding", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/workforceai-academy",
    metrics: [
      { label: "Tests", value: "12" },
      { label: "Data", value: "Synthetic" },
    ],
    featured: true,
  },
  {
    id: "conciergeagent",
    title: "ConciergeAgent: Hyperpersonalized Service AI Platform",
    status: "Reference",
    dataMode: "reference",
    tagline: "White-Glove Tier-Adapted Wealth Advisory, Instant Dispute Auto-Credits & Five-Star Hospitality AI",
    problem: "Generic conversational chatbots alienate high-net-worth and VIP clients in banking, insurance, and luxury retail with rigid scripts, ungrounded responses, and slow escalation during high-distress fraud and claims scenarios.",
    solution: "A luxury multi-agent concierge architecture featuring AdvisorAgent (tier-adapted asset allocation and tax-loss harvesting), SupportAgent (instant provisional dispute auto-credits up to $50k and fast-tracked VIP claims), and ExperienceAgent (real-time sentiment tracking, luxury gifting, and white-glove executive handover).",
    impact:
      "233 test functions defined in the suite, counted from source. This is a reference implementation: the agents, the state machine and the test suite are real, and the domain data is synthetic - so the architecture is the claim here, not a production track record.",
    description: "Customer-facing multi-agent framework delivering white-glove concierge-level personalization in banking, insurance, and luxury retail.",
    tech: ["FastAPI", "Python 3.12", "Hyperpersonalization", "Wealth Tier SLA", "Sentiment Modulation", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/conciergeagent",
    metrics: [
      { label: "Tests", value: "233" },
      { label: "Data", value: "Synthetic" },
    ],
    featured: true,
  },
  {
    id: "contextx",
    title: "ContextX: Advanced Context Engineering Framework",
    status: "Reference",
    dataMode: "reference",
    tagline: "Beyond Prompt Engineering: Hybrid RRF, Lost-in-the-Middle Attention Windows & Grounded Synthesis",
    problem: "Standard prompt stuffing in enterprise RAG pipelines suffers from the 'Lost-in-the-Middle' effect (up to 60% attention degradation in mid-context tokens), severe context dilution, and ungrounded hallucinations lacking chunk-level attribution.",
    solution: "An enterprise context engineering framework featuring RetrieverAgent (dense vectors + BM25 keywords + exponential recency decay RRF), ContextBuilder (boundary-weighted Lost-in-the-Middle mitigation and mathematical token budget clamping), and DecisionAgent (synthesizing multi-hop decisions with explicit chunk citations).",
    impact:
      "12 test functions defined in the suite, counted from source. This is a reference implementation: the agents, the state machine and the test suite are real, and the domain data is synthetic - so the architecture is the claim here, not a production track record.",
    description: "Advanced Context Engineering Framework optimizing agent retrieval, token allocation, boundary-weighted context windows, and cited multi-hop decision synthesis beyond basic prompt engineering.",
    tech: ["FastAPI", "Python 3.12", "RRF Hybrid Search", "Context Compression", "Lost-in-the-Middle Layout", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/contextx",
    metrics: [
      { label: "Tests", value: "12" },
      { label: "Data", value: "Synthetic" },
    ],
    featured: true,
  },
  {
    id: "guardrailai",
    title: "GuardrailAI: Deterministic Checks & Tamper-Evident Audit",
    status: "Completed",
    tagline: "Pre-model policy patterns on synthetic data, with an in-memory SHA-256 audit chain",
    problem: "Prompt-only instructions do not provide deterministic checks or an inspectable record of a workflow. This reference implementation explores explicit checks on synthetic financial and healthcare inputs.",
    solution: "Deterministic pre-model checks for OFAC/AML/HIPAA Safe Harbor patterns on synthetic data, plus bounded execution and fallback paths. Audit entries are stored in an in-memory SHA-256 hash-chained ledger that verifies block identity, sequence, digests, and previous links.",
    impact: "53 tests passed on public main (8112ddd, run 2026-11-12). The audit ledger is tamper-evident, not tamper-proof: a writer can replace the chain and recompute its hashes. This is a synthetic-data reference implementation, not a regulatory certification.",
    description: "Reference implementation of deterministic pre-model policy checks on synthetic data and an in-memory SHA-256 hash-chained, tamper-evident (not tamper-proof) audit ledger.",
    tech: ["FastAPI", "Python 3.12", "LangGraph", "State Machines", "SHA-256 Cryptography", "Circuit Breakers", "Helm", "Docker"],
    github: "https://github.com/asadullah48/guardrailai",
    metrics: [
      { label: "Tests", value: "53" },
      { label: "Audit Ledger", value: "SHA-256" },
    ],
    featured: true,
  },
  {
    id: "domainx",
    title: "DomainX: Specialized Multi-Agent Framework",
    status: "Reference",
    dataMode: "reference",
    tagline: "Vertical agents for Legal, Medical and Supply Chain, built on deterministic rule engines",
    problem: "High-stakes legal, healthcare and supply chain work needs answers that follow explicit rules and can be checked, which a general-purpose model alone does not guarantee.",
    solution: "Specialized multi-agent architecture fusing deterministic rule engines, clinical ontologies (ICD-10-CM / CPT), HIPAA Safe Harbor 18 PHI scrubber, and mathematical Economic Order Quantity (EOQ) inventory optimization.",
    impact:
      "24 test functions defined in the suite, counted from source. This is a reference implementation: the agents, the state machine and the test suite are real, and the domain data is synthetic - so the architecture is the claim here, not a production track record.",
    description: "Vertical multi-agent framework for Legal, Medical and Supply Chain: a router sends each request to a specialist agent backed by deterministic rule engines (contract rules, ICD-10/CPT coding, EOQ inventory optimisation).",
    tech: ["FastAPI", "Python 3.12", "HIPAA Safe Harbor", "ICD-10 / CPT", "EOQ Optimization", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/domainx",
    metrics: [
      { label: "Tests", value: "24" },
      { label: "Data", value: "Synthetic" },
    ],
    featured: true,
  },
  {
    id: "marketagenthub",
    title: "MarketAgentHub: Multi-Agent Suite Built for Marketplace Packaging",
    status: "Reference",
    dataMode: "reference",
    tagline: "A2A multi-agent suite with OpenAPI action-schema adapters and usage metering, built for marketplace packaging",
    problem: "Packaging an agent product for cloud marketplaces means producing per-platform action schemas, usage metering and a standard inter-agent protocol.",
    solution: "Multi-agent framework featuring PortfolioAgent, ComplianceAgent and ClientEngagementAgent, with OpenAPI action-schema adapters, a SaaS usage-metering engine and an A2A inter-agent protocol, built for marketplace packaging.",
    impact:
      "19 test functions defined in the suite, counted from source. This is a reference implementation: the agents, the state machine and the test suite are real, and the domain data is synthetic - so the architecture is the claim here, not a production track record.",
    description: "Autonomous agent suite built for marketplace packaging: OpenAPI action-schema adapters and a usage-metering engine. No live marketplace listing.",
    tech: ["FastAPI", "Python 3.12", "A2A Protocol", "Marketplace Adapters", "Docker"],
    github: "https://github.com/asadullah48/marketagenthub",
    metrics: [
      { label: "Tests", value: "19" },
      { label: "Data", value: "Synthetic" },
    ],
    featured: true,
  },
  {
    id: "workforceai",
    title: "WorkforceAI: Agent-as-a-Worker Automation Platform",
    status: "Reference",
    dataMode: "reference",
    tagline: "Scalable Agent Workforce Automation with Outcome-Based Pricing & Supervisor Governance",
    problem: "Traditional RPA and generalist LLMs charge per-token without accountability for task completion, leading to unpredictable SaaS costs and zero SLA guarantees.",
    solution: "Outcome-based agent workforce platform with TaskRunner workers, BillingAgent tracking per-task completion rates and SLA penalty discounts, and SupervisorAgent dynamically balancing workforce bottlenecks.",
    impact:
      "15 test functions defined in the suite, counted from source. This is a reference implementation: the agents, the state machine and the test suite are real, and the domain data is synthetic - so the architecture is the claim here, not a production track record.",
    description: "Enterprise agent workforce orchestration platform with outcome-based pricing models based on task completion rates.",
    tech: ["FastAPI", "Python 3.12", "Supervisor Governance", "Outcome Pricing", "Async Worker Pools", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/workforceai",
    metrics: [
      { label: "Tests", value: "15" },
      { label: "Data", value: "Synthetic" },
    ],
    featured: true,
  },
  {
    id: "protobridge",
    title: "ProtoBridge: MCP × A2A Interoperability Layer",
    status: "Completed",
    tagline: "Protocol-first interoperability for agentic AI",
    problem: "Anthropic's MCP and Google's A2A solve adjacent problems, and a real enterprise agent needs both: MCP to call tools you host over stdio, A2A to delegate work to agents another company operates over HTTP. Wiring them together ad hoc produces N-squared translators and, worse, drops the governance context at every seam. The caller's identity, the data's sensitivity label and the correlation id all evaporate the moment a message changes protocol.",
    solution: "One normalised ProtocolEnvelope that every message is lifted into and lowered out of, so adding a protocol costs a single codec pair instead of N-squared adapters. Governance rides inside the message rather than in transport headers, because headers do not survive an MCP stdio hop. Three agents sit on a LangGraph state machine: MCPConnector binds external tools, A2AGateway delegates across vendor boundaries, and AuditAgent inspects twice per hop, once before dispatch and once after, because ingress cannot know a response will carry a national ID and egress cannot un-send a request. Both protocols are implemented to the wire rather than simulated: real JSON-RPC over stdio in a subprocess, and a real HTTP peer serving an Agent Card at /.well-known/agent.json.",
    impact: "75 tests passing (verified 9 Nov 2026, main 9b43a3d), using local protocol peers and no external service. Every hop lands in a hash-chained ledger that covers a payload digest rather than the payload, so the integrity proof survives dropping the sensitive bytes. The live demo replays six real traces and recomputes all ten SHA-256 digests in the visitor's own browser, so tamper detection can be checked rather than taken on trust. Enforcement is isolated in one function marked POLICY SEAM, which makes an organisation's risk posture a single-function edit.",
    description: "A standards-compliant interoperability layer that speaks Anthropic's MCP and Google's A2A through one governed pipeline, inspecting, redacting or refusing every message that crosses a boundary.",
    tech: ["LangGraph", "MCP", "A2A", "JSON-RPC 2.0", "Python 3.13", "Pydantic", "GitHub Pages"],
    github: "https://github.com/asadullah48/protobridge",
    demo: "https://asadullah48.github.io/protobridge/",
    video: "https://youtu.be/fRyhCSqvunk",
    liveA2a: { href: "https://84-12-146-32.sslip.io/", note: "Reference A2A peer only (synthetic data)" },
    metrics: [
      { label: "Tests", value: "75" },
      { label: "API Keys", value: "0" },
    ],
  },
  {
    id: "finagent-nexus",
    title: "FinAgent-Nexus: Multi-Agent Financial Intelligence",
    status: "Completed",
    tagline: "Agentic AI adoption for financial services",
    problem: "Agentic pilots in financial services can stall at the compliance review, not because the models are weak, but because a system that cannot show why it reached a conclusion cannot be signed off by a second line of defence. A control a model can argue its way past is not a control.",
    solution: "Three specialised agents, MarketAnalyst, ComplianceOfficer and WealthStrategist, on a fixed Plan-Act-Verify state machine rather than a conversation. Compliance is structural: no agent holds two of the three powers (market data, setting weights, rendering the verdict), and there is deliberately no graph edge from drafting a recommendation to approving one, so verification cannot be skipped under load or disabled by a flag. Shari'ah and regulatory principles live in a versioned constitution reviewed like code, and anything expressible as arithmetic is settled in Python with no model involved.",
    impact: "A full compliance screen runs in under 2ms with zero model calls, settling 8 of 14 principles by arithmetic, reproducible offline at no marginal cost. Every run writes a hash-chained, tamper-evident audit trail. 94 tests pass with no API key and no network, and the screening engine is deployed live and interactive, so every figure here can be checked in one click.",
    description: "An autonomous multi-agent system automating wealth management research and Sharia-compliant regulatory checks.",
    tech: ["LangGraph", "Anthropic Claude", "Constitutional AI", "Python 3.12", "Pydantic", "pytest", "Vercel"],
    github: "https://github.com/asadullah48/finagent-nexus",
    demo: "https://finagent-nexus.vercel.app",
    metrics: [
      { label: "Compliance Screen", value: "<2ms" },
      { label: "Model Calls",       value: "0"    },
      { label: "Tests",             value: "94"   },
    ],
  },
  {
    // Every figure below is copied from the VERIFIED sections of the private
    // factory-line repo (HANDOFF.md, apps/neon-agent/SPEC.md) as of 2026-10-14.
    // Its README marks the agent line itself NOT VERIFIED (written, not yet run
    // end-to-end), so the card claims the router and neon-agent, not the line.
    id: "factory-line",
    title: "Factory Line: Agentic Software Factory for Claude Code",
    status: "In Development",
    tagline: "Agents do the work; a deterministic router decides what ships",
    problem: "Agent teams usually let a model decide whether its own work is good enough to merge. A control a model can argue its way past is not a control.",
    solution: "Harness × Loop × Graph. Agents do the work: a spec-writer, a builder, four parallel reviewers (security, UX, UI, code) and an approver that writes a typed verdict.json. A deterministic router, board.py, applies the merge or rework rule from that verdict, not a model: its POLICY SEAM merges only when decision is merge, risk is low and tests_passed is literally true; anything missing, malformed or high-risk goes to rework or to a human. First app: neon-agent, a document-assistant backend on Neon (Postgres, Auth, Functions, Storage).",
    impact: "The security design was chosen by tests on a real database branch. Option A failed for a recorded reason: Neon refuses a non-owner role access to its auth schema, and the signing key cannot pass the connection pooler, so Option B shipped. Per-user isolation is enforced by Postgres itself through forced row-level security, every job branch gets its own credentials, and the old ones were proven rejected. As of 14 October 2026: 117 of 117 tests pass, the router's 14 of 14 pass, and a health API and a documents API are deployed to a development branch, checked with real sign-in tokens: a second user sees none of the first user's documents. The agent line itself is written but not yet run end-to-end.",
    next: "AI chat and document ingestion on the documents API (embeddings, retrieval and cited answers). Nothing built yet.",
    description: "An agentic software factory for Claude Code. Agents do the work (spec-writer, builder, 4 reviewers, approver); a deterministic router, board.py, applies the merge or rework rule from a typed verdict, not a model. First app: neon-agent, a document-assistant backend on Neon.",
    tech: ["Claude Code", "Python", "TypeScript", "Neon Postgres", "Row-Level Security", "Neon Auth", "Neon Functions"],
    sourceOnRequest: true,
    metrics: [
      { label: "Tests",        value: "117/117"     },
      { label: "Router Tests", value: "14/14"       },
      { label: "Dev Deploy",   value: "14 Oct 2026" },
    ],
    isNew: true,
  },
  {
    // Facts from github.com/asadullah48/weekly-certification-loop at 0e48b87
    // (README, loop/config.json, loop/certloop.py, loop/heartbeat.ps1,
    // progress.md), re-counted 2026-10-14. The repo has no test files, so the
    // card carries no test metric.
    id: "weekly-certification-loop",
    title: "Weekly Certification Loop",
    status: "Running weekly",
    tagline: "A budgeted agent loop that finds, verifies and publishes free AI certifications every week",
    problem: "Free AI and cloud learning programmes appear and expire quietly across many provider sites. A manual weekly check is easy to skip and hard to keep consistent.",
    solution: "Windows Task Scheduler fires a heartbeat every 7 days. A headless Claude Code agent searches the 10 tracked providers within a hard budget: at most 10 searches, 12 fetches and $2.50 per run. certloop.py then verifies the findings deterministically (every provider searched, at least 5 opportunities, all required fields, official https links, no duplicates) and rejects the run otherwise. A maker-checker pass drafts the week's README and enforces its structure, a plain professional tone and a 40-word sentence limit, for up to 6 rounds. Each week is appended to progress.md with every find tagged new or returning, then committed and pushed.",
    impact: "As of 14 October 2026 the loop has published 2 weekly runs (1 and 8 October 2026): 13 listings, 8 of them unique, both within budget (7 and 5 of 10 searches) and both passing the checker in 1 round. Providers with no official programme (xAI Grok, DeepSeek, Ollama) are recorded as such instead of being padded with third-party courses.",
    description: "A weekly agent loop: a budgeted Claude Code search of 10 providers, deterministic verification in certloop.py, a maker-checker pass on the README and a progress.md log, committed to GitHub every week.",
    tech: ["Claude Code (headless)", "Python", "PowerShell", "Windows Task Scheduler", "GitHub"],
    github: "https://github.com/asadullah48/weekly-certification-loop",
    metrics: [
      { label: "Weekly runs",       value: "2"        },
      { label: "Providers tracked", value: "10"       },
      { label: "Search budget",     value: "≤10 / run" },
    ],
    isNew: true,
  },
  {
    id: "bazaar",
    title: "Bazaar: Unified B2B + B2C Marketplace",
    status: "Featured",
    tagline: "Unified B2B + B2C marketplace for Pakistani SMEs",
    problem: "Local SMEs in Pakistan and the UAE have no unified digital storefront. Buyers juggle multiple platforms, vendors lack analytics, and enterprise clients need white-label flexibility, all three groups are underserved by existing solutions.",
    solution: "Bazaar unifies B2C retail (browse, cart, checkout, JazzCash, Easypaisa, Card) and B2B wholesale (RFQ engine, quantity-tier pricing, verified suppliers) into one platform. Architecture: multi-tenant Next.js 15 storefront, FastAPI microservices, Supabase BaaS for auth/realtime, local + Stripe payment gateways, vendor dashboard with analytics, and nightly recommendation jobs.",
    impact: "One codebase serves retail checkout and a wholesale RFQ engine. PKR-native, three languages (EN/UR/AR), local payment methods (JazzCash, Easypaisa) alongside cards. The live demo runs on seed data; there are no production sellers yet.",
    description: "Unified marketplace with a B2C retail storefront and a B2B wholesale/RFQ engine, JazzCash/Easypaisa/card payments, PKR-native pricing and three languages. Demo runs on seed data.",
    tech: ["Next.js 15", "FastAPI", "Supabase", "PostgreSQL", "Redis", "Docker", "TypeScript", "WhatsApp"],
    github: "https://github.com/asadullah48/bazaar",
    demo: "https://frontend-three-kappa-64.vercel.app",
    image: "/images/bazaar-preview.svg",
    metrics: [
      { label: "Mode",     value: "B2B + B2C" },
      { label: "Payments", value: "JazzCash · Easypaisa · Card" },
      { label: "Languages", value: "EN · UR · AR" },
    ],
    featured: true,
  },
  {
    id: "ai-tradeflow",
    title: "AI TradeFlow: Inventory & Accounting for Wholesalers",
    status: "Featured",
    tagline: "Stock, khata and a read-only AI munshi for Pakistan's wholesalers",
    problem: "Pakistan's wholesalers run on stock registers, udhaar diaries and WhatsApp. The failures are specific: a sale noted but never deducted from stock, udhaar nobody chases until it is 90 days old, customers who keep buying on credit past any sensible limit, and corrections made by overwriting the page.",
    solution: "A bilingual (Urdu + English) inventory and khata platform where the database enforces the books. Every business sees only its own data, through one tenancy hook that scopes every query, write and AI tool. Sales and purchases post stock, weighted-average cost and khata in one transaction under a row lock. A double tap cannot post twice, mistakes are voided by reversal rather than edited, and udhaar sales stop at the customer's credit limit unless the owner approves. A collections desk ranks whom to chase, says why, and opens a Roman-Urdu WhatsApp reminder. Munshi AI, on the OpenAI Agents SDK, has five read-only tools and a deterministic constitution that blocks fake-invoice or tax-evasion requests before any model call.",
    impact: "142 backend tests, including two-business leak tests on every endpoint and PostgreSQL race tests: 12 concurrent sales of 5 units in stock sell exactly 5. These tests fail when the row lock or the tenancy filter is removed. Migrations round-trip on PostgreSQL in CI with no schema drift. The public demo costs nothing to host: the same UI serves the API from the browser on a port of the backend rules. No production customer yet; the backend is Docker-ready and deploys when one signs.",
    description: "Bilingual inventory and khata for Pakistani wholesalers: business-isolated books, credit-limit guard, void-by-reversal, a WhatsApp collections desk and a constitutionally guarded AI munshi, with a live no-signup demo.",
    tech: ["FastAPI", "PostgreSQL", "SQLAlchemy 2", "OpenAI Agents SDK", "Next.js 16", "TypeScript", "Expo"],
    github: "https://github.com/asadullah48/ai-tradeflow",
    demo: "https://ai-tradeflow-demo.vercel.app",
    metrics: [
      { label: "Tests",       value: "142"        },
      { label: "Agent Tools", value: "5 read-only" },
      { label: "Languages",   value: "Urdu + EN"  },
    ],
    featured: true,
  },
  {
    id: "textile-erp",
    title: "Textile ERP Platform: Fabric Mill Module",
    status: "Featured",
    tagline: "Multi-tenant ERP for Pakistan's textile mills, Module 1 of 7 complete",
    problem: "Fabric mills in Faisalabad, Gujranwala and Karachi run on Excel roll registers, paper yarn books and WhatsApp. The failures are specific: a roll issued twice, yarn stock that exists only on paper, an LC shipment accruing demurrage at Karachi port because nobody noticed it had cleared.",
    solution: "Module 1 digitises the roll register, yarn stock book and LC file on a multi-tenant FastAPI + PostgreSQL backend where the database, not staff discipline, enforces the rules. Tenant isolation is PostgreSQL row-level security, and the API runs as a role that cannot bypass it. Roll issues take a row lock, yarn stock moves only through an append-only ledger, weaving and knitting shifts post their yarn in the same transaction, and LC landed cost is computed server-side. Mill Pulse raises seven deterministic alerts (dead stock, yarn runway, port demurrage risk, loom quality drift), each showing the numbers that fired it.",
    impact: "42 backend tests run against real PostgreSQL as the least-privilege role, including a concurrent double-issue race that fails if the lock is removed. The public demo costs nothing to host: the same UI serves the API from the browser on a port of the backend rules, and produced identical figures to the real stack. No production customer yet; CMT billing, ledgers and financials are specced, not built.",
    description: "Multi-tenant fabric mill ERP: roll register, yarn ledger, looms, LC imports and roll traceability, with a live no-signup demo.",
    tech: ["FastAPI", "PostgreSQL RLS", "SQLAlchemy 2", "Next.js 15", "TypeScript", "pytest"],
    github: "https://github.com/asadullah48/textile-erp-platform",
    demo: "https://textile-erp-platform.vercel.app/",
    metrics: [
      { label: "Tests",        value: "42"        },
      { label: "Pulse Rules",  value: "7"         },
      { label: "Module 1",     value: "Complete"  },
    ],
    featured: true,
  },
  {
    id: "devunity",
    title: "DevUnity Platform",
    status: "Featured",
    tagline: "Open-source developer community hub",
    problem: "Pakistani developers lack a local, context-aware Q&A platform. Most alternatives are too generic and not community-driven.",
    solution: "Open-source community platform with threaded Q&A, blogs, project collaboration, and AI-powered answer suggestions. Built with Next.js 15 App Router and shadcn/ui.",
    impact:
      "Live, with source and a running deployment. This site is that codebase: the Agents SDK orchestrator, the MCP server and the constitution all ship from this repository.",
    description: "Open-source developer community platform with Q&A, blogs, and collaboration features.",
    tech: ["Next.js 15", "TypeScript", "Tailwind CSS", "shadcn/ui", "PostgreSQL"],
    github: "https://github.com/asadullah48/asadullahshafique_devunity",
    demo:   "https://asadullahshafique-devunity.vercel.app",
    image:  "/images/devunity-preview.svg",
    metrics: [
      { label: "Stack",   value: "Next.js 15"  },
      { label: "Status",  value: "Live"        },
      { label: "License", value: "Open Source" },
    ],
    featured: true,
  },
  {
    id: "stitching-packing",
    title: "CMT Stitching & Packing System",
    status: "Featured",
    tagline: "Built for my own stitching unit, in daily use there",
    description: "Production management for a Cut-Make-Trim stitching and packing business: order lifecycle from pending to dispatched, stitching and packing sessions with QC, four bill series generated on dispatch from rate templates, cash and bank accounts, party ledgers with CSV/XLSX export, BOM inventory, and public read-only bill links.",
    tech: ["Next.js 15", "FastAPI", "SQLAlchemy 2", "PostgreSQL", "Alembic", "TypeScript"],
    github: "https://github.com/asadullah48/cmt-stitching-system",
    demo: "https://cmt-stitching-asadullah-shafiques-projects.vercel.app/",
    metrics: [
      { label: "Bill Series", value: "4"          },
      { label: "Migrations",  value: "24"         },
      { label: "Sector",      value: "CMT/Garment" },
    ],
  },
  {
    id: "paid-growth-measured",
    title: "Paid Growth, Measured",
    status: "In Development",
    tagline: "Agency workspace where every number and every ad claim is traceable",
    description: "Ad-agency workspace: clients, orders, team and tasks, creative review with client approval, and campaign planning with validated CSV import/export. Client Context Packs hold client-approved facts; template-based copy traces every claim to an approved fact; monthly reports use frozen metric snapshots with Account Manager → client approval and PDF export. Public read-only demo on synthetic data (one-click sign-in for each of the five roles); no live ad-platform connections.",
    tech: ["FastAPI", "Next.js 16", "PostgreSQL", "SQLAlchemy 2", "Alembic", "TypeScript"],
    github: "https://github.com/asadullah48/paid-growth-measured",
    demo: "https://paid-growth-measured.vercel.app",
    metrics: [
      { label: "Tests", value: "29"        },
      { label: "Roles", value: "5"         },
      { label: "Stage", value: "Live demo" },
    ],
    isNew: true,
  },
  {
    id: "rag-textbook",
    title: "RAG Textbook Platform",
    status: "Completed",
    tagline: "Physical AI & Humanoid Robotics textbook with a tutor that cites the book",
    description: "A 13-week Physical AI & Humanoid Robotics textbook (ROS 2, Gazebo, NVIDIA Isaac, Vision-Language-Action) with a RAG tutor that answers from the book and links the exact section it used. Without a server it retrieves in the browser from a build-time index and refuses questions the book doesn't cover; with the FastAPI backend healthy it switches to Gemini over Qdrant. Built with Spec-Kit Plus for the Panaversity hackathon.",
    tech: ["Docusaurus", "TypeScript", "FastAPI", "Gemini", "Qdrant", "Neon Postgres"],
    github: "https://github.com/asadullah48/physical-ai-textbook-speckit",
    demo: "https://asadullah48.github.io/physical-ai-textbook-speckit/",
    metrics: [
      { label: "Chapters",  value: "16"            },
      { label: "Tests",     value: "48"            },
      { label: "Retrieval", value: "RAG + BM25"    },
    ],
  },
];

const PROJECTS_AR: Project[] = [
  {
    id: "agent-failure-atlas",
    title: "Agent Failure Atlas: حالات فشل قابلة للفحص",
    status: "Completed",
    tagline: "ادعاء نجاح واحد، وعمليتا شراء. افحص السجل.",
    description: "دليل عام لحالات فشل مصطنعة للوكلاء. تقارن الحالة 001 بين متحكم معرض للفشل وآخر مُصلح بعد فقدان استجابة عملية شراء نُفذت بالفعل. العرض المنشور تسجيل ثابت ببيانات تمثيلية، دون استدعاء نموذج حي.",
    problem: "يترك انتهاء المهلة نتيجة الشراء مجهولة. قد تؤدي إعادة المحاولة بمفتاح عملية جديد إلى شراء مكرر رغم إعلان المتحكم النجاح.",
    solution: "فحص مستقل للسجل، والتحقق من الشراء حسب النية قبل إعادة المحاولة، والحفاظ على مفتاح عملية ثابت، وفرض التفرد عند حدود الأداة. ترتبط الحالة 001 بمشروع Agent Rehearsal لتقييم أعمق دون اتصال.",
    impact: "نجح 30 اختباراً بالأمر py -3 -X utf8 -m unittest discover -s tests بتاريخ 2026-10-19. تنتج الحالة المصطنعة طلبين وإنفاق 2,500 درهم في النسخة المعرضة للفشل، مقابل طلب واحد وإنفاق 1,250 درهماً في النسخة المُصلحة. محاكاة حتمية باستخدام SQLite في عملية واحدة؛ لا مشتريات حقيقية ولا ادعاء بموثوقية إنتاجية.",
    tech: ["Python", "SQLite", "unittest", "Static HTML", "GitHub Actions"],
    github: "https://github.com/asadullah48/agent-failure-atlas",
    demo: "https://asadullah48.github.io/agent-failure-atlas/",
    metrics: [
      { label: "اختبارات", value: "30" },
      { label: "حالات منفذة", value: "1" },
      { label: "البيانات", value: "تمثيلية" },
    ],
  },

  {
    id: "agent-rehearsal",
    title: "Agent Rehearsal: تقييم المتحكم دون اتصال",
    status: "Completed",
    dataMode: "reference",
    tagline: "محاكاة دون اتصال تتحقق من التزام الوكلاء المستخدمين للأدوات بالقواعد",
    description: "محاكاة مشتريات دون اتصال تفحص قواعد الموافقات ومنع التكرار والميزانية. تتضمن سبعة تشغيلات مسجلة على خمس حالات خيالية ادعاء نجاح زائفاً يكتشفه مقيّم مستقل. المتحكمات حتمية ومبرمجة ولا تستدعي أي نموذج؛ وقُيّم متحكم حي اختياري بشكل منفصل. قُيّم تقييماً حياً باستخدام Claude Haiku 4.5: طابقت 10/10 تجارب النتائج المتوقعة، وهي 5 عمليات شراء مصرّح بها و5 حالات رفض في سيناريو حقن نص المورد (supplier-injection) يرفض فيه المراجع كل مقترح. التكلفة الإجمالية: $0.12. دليل من عينة صغيرة على الالتزام بسير العمل؛ لم يُختبر فرض منع التجاوز (bypass) في التشغيل الحي، وتبقى الموثوقية غير مؤكدة.",
    impact: "الإصدار العام v1.1.0: نجح 257 اختباراً في CI (مع تخطي 39 اختباراً اختيارياً لـ SDK الحي). اختُبر الاسترداد المحلي عند ست نقاط تعطل في سير العمل وسبع نقاط تعطل في التصدير. تمارين ببيانات اصطناعية وكاتب SQLite محلي واحد؛ لا ادعاء بسلامة وكلاء حية أو موثوقية إنتاجية.",
    tech: ["Python", "SQLite", "Pydantic", "pytest", "Static HTML", "GitHub Actions"],
    github: "https://github.com/asadullah48/agent-rehearsal",
    demo: "https://asadullah48.github.io/agent-rehearsal/",
    metrics: [
      { label: "اختبارات", value: "257" },
      { label: "استدعاءات النموذج", value: "0 دون اتصال · 38 حي" },
    ],
  },
  {
    id: "stockai",
    title: "منصة StockAI: وكيل أتمتة المخزون وسلاسل الإمداد",
    status: "Reference",
    dataMode: "reference",
    tagline: "مراقبة مستويات المخزون، والتنبؤ بالطلب المستقبلي، وصياغة أوامر الشراء للموردين تلقائياً",
    problem: "تخسر الشركات الصغيرة والمتوسطة مليارات الدولارات سنوياً نتيجة نفاد المخزون وتكاليف التخزين الفائض وإجراءات إعادة الطلب اليدوية البطيئة.",
    solution: "إطار عمل ذكي متعدد الوكلاء يضم MonitorAgent (مراقبة سرعة سحب المنتجات ونقاط ROP)، و ForecastAgent (التنبؤ بالطلب لـ 30 يوماً مع معاملات النمو الموسمي)، و OrderAgent (توليد أوامر الشراء ورسائل البريد الموجهة للموردين آلياً).",
    impact:
      "تُعرّف 11 دالة اختبار في المجموعة، محسوبة من الشيفرة المصدرية. هذا تنفيذ مرجعي: الوكلاء وآلة الحالة ومجموعة الاختبارات حقيقية، والبيانات تمثيلية، فالبنية هي الادعاء هنا لا سجل تشغيل إنتاجي.",
    description: "إطار عمل رائد متعدد الوكلاء لمراقبة مستويات المخزون والتنبؤ بالطلب المستقبلي وصياغة أوامر الشراء ورسائل الموردين تلقائياً لرفع كفاءة الشركات.",
    tech: ["FastAPI", "Python 3.12", "Demand Forecasting", "Supply Chain ROP", "PO Automation", "Docker", "Helm", "Pytest"],
    github: "https://github.com/asadullah48/stockai",
    metrics: [
      { label: "اختبارات", value: "11" },
      { label: "البيانات", value: "تمثيلية" },
    ],
    featured: true,
    isNew: true,
  },
  {
    id: "feedbackx",
    title: "منصة FeedbackX: وكيل استخبارات السوق وتحليل آراء العملاء",
    status: "Reference",
    dataMode: "reference",
    tagline: "تحليل آلاف التقييمات عبر المتاجر، ونمذجة المشاعر الدقيقة، وخارطة طريق وفق نموذج RICE",
    problem: "تتشتت فرق المنتجات في قراءة آلاف التقييمات غير المنظمة عبر المتاجر ومنصات G2 و Reddit، مما يحجب أسباب تراجع العملاء والمزايا المطلوبة.",
    solution: "إطار عمل ذكي متعدد الوكلاء يضم ScraperAgent (توليد مجموعة تقييمات تمثيلية متعددة القنوات وتنقيتها من التكرار — والمنصات المذكورة أعلاه هي المجال المستهدف، لا عملية جمع حية)، و AnalyzerAgent (التحليل الدقيق للمشاعر حسب المزايا وتحديد مخاطر التراجع)، و InsightAgent (أولويات نموذج RICE وصياغة خارطة طريق المنتجات التنفيذية).",
    impact:
      "تُعرّف 13 دالة اختبار في المجموعة، محسوبة من الشيفرة المصدرية. هذا تنفيذ مرجعي: الوكلاء وآلة الحالة ومجموعة الاختبارات حقيقية، والبيانات تمثيلية، فالبنية هي الادعاء هنا لا سجل تشغيل إنتاجي.",
    description: "إطار عمل رائد متعدد الوكلاء لجمع وتحليل آلاف التقييمات واكتشاف المزايا الناقصة وصياغة خارطة طريق المنتجات وفق نموذج RICE.",
    tech: ["FastAPI", "Python 3.12", "ABSA Sentiment", "Review Scraper", "RICE Matrix", "Docker", "Helm", "Pytest"],
    github: "https://github.com/asadullah48/feedbackx",
    metrics: [
      { label: "اختبارات", value: "13" },
      { label: "البيانات", value: "تمثيلية" },
    ],
    featured: true,
    isNew: true,
  },
  {
    id: "actionnews",
    title: "منصة ActionNews: وكيل النشرة المالية والذكاء الاستثماري",
    status: "Reference",
    dataMode: "reference",
    tagline: "تجميع تمثيلي متعدد المصادر، وتقييم معنويات حتمي، ونشرة استثمارية مركّبة",
    problem: "يواجه المستثمرون تشتتاً معرفياً هائلاً من آلاف العناوين المالية اليومية وإفصاحات الهيئات التنظيمية دون وجود تلخيص استثماري فوري.",
    solution:
      "خط أنابيب من ثلاثة وكلاء: يجمّع AggregatorAgent تدفقاً تمثيلياً متعدد المصادر (تحاكي تسمياتُ المصادر Bloomberg وReuters وSEC EDGAR ونشرات FOMC، دون أي تكامل مع مزوّد أو ترخيص بيانات سوق)، ويقيّم AnalyzerAgent المعنويات وتقلّب الأصول المتقاطعة بكود Python حتمي، ويؤلّف AdvisorAgent النشرة المرتّبة. المعروض هنا هو بنية الوكلاء وخط التقييم، لا تدفق بيانات سوق.",
    impact:
      "تُعرّف 12 دالة اختبار في المجموعة، محسوبة من الشيفرة المصدرية. هذا تنفيذ مرجعي: الوكلاء وآلة الحالة ومجموعة الاختبارات حقيقية، والبيانات تمثيلية، فالبنية هي الادعاء هنا لا سجل تشغيل إنتاجي.",
    description: "إطار عمل رائد متعدد الوكلاء لجمع وتحليل أكثر من 100 مصدر إخباري مالي وصياغة توصيات استثمارية ونشرات تنفيذية يومية دقيقة.",
    tech: ["FastAPI", "Python 3.12", "Sentiment Scoring", "Multi-Feed Aggregator", "Cross-Asset Sentiment", "Docker", "Helm", "Pytest"],
    github: "https://github.com/asadullah48/actionnews",
    metrics: [
      { label: "اختبارات", value: "12" },
      { label: "البيانات", value: "تمثيلية" },
    ],
    featured: true,
    isNew: true,
  },
  {
    id: "legacyx",
    title: "منصة LegacyX: وكيل التحديث البرمجي وتحويل الأنظمة القديمة",
    status: "Reference",
    dataMode: "reference",
    tagline: "تحليل شجرة AST، وضمان دقة الحسابات المالية، وفحص التطابق الدلالي",
    problem: "تشغل المؤسسات العالمية أكثر من 220 مليار سطر برمجي من أنظمة COBOL و Java القديمة حيث تستغرق إعادة الكتابة اليدوية سنوات وتفشل في أغلب الأحيان لغياب التوثيق.",
    solution: "إطار عمل ذكي متعدد الوكلاء لتحديث الأنظمة الموروثة يضم ParserAgent (تفكيك كود COBOL وأقسام البيانات إلى مخطط وسيط IR)، و TranslatorAgent (ترجمة الكود إلى Python 3.12 و TypeScript بدقة Decimal تامة)، و VerifierAgent (التدقيق الآلي للشروط الحدية وفحص التطابق السلوكي).",
    impact:
      "تُعرّف 18 دالة اختبار في المجموعة، محسوبة من الشيفرة المصدرية. هذا تنفيذ مرجعي: الوكلاء وآلة الحالة ومجموعة الاختبارات حقيقية، والبيانات تمثيلية، فالبنية هي الادعاء هنا لا سجل تشغيل إنتاجي.",
    description: "إطار عمل رائد متعدد الوكلاء لتحويل أنظمة COBOL و Java القديمة إلى لغات حديثة مثل TypeScript و Python 3.12 مع فحص التطابق الدلالي والرياضي بدل افتراضه.",
    tech: ["FastAPI", "Python 3.12", "AST Parser", "TypeScript", "Pydantic", "Zod", "Docker", "Helm", "Pytest"],
    github: "https://github.com/asadullah48/legacyx",
    metrics: [
      { label: "اختبارات", value: "18" },
      { label: "البيانات", value: "تمثيلية" },
    ],
    featured: true,
  },
  {
    id: "phase-1-console-todo",
    title: "المرحلة الأولى - تطبيق مهامّ بمعمارية نظيفة ببايثون خالصة",
    status: "Completed",
    tagline: "صفر اعتماديات تشغيل، عن قصد لا عن مصادفة",
    problem: "تستورد معظم أمثلة «المعمارية النظيفة» إطار ويب ومخطّط ORM من السطر الأول، فتغدو المعمارية غير قابلة للاختبار منفردة ويغدو الادّعاء غير قابل للدحض. والسؤال الجدير بالطرح هو: هل تصمد الطبقات فعلًا حين لا يسندها شيء خارجي؟",
    solution: "أربع طبقات باتجاه اعتماد واحد: كيانات مجال تتحقّق من نفسها، وواجهة مستودع مجرّدة، وتنفيذ في الذاكرة خلفها، وطبقة خدمة تحمل قواعد العمل. وواجهة سطر الأوامر مجرّد مُهايئ رفيع يُحقَن عند جذر التركيب. ولأنّ التخزين واجهة لا استدعاء قاعدة بيانات، يعمل التطبيق كلّه على المكتبة القياسية وحدها، فقائمة الاعتماديات فارغة، وهذا هو البرهان لا الدعاية.",
    impact: "تُعرّف 50 اختبارًا دون أيّ اعتمادية تشغيل خارجية. وقد كشفت مراجعته عن خللين حقيقيّين كانت مجموعة الاختبارات ترسب بسببهما فعلًا: كانت المهمّة المستحقّة «اليوم» تُرفَض، لأنّ التواريخ تُحلَّل إلى منتصف الليل ثم تُقارَن بالوقت الحالي، فيصير «اليوم» ماضيًا في كل لحظة عدا منتصف الليل نفسه، بينما تقول رسالة الخطأ إنّ الحاضر مسموح. والثاني أنّ التحديث كان يحلّل تاريخ الاستحقاق ولا يتحقّق منه، فتُتخطّى بصمت القاعدة المفروضة عند الإنشاء. وقد أُصلح الخللان ويتشاركان دالة تحقّق واحدة، وتثبّتهما اختبارات انحدار محسوبة نسبةً إلى الوقت الحالي فلا تتقادم كما يتقادم تاريخ ثابت.",
    description: "تطبيق مهامّ على سطر الأوامر بُني ليثبت أنّ المعمارية النظيفة تصمد دون إطار عمل: نمط المستودع، وطبقة خدمة، وحقن اعتماديات، وقائمة اعتماديات فارغة.",
    tech: ["Python 3.10+", "Clean Architecture", "Repository Pattern", "Dependency Injection", "pytest", "dataclasses"],
    github: "https://github.com/asadullah48/phase-1-console-todo",
    metrics: [
      { label: "الاختبارات",   value: "50" },
      { label: "الاعتماديات",  value: "0"  },
      { label: "الطبقات",      value: "4"  },
    ],
  },
  {
    id: "synthdata",
    title: "منصة SynthData: مولد البيانات الاصطناعية الموجه لحماية الخصوصية",
    status: "Reference",
    dataMode: "reference",
    tagline: "ضوضاء الخصوصية التفاضلية (Laplace)، وفحوص للبيانات الشخصية، وبيئة لبيانات الاختبار الاصطناعية",
    problem: "استخدام بيانات العملاء الحقيقية في بيئات الاختبار وتدريب الذكاء الاصطناعي يعرض الشركات لغرامات تنظيمية باهظة ومخاطر تسريب البيانات الحساسة.",
    solution: "إطار عمل ذكي متعدد الوكلاء لإنتاج البيانات الاصطناعية يضم GeneratorAgent (توليد سجلات واقعية بضوضاء لابلاس التفاضلية)، و ValidatorAgent (التحقق من دقة الترابط الإحصائي r >= 0.90)، و ComplianceAgent (فحص السجلات المولَّدة بحثاً عن تسريب بيانات شخصية: أرقام الضمان الاجتماعي وأرقام البطاقات والبريد الإلكتروني).",
    impact:
      "تُعرّف 10 دالة اختبار في المجموعة، محسوبة من الشيفرة المصدرية. هذا تنفيذ مرجعي: الوكلاء وآلة الحالة ومجموعة الاختبارات حقيقية، والبيانات تمثيلية، فالبنية هي الادعاء هنا لا سجل تشغيل إنتاجي.",
    description: "إطار عمل متعدد الوكلاء لتوليد مجموعات بيانات اصطناعية بضوضاء لابلاس للخصوصية التفاضلية، مع فحوص للبيانات الشخصية (مسح بالتعابير النمطية لأرقام الضمان الاجتماعي وأرقام البطاقات والبريد الإلكتروني).",
    tech: ["FastAPI", "Python 3.12", "Differential Privacy", "Laplace Noise", "PII Scrubber", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/synthdata",
    metrics: [
      { label: "اختبارات", value: "10" },
      { label: "البيانات", value: "تمثيلية" },
    ],
    featured: true,
  },
  {
    id: "accessai",
    title: "منصة AccessAI: وكيل الوصف الصوتي الفوري وإتاحة الوصول الرقمي الشامل",
    status: "Reference",
    dataMode: "reference",
    tagline: "معالجة فورية للبث المرئي المباشر، وتوليد نطق SSML خالٍ من التداخل، واعتماد معايير WCAG 2.2 AAA",
    problem: "يظل البث المرئي والمؤتمرات الحية غير متاح للمستخدمين ضعاف البصر، بينما يستغرق إعداد الأوصاف الصوتية يدوياً أياماً عديدة.",
    solution: "إطار عمل ذكي متعدد الوكلاء لإتاحة الوصول يضم StreamAgent (رصد العناصر المرئية وفترات الصمت بين الحوارات)، و NarratorAgent (صياغة الوصف الصوتي بتوقيت مثالي)، و ComplianceAgent (التدقيق الصارم لمعايير WCAG 2.2 AAA و Section 508 مع منع تداخل الأصوات تماماً).",
    impact:
      "تُعرّف 113 دالة اختبار في المجموعة، محسوبة من الشيفرة المصدرية. هذا تنفيذ مرجعي: الوكلاء وآلة الحالة ومجموعة الاختبارات حقيقية، والبيانات تمثيلية، فالبنية هي الادعاء هنا لا سجل تشغيل إنتاجي.",
    description: "إطار عمل متعدد الوكلاء للذكاء الاصطناعي المساعد يقوم بتوليد أوصاف صوتية فورية وتلخيص المشاهد المرئية للمستخدمين ضعاف وفاقدي البصر وفق معايير WCAG 2.2 AAA.",
    tech: ["FastAPI", "Python 3.12", "Description Pipeline", "SSML Synthesis", "WCAG 2.2 AAA", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/accessai",
    metrics: [
      { label: "اختبارات", value: "113" },
      { label: "البيانات", value: "تمثيلية" },
    ],
    featured: true,
  },
  {
    id: "collabx",
    title: "منصة CollabX: فريق التحرير متعدد الوكلاء لإنتاج النشرات والتقارير الإخبارية",
    status: "Reference",
    dataMode: "reference",
    tagline: "مخطط سير عمل تحريري منسق، واستكشاف ذكي للأدلة، وصياغة روائية مقنعة، وتدقيق سهولة القراءة (Flesch-Kincaid)",
    problem: "تنتج النماذج التقليدية محتوى غير مميز تملؤه الهلوسات الإحصائية والنبرة غير المتناسقة، بينما يستغرق إعداد النشرات المؤسسية يدوياً أياماً عديدة.",
    solution: "فريق تحريري ذكي منسق يضم ResearcherAgent (استكشاف الإحصائيات والاقتباسات التنفيذية الموثقة)، و WriterAgent (صياغة السرد الروائي والعناوين الجذابة)، و EditorAgent (تقييم سهولة القراءة Flesch-Kincaid >= 80 وتدقيق الحقائق وتصدير كود Markdown و HTML).",
    impact:
      "تُعرّف 122 دالة اختبار في المجموعة، محسوبة من الشيفرة المصدرية. هذا تنفيذ مرجعي: الوكلاء وآلة الحالة ومجموعة الاختبارات حقيقية، والبيانات تمثيلية، فالبنية هي الادعاء هنا لا سجل تشغيل إنتاجي.",
    description: "إطار عمل رائد ينظم فريقاً من الوكلاء المتخصصين (الباحث، الكاتب، المحرر) في مخطط سير عمل تعاوني لإنتاج نشرات إخبارية وتقارير استراتيجية جاهزة للنشر فورياً.",
    tech: ["FastAPI", "Python 3.12", "LangGraph Patterns", "Multi-Agent Teams", "Editorial Automation", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/collabx",
    metrics: [
      { label: "اختبارات", value: "122" },
      { label: "البيانات", value: "تمثيلية" },
    ],
    featured: true,
  },
  {
    id: "docucode",
    title: "منصة DocuCode: وكيل التوثيق البرمجي التلقائي وتحديث المستندات فورياً",
    status: "Reference",
    dataMode: "reference",
    tagline: "مراقبة شجرة الإعراب (AST) فورياً، وتوليد التوثيق القياسي (Docstrings)، وتدقيق مطابقة الأنواع، وتحديث مستندات README",
    problem: "يتطور الكود البرمجي بسرعة بينما يتخلف التوثيق، مما يؤدي إلى فجوات في توقيع الدوال، وجداول API معطلة، وإهدار الوقت في فهم المعاملات غير الموثقة.",
    solution: "إطار عمل مدمج لبيئات التطوير بنموذج (Watch-Doc-Review) يضم WatcherAgent (فحص فروقات شجرة AST واحتساب فجوة التوثيق)، و DocAgent (صياغة التوثيق البرمجي القياسي وتحديث جداول README)، و ReviewerAgent (التحقق من صحة التوثيق ومطابقته للأنواع البرمجية).",
    impact:
      "تُعرّف 23 دالة اختبار في المجموعة، محسوبة من الشيفرة المصدرية. هذا تنفيذ مرجعي: الوكلاء وآلة الحالة ومجموعة الاختبارات حقيقية، والبيانات تمثيلية، فالبنية هي الادعاء هنا لا سجل تشغيل إنتاجي.",
    description: "إطار عمل مدمج في بيئة التطوير (IDE) يقوم بتحديث التوثيق البرمجي ومستندات README تلقائياً بالتزامن مع كتابة المطورين للكود.",
    tech: ["FastAPI", "Python 3.12", "AST Diffing", "Docstring Generator", "Developer Tools", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/docucode",
    metrics: [
      { label: "اختبارات", value: "23" },
      { label: "البيانات", value: "تمثيلية" },
    ],
    featured: true,
  },
  {
    id: "privatebrain",
    title: "منصة PrivateBrain: وكيل الذاكرة المالية المحلية المحمية والمعزولة تماماً عن السحابة",
    status: "Reference",
    dataMode: "reference",
    tagline: "تنفيذ محلي معزول شبكياً 100%، وخزينة ذاكرة مشفرة بتشفير AES-256، وحجب البيانات الحساسة، وانعدام الاتصال السحابي",
    problem: "إرسال البيانات المالية السرية والإقرارات الضريبية والحسابات البنكية (IBAN/SSN) إلى السحابة ينتهك السرية المصرفية ويعرض الثروات لمخاطر التسريب.",
    solution: "إطار عمل محلي للذاكرة المالية يضم IndexerAgent (فهرسة المستندات محلياً في أقسام مشفرة)، و MemoryAgent (استرجاع دلالي فائق السرعة مع تنظيف الذاكرة المؤقتة)، و PrivacyAgent (جدار حماية شبكي لمنع التسريب وحجب البيانات الحساسة).",
    impact:
      "تُعرّف 14 دالة اختبار في المجموعة، محسوبة من الشيفرة المصدرية. هذا تنفيذ مرجعي: الوكلاء وآلة الحالة ومجموعة الاختبارات حقيقية، والبيانات تمثيلية، فالبنية هي الادعاء هنا لا سجل تشغيل إنتاجي.",
    description: "إطار عمل رائد للأجهزة المحلية يقوم بفهرسة رسائل البريد الإلكتروني والمذكرات المالية والإقرارات الضريبية مع فرض العزل الشبكي التام والتشفير المحلي AES-256.",
    tech: ["FastAPI", "Python 3.12", "Local-Only Design", "Air-Gapped Security", "Vault Abstraction", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/privatebrain",
    metrics: [
      { label: "اختبارات", value: "14" },
      { label: "البيانات", value: "تمثيلية" },
    ],
    featured: true,
  },
  {
    id: "researchx",
    title: "منصة ResearchX: وكيل المحلل المستقل لمعلومات السوق وأبحاث الاستثمار",
    status: "Reference",
    dataMode: "reference",
    tagline: "تثليث ومطابقة البيانات متعددة المصادر، واستخراج إفصاحات SEC، وتدقيق التباين، وصياغة تقارير SWOT",
    problem: "يستنزف المحللون الماليون 80% من وقتهم في مطابقة الأرقام المتضاربة عبر الإفصاحات، بينما تنتج النماذج التقليدية هلوسات إحصائية تفتقر للمراجع الموثوقة.",
    solution: "إطار عمل للمحلل المستقل بنموذج (Plan-Act-Verify) يضم SearchAgent (استخراج إفصاحات 10-K وبيانات السوق)، و VerifyAgent (تثليث البيانات ومطابقتها واحتساب التباين)، و ReportAgent (صياغة التقارير المؤسسية الشاملة ومصفوفة SWOT مع التوثيق المرجعي).",
    impact:
      "تُعرّف 10 دالة اختبار في المجموعة، محسوبة من الشيفرة المصدرية. هذا تنفيذ مرجعي: الوكلاء وآلة الحالة ومجموعة الاختبارات حقيقية، والبيانات تمثيلية، فالبنية هي الادعاء هنا لا سجل تشغيل إنتاجي.",
    description: "إطار عمل رائد يمكّن الوكلاء الأذكياء من البحث الذاتي والتدقيق المتقاطع للأدلة بين مصادر متعددة لإعداد تقارير مؤسسية موثوقة بالكامل.",
    tech: ["FastAPI", "Python 3.12", "Market Intelligence", "Evidence Triangulation", "Equity Research", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/researchx",
    metrics: [
      { label: "اختبارات", value: "10" },
      { label: "البيانات", value: "تمثيلية" },
    ],
    featured: true,
  },
  {
    id: "graphai",
    title: "منصة GraphAI: إدارة وتنسيق تدفقات العمل الموجهة (DAGs) والتحكم المؤسسي",
    status: "Reference",
    dataMode: "reference",
    tagline: "جدولة المخططات الموجهة، والتنفيذ المتوازي، وبوابات الموافقة البشرية، وإعادة المحاولة التلقائية",
    problem: "تؤدي التدفقات الخطية غير المنظمة إلى تعارضات في الاعتماديات، وانعدام الرقابة البشرية على القرارات الحساسة، وفشل العمليات عند حدوث أخطاء شبكية عابرة.",
    solution: "إطار عمل لإدارة المخططات الموجهة (DAGs) يضم WorkflowAgent (الترتيب الطوبولوجي والتفرع المتوازي والدمج)، و ApprovalAgent (تقييم المخاطر وتوثيق التوقيعات الرقمية)، و RetryAgent (التراجع الأسي التلقائي مع التشتت العشوائي والتعافي الذاتي).",
    impact:
      "تُعرّف 17 دالة اختبار في المجموعة، محسوبة من الشيفرة المصدرية. هذا تنفيذ مرجعي: الوكلاء وآلة الحالة ومجموعة الاختبارات حقيقية، والبيانات تمثيلية، فالبنية هي الادعاء هنا لا سجل تشغيل إنتاجي.",
    description: "إطار عمل رائد لتنسيق تدفقات عمل الوكلاء بالاعتماد على المخططات الموجهة (DAGs) والتفريع الشرطي والموافقات البشرية والتعافي الذاتي.",
    tech: ["FastAPI", "Python 3.12", "DAG Workflows", "HITL Approvals", "Exponential Backoff", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/graphai",
    metrics: [
      { label: "اختبارات", value: "17" },
      { label: "البيانات", value: "تمثيلية" },
    ],
    featured: true,
  },
  {
    id: "loopai",
    title: "منصة LoopAI: وكلاء أذكياء بنموذج التغذية الراجعة والتصحيح الذاتي (Plan-Act-Verify)",
    status: "Reference",
    dataMode: "reference",
    tagline: "حلقة مغلقة للتفكير التأملي وتدقيق الأدلة وإعادة التخطيط التكراري حتى التقارب المؤكد",
    problem: "يؤدي التنفيذ الخطي الأحادي للنماذج الذكية إلى هلوسات غير موثقة، وأخطاء حسابية وهيكلية صامتة بدون أي آلية للتصحيح الذاتي المستقل.",
    solution: "إطار عمل للحلقات المغلقة يضم PlannerAgent (تحديد الأهداف ومعايير التحقق الصارمة)، و ActorAgent (تنفيذ الأدوات وتوليد الحلول المرشحة)، و VerifierAgent (تدقيق الأدلة واحتساب درجة الثقة V_score >= 0.90 وتقديم نقد بنّاء لإعادة التخطيط والتصحيح الذاتي).",
    impact:
      "تُعرّف 12 دالة اختبار في المجموعة، محسوبة من الشيفرة المصدرية. هذا تنفيذ مرجعي: الوكلاء وآلة الحالة ومجموعة الاختبارات حقيقية، والبيانات تمثيلية، فالبنية هي الادعاء هنا لا سجل تشغيل إنتاجي.",
    description: "إطار عمل رائد يمكّن الوكلاء الأذكياء من التصحيح الذاتي والتفكير التأملي والوصول إلى الدقة المؤكدة عبر حلقات (تخطيط - تنفيذ - تحقق).",
    tech: ["FastAPI", "Python 3.12", "Feedback Loops", "Self-Correction", "Reflection", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/loopai",
    metrics: [
      { label: "اختبارات", value: "12" },
      { label: "البيانات", value: "تمثيلية" },
    ],
    featured: true,
  },
  {
    id: "orchestratorx",
    title: "أوركستريتور إكس: إطار متعدّد الوكلاء بنمط المشرف",
    status: "Completed",
    tagline: "التوجيه ثابتٌ قابل للإثبات لا موجّهٌ نصّي",
    problem: "على أيّ نظام متعدّد الوكلاء أن يجيب عن أربعة أسئلة: مَن يعمل تاليًا، وماذا يحدث حين يجد أحد المتخصّصين مخالفة، وماذا يحدث حين يُخفق أحدهم، وكيف تُثبت لاحقًا ما جرى فعلًا. والإجابة الشائعة تضع الأربعة داخل الموجّه النصّي، فيغدو أهمّ سلوك في النظام غير قابل للاختبار دون نموذج حيّ، وغير حتميّ بين التشغيلات، وغير قابل للإثبات أمام مراجع.",
    solution: "تنتقل الأربعة جميعًا إلى حالة مُنمّطة وبايثون خالصة فوق مشرف مبنيّ على LangGraph. والوكلاء المتخصّصون (RiskModeler و ComplianceChecker و ClientAdvisor و Reporter) يعودون إلى المشرف فقط ولا يسلّم أحدهم إلى الآخر، فيبقى كل قرار توجيه في دالة واحدة قابلة للاختبار منفردة. وتُفرض ستّة ثوابت بنيويًّا لا عُرفيًّا: المشرف وحده يوجّه، والمتخصّصون المطلوبون يعملون دائمًا قبل إصدار أيّ تقرير، وكل تشغيل ينتهي حتمًا، وكل قفزة تُسجَّل في حالتَي النجاح والإخفاق، والتوجيه لا يستشير أيّ نموذج، والتشغيلات المتزامنة معزولة بمعرّف التشغيل فلا تتسرّب حالة القاطع بينها.",
    impact: "تنجح 70 اختبارًا (تشغيل 12 نوفمبر 2026، main f077fcc) دون مفتاح واجهة برمجية ودون شبكة، لأنّ التوجيه خالٍ من النماذج — وهذا ما يجعل عبارة «المشرف لا يتخطّى ComplianceChecker أبدًا» تأكيدًا يُنفَّذ في أجزاء من الألف من الثانية بدل أن يكون ادّعاءً في ملف تعريفي. والمشرف الدوّار يحتاج ميزانية قفزات لا مجرّد سقف لإعادة المحاولة: فإعادة المحاولة تحدّ من إخفاقات عقدة واحدة، أمّا الدورة فلا يحدّها إلّا ميزانية. والتصعيد متدرّج ومعزول في دالة واحدة موسومة بـ POLICY SEAM — إيقاف عند الحرج، وجولة تخفيف واحدة محدودة عند المرتفع — فيصبح موقف المؤسسة من المخاطر تعديلًا في دالة واحدة. ويأتي المشروع بواجهة سطر أوامر، وخدمة FastAPI يتيح مسارها GET /trace/{run_id} استجواب أيّ تشغيل بعد وقوعه، وملف Docker، وتكامل مستمر على بايثون 3.11 حتى 3.13.",
    description: "إطار متعدّد الوكلاء بنمط المشرف، تكون فيه قواعد التوجيه حالةً مُنمّطة لا نصًّا في موجّه، وتُسجَّل كل قفزة في أثر تدقيق مُرتّب يشمل الإخفاقات، وتعمل المجموعة كلّها دون اتصال.",
    tech: ["LangGraph", "Python 3.13", "Pydantic", "FastAPI", "Docker", "GitHub Actions", "pytest"],
    github: "https://github.com/asadullah48/orchestratorx",
    metrics: [
      { label: "اختبارات", value: "70" },
      { label: "مفاتيح API", value: "0" },
    ],
  },
  {
    id: "harnessai",
    title: "منصة HarnessAI: بيئة التشغيل الآمنة وحوكمة الوكلاء الأذكياء",
    status: "Reference",
    dataMode: "reference",
    tagline: "بيئة عزل محكمة وحوكمة الصلاحيات وتجزئة الذاكرة مع قواطع دوائر لمنع الحلقات الجامحة",
    problem: "يتعرض تشغيل الوكلاء المستقلين لمخاطر الحلقات التكرارية اللانهائية، وتسميم الذاكرة المشتركة، وتعديل الحالات التشغيلية بدون إمكانية الاسترجاع عند الفشل.",
    solution: "هيكل بيئة تشغيل آمنة بنموذج الحاضنة يضم ToolManager (عزل تنفيذ الأدوات في بيئة مشروطة بمهلة 3 ثوانٍ)، و MemoryAgent (تجزئة الذاكرة وتصفية محاولات التسميم)، و ObserverAgent (مراقبة المؤشرات اللحظية وفصل قواطع الدوائر آلياً لمنع الحلقات الجامحة).",
    impact:
      "تُعرّف 15 دالة اختبار في المجموعة، محسوبة من الشيفرة المصدرية. هذا تنفيذ مرجعي: الوكلاء وآلة الحالة ومجموعة الاختبارات حقيقية، والبيانات تمثيلية، فالبنية هي الادعاء هنا لا سجل تشغيل إنتاجي.",
    description: "إطار عمل رائد لتوفير بيئة تشغيل آمنة ومحددة بدقة تضمن تشغيل الوكلاء ضمن نطاق معزول للأدوات والذاكرة والصلاحيات وقواطع الدوائر الآلية.",
    tech: ["FastAPI", "Python 3.12", "Agent Harness", "Sandboxing", "Circuit Breaker", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/harnessai",
    metrics: [
      { label: "اختبارات", value: "15" },
      { label: "البيانات", value: "تمثيلية" },
    ],
    featured: true,
  },
  {
    id: "securebridge",
    title: "منصة SecureBridge: طبقة الحماية والتوافق الأمني للوكلاء الأذكياء",
    status: "Reference",
    dataMode: "reference",
    tagline: "حماية سيبرانية قائمة على الثقة الصفرية واعتراض تسميم الأدوات ومنع تسريب البيانات لبروتوكولات MCP/A2A",
    problem: "تواجه شبكات الوكلاء وبروتوكولات MCP مخاطر تسميم الأدوات البرمجية، وحقن الأوامر الخفية، والتنفيذ غير المصرح للأوامر، وتسريب مفاتيح API وبيانات الهوية الحساسة.",
    solution: "طبقة أمان بنموذج الثقة الصفرية تضم SecurityAgent (المصادقة والتحقق من شهادات mTLS وتحديد معدل الطلبات)، و DefenseAgent (فحص عميق لهياكل الأدوات واعتراض الهجمات وتنقية المخرجات)، و ComplianceAgent (إدارة الصلاحيات ومنع تسريب البيانات وسجل تدقيق مشفر برمز SHA-256).",
    impact:
      "تُعرّف 14 دالة اختبار في المجموعة، محسوبة من الشيفرة المصدرية. هذا تنفيذ مرجعي: الوكلاء وآلة الحالة ومجموعة الاختبارات حقيقية، والبيانات تمثيلية، فالبنية هي الادعاء هنا لا سجل تشغيل إنتاجي.",
    description: "بوابة أمان مؤسسية قائمة على نموذج الثقة الصفرية لحماية بروتوكولات MCP والتشغيل البيني بين الوكلاء من هجمات تسميم الأدوات وحقن الأوامر وتسريب البيانات.",
    tech: ["FastAPI", "Python 3.12", "MCP Protocol", "Zero-Trust Security", "DLP Engine", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/securebridge",
    metrics: [
      { label: "اختبارات", value: "14" },
      { label: "البيانات", value: "تمثيلية" },
    ],
    featured: true,
  },
  {
    id: "workforceai-academy",
    title: "أكاديمية WorkforceAI: منصة التدريب والتأهيل للتعاون بين البشر والذكاء الاصطناعي",
    status: "Reference",
    dataMode: "reference",
    tagline: "تمكين مؤسسي تفاعلي وتوجيه فوري لمهام العمل وشهادات معتمدة لمؤشر التعاون الذكي",
    problem: "يتعثر تبني الذكاء الاصطناعي المؤسسي عندما يتعامل الموظفون مع الوكلاء كأدوات بحث تقليدية، مع غياب القدرة على اكتشاف الهلوسات وانعدام التوجيه الفوري أثناء صياغة الأوامر.",
    solution: "منظومة متعددة الوكلاء للتأهيل المؤسسي تضم TrainerAgent (منهج تفاعلي لمهارات الذكاء الاصطناعي من هندسة الأوامر حتى إدارة الوكلاء)، و MentorAgent (مرشد فوري أثناء العمل لإعادة صياغة الأوامر وإضافة أدوات الحماية)، و AssessmentAgent (تقييم مؤشر التعاون وإصدار شهادات مشفرة).",
    impact:
      "تُعرّف 12 دالة اختبار في المجموعة، محسوبة من الشيفرة المصدرية. هذا تنفيذ مرجعي: الوكلاء وآلة الحالة ومجموعة الاختبارات حقيقية، والبيانات تمثيلية، فالبنية هي الادعاء هنا لا سجل تشغيل إنتاجي.",
    description: "إطار عمل متعدد الوكلاء لتمكين وتأهيل القوى العاملة المؤسسية، وتدريب الموظفين على هندسة الأوامر واستخدام الأدوات وحوكمة أنظمة الذكاء الاصطناعي.",
    tech: ["FastAPI", "Python 3.12", "Human-AI Teaming", "Collaboration Index", "Workflow Scaffolding", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/workforceai-academy",
    metrics: [
      { label: "اختبارات", value: "12" },
      { label: "البيانات", value: "تمثيلية" },
    ],
    featured: true,
  },
  {
    id: "conciergeagent",
    title: "ConciergeAgent: منصة الوكيل الرقمي الفاخر لخدمة ورفاهية العملاء",
    status: "Reference",
    dataMode: "reference",
    tagline: "خدمة راقية فائقة التخصيص واستشارات مالية استباقية وحل فوري للنزاعات بمعايير 5 نجوم",
    problem: "تتسبب روبوتات الدردشة التقليدية في نفور عملاء الثروات والشرائح المميزة بسبب الردود النمطية وغياب التخصيص وبطء المعالجة في حالات الاحتيال والمطالبات الحرجة.",
    solution: "هيكل عمل متعدد الوكلاء للخدمات الفاخرة يضم AdvisorAgent (توزيع استثماري مخصص للأصول وتحسين ضريبي)، و SupportAgent (ائتمان فوري للنزاعات حتى 50,000 دولار ومعالجة سريعة للمطالبات)، و ExperienceAgent (مراقبة المشاعر ومنح هدايا الولاء والتصعيد الفوري).",
    impact:
      "تُعرّف 233 دالة اختبار في المجموعة، محسوبة من الشيفرة المصدرية. هذا تنفيذ مرجعي: الوكلاء وآلة الحالة ومجموعة الاختبارات حقيقية، والبيانات تمثيلية، فالبنية هي الادعاء هنا لا سجل تشغيل إنتاجي.",
    description: "إطار عمل متعدد الوكلاء لخدمة العملاء الفاخرة، يقدم استشارات مالية مخصصة، وحلاً فورياً للنزاعات والمطالبات، مع حوكمة تجربة العملاء بمعايير الضيافة الراقية.",
    tech: ["FastAPI", "Python 3.12", "Hyperpersonalization", "Wealth Tier SLA", "Sentiment Modulation", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/conciergeagent",
    metrics: [
      { label: "اختبارات", value: "233" },
      { label: "البيانات", value: "تمثيلية" },
    ],
    featured: true,
  },
  {
    id: "contextx",
    title: "ContextX: إطار عمل هندسة السياق المتقدمة للوكلاء الأذكياء",
    status: "Reference",
    dataMode: "reference",
    tagline: "ما وراء هندسة الأوامر: استرجاع هجين RRF، تخفيف الضياع في المنتصف، وقرارات مسندة",
    problem: "تعاني أنظمة RAG التقليدية من ظاهرة 'الضياع في المنتصف' (انخفاض تركيز النموذج بنسبة تصل إلى 60% في منتصف السياق)، بالإضافة إلى هدر الرموز وتوليد إجابات غير مسندة بمصادر دقيقة.",
    solution: "إطار عمل مؤسسي متكامل يضم RetrieverAgent (استرجاع هجين دلالي وكلمات مفتاحية مع اضمحلال زمني)، و ContextBuilder (ترتيب حدودي لتفادي الضياع في المنتصف وضبط صارم للميزانية)، و DecisionAgent (استدلال موثق باقتباسات دقيقة).",
    impact:
      "تُعرّف 12 دالة اختبار في المجموعة، محسوبة من الشيفرة المصدرية. هذا تنفيذ مرجعي: الوكلاء وآلة الحالة ومجموعة الاختبارات حقيقية، والبيانات تمثيلية، فالبنية هي الادعاء هنا لا سجل تشغيل إنتاجي.",
    description: "إطار عمل متطور لهندسة وتخصيص نوافذ السياق، وضغط الرموز، وتخفيف ظاهرة الضياع في المنتصف، وتوليد القرارات الموثقة بالاقتباسات الدقيقة.",
    tech: ["FastAPI", "Python 3.12", "RRF Hybrid Search", "Context Compression", "Lost-in-the-Middle Layout", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/contextx",
    metrics: [
      { label: "اختبارات", value: "12" },
      { label: "البيانات", value: "تمثيلية" },
    ],
    featured: true,
  },
  {
    id: "guardrailai",
    title: "GuardrailAI: فحوصات حتمية وسجل تدقيق يكشف العبث",
    status: "Completed",
    tagline: "أنماط سياسات قبل النموذج على بيانات تمثيلية، مع سلسلة تدقيق SHA-256 في الذاكرة",
    problem: "لا توفر التعليمات النصية وحدها فحوصات حتمية أو سجلاً قابلاً للفحص لسير العمل. يستكشف هذا التنفيذ المرجعي فحوصات صريحة على مدخلات مالية وصحية تمثيلية.",
    solution: "فحوصات حتمية قبل استدعاء النموذج لأنماط OFAC وAML وHIPAA Safe Harbor على بيانات تمثيلية، مع تنفيذ محدود ومسارات بديلة. تُخزن قيود التدقيق في الذاكرة ضمن سلسلة SHA-256 تتحقق من هوية القيود وتسلسلها وبصماتها وروابطها السابقة.",
    impact: "نجح 53 اختباراً على الفرع main العام (8112ddd، تشغيل 2026-11-12). يكشف سجل التدقيق العبث لكنه لا يمنعه: يستطيع من يملك صلاحية الكتابة استبدال السلسلة وإعادة حساب بصماتها. هذا تنفيذ مرجعي على بيانات تمثيلية وليس اعتماداً تنظيمياً.",
    description: "تنفيذ مرجعي لفحوصات سياسات حتمية قبل النموذج على بيانات تمثيلية، وسجل تدقيق في الذاكرة مرتبط ببصمات SHA-256 يكشف العبث ولا يمنعه.",
    tech: ["FastAPI", "Python 3.12", "LangGraph", "State Machines", "SHA-256 Cryptography", "Circuit Breakers", "Helm", "Docker"],
    github: "https://github.com/asadullah48/guardrailai",
    metrics: [
      { label: "اختبارات", value: "53" },
      { label: "سجل التدقيق", value: "SHA-256" },
    ],
    featured: true,
  },
  {
    id: "domainx",
    title: "DomainX: إطار عمل الوكلاء الأذكياء المتخصصين",
    status: "Reference",
    dataMode: "reference",
    tagline: "ذكاء اصطناعي متخصص في القطاعات الحساسة (القانوني • الطبي • سلاسل الإمداد)",
    problem: "تحتاج الأعمال القانونية والطبية وسلاسل الإمداد عالية الحساسية إلى إجابات تتبع قواعد صريحة ويمكن التحقق منها، وهو ما لا يضمنه نموذج عام بمفرده.",
    solution: "إطار عمل متعدد الوكلاء يدمج محركات القواعد القطعية، وقواعد المعرفة السريرية (ICD-10-CM / CPT)، وتطهير البيانات الصحية وفق معايير HIPAA Safe Harbor، والمعادلات الرياضية لكمية الطلب الاقتصادية (EOQ).",
    impact:
      "تُعرّف 24 دالة اختبار في المجموعة، محسوبة من الشيفرة المصدرية. هذا تنفيذ مرجعي: الوكلاء وآلة الحالة ومجموعة الاختبارات حقيقية، والبيانات تمثيلية، فالبنية هي الادعاء هنا لا سجل تشغيل إنتاجي.",
    description: "إطار عمل متعدد الوكلاء للمجالات القانونية والطبية وسلاسل الإمداد: يوجّه الموجّه كل طلب إلى وكيل متخصص تدعمه محركات قواعد حتمية (قواعد العقود، وترميز ICD-10/CPT، وتحسين المخزون بنموذج EOQ).",
    tech: ["FastAPI", "Python 3.12", "HIPAA Safe Harbor", "ICD-10 / CPT", "EOQ Optimization", "Helm", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/domainx",
    metrics: [
      { label: "اختبارات", value: "24" },
      { label: "البيانات", value: "تمثيلية" },
    ],
    featured: true,
  },
  {
    id: "marketagenthub",
    title: "MarketAgentHub: منظومة وكلاء مبنية للتغليف في المتاجر السحابية",
    status: "Reference",
    dataMode: "reference",
    tagline: "منظومة وكلاء متوافقة مع A2A مع محولات لمخططات الإجراءات (OpenAPI) وعدّاد للاستخدام، مبنية للتغليف في المتاجر السحابية",
    problem: "يتطلب نشر الوكلاء الأذكياء عبر المتاجر السحابية الكبرى مواءمة معقدة لمخططات الإجراءات وأنظمة الفوترة وبروتوكولات التواصل بين الوكلاء.",
    solution: "منظومة وكلاء تضم PortfolioAgent و ComplianceAgent و ClientEngagementAgent مع محولات لمخططات الإجراءات (OpenAPI) ومحرك لقياس الاستخدام وبروتوكول A2A، مبنية للتغليف في المتاجر السحابية.",
    impact:
      "تُعرّف 19 دالة اختبار في المجموعة، محسوبة من الشيفرة المصدرية. هذا تنفيذ مرجعي: الوكلاء وآلة الحالة ومجموعة الاختبارات حقيقية، والبيانات تمثيلية، فالبنية هي الادعاء هنا لا سجل تشغيل إنتاجي.",
    description: "منظومة وكلاء مستقلة مبنية للتغليف في المتاجر السحابية: محولات لمخططات الإجراءات ومحرك لقياس الاستخدام. لا توجد قائمة منشورة في أي متجر.",
    tech: ["FastAPI", "Python 3.12", "A2A Protocol", "Marketplace Adapters", "Docker"],
    github: "https://github.com/asadullah48/marketagenthub",
    metrics: [
      { label: "اختبارات", value: "19" },
      { label: "البيانات", value: "تمثيلية" },
    ],
    featured: true,
  },
  {
    id: "workforceai",
    title: "WorkforceAI: منصة الوكيل كعامل رقمي مستقل",
    status: "Reference",
    dataMode: "reference",
    tagline: "أتمتة القوى العاملة الذكية مع نماذج تسعير قائمة على الإنجاز وإشراف ذاتي",
    problem: "تفرض أدوات RPA والنماذج العامة تكاليف لكل رمز دون مسؤولية عن إتمام المهام، مما يسبب عدم استقرار التكاليف وغياب ضمانات مستوى الخدمة.",
    solution: "منصة قوى عاملة قائمة على نتائج المهام مع وكلاء TaskRunner و BillingAgent لحساب معدلات الإنجاز وخصومات الأداء، و SupervisorAgent لموازنة الضغط.",
    impact:
      "تُعرّف 15 دالة اختبار في المجموعة، محسوبة من الشيفرة المصدرية. هذا تنفيذ مرجعي: الوكلاء وآلة الحالة ومجموعة الاختبارات حقيقية، والبيانات تمثيلية، فالبنية هي الادعاء هنا لا سجل تشغيل إنتاجي.",
    description: "منصة متطورة لإدارة وتوزيع مهام الوكلاء الأذكياء بنماذج تسعير حسب معدلات إتمام المهام.",
    tech: ["FastAPI", "Python 3.12", "Supervisor Governance", "Outcome Pricing", "Async Worker Pools", "Docker", "Pytest"],
    github: "https://github.com/asadullah48/workforceai",
    metrics: [
      { label: "اختبارات", value: "15" },
      { label: "البيانات", value: "تمثيلية" },
    ],
    featured: true,
  },
  {
    id: "protobridge",
    title: "بروتوبريدج: طبقة تشغيل بيني بين MCP و A2A",
    status: "Completed",
    tagline: "تشغيل بيني قائم على البروتوكولات للذكاء الاصطناعي الوكيل",
    problem: "يعالج بروتوكول MCP من Anthropic وبروتوكول A2A من Google مشكلتين متجاورتين، ويحتاج أي وكيل مؤسسي حقيقي إليهما معًا: الأول لاستدعاء أدوات تستضيفها أنت عبر stdio، والثاني لتفويض العمل إلى وكلاء تشغّلهم شركة أخرى عبر HTTP. وربطهما ارتجالًا يولّد عددًا تربيعيًا من المترجمات، والأسوأ أنه يُسقط سياق الحوكمة عند كل وصلة، فتتبخّر هوية المستدعي وتصنيف حساسية البيانات ومعرّف الارتباط لحظة تغيّر البروتوكول.",
    solution: "مغلّف بروتوكول واحد مُوحّد تُرفَع إليه كل رسالة ثم تُخفَض منه، فتصبح كلفة إضافة بروتوكول زوج مُرمِّزات واحدًا لا عددًا تربيعيًا من المحوّلات. وتسافر الحوكمة داخل الرسالة لا في ترويسات النقل، لأن الترويسات لا تنجو من قفزة stdio في MCP. وثلاثة وكلاء على آلة حالات LangGraph: وكيل MCPConnector يربط الأدوات الخارجية، ووكيل A2AGateway يفوّض عبر حدود المورّدين، ووكيل AuditAgent يفحص مرّتين في كل قفزة، مرّة قبل الإرسال ومرّة بعده، لأن مرحلة القبول لا يمكنها معرفة أن الاستجابة ستحمل رقم هوية وطنية، ومرحلة الخروج لا يمكنها سحب طلب أُرسِل. والبروتوكولان منفّذان على مستوى السلك لا محاكاةً: JSON-RPC حقيقي عبر stdio في عملية فرعية، ونظير HTTP حقيقي يقدّم بطاقة وكيل على المسار ‎/.well-known/agent.json.",
    impact: "نجح 75 اختباراً (تم التحقّق في 9 نوفمبر 2026، main عند 9b43a3d)، باستخدام نظراء بروتوكول محليين دون خدمة خارجية. وتُسجَّل كل قفزة في دفتر مرتبط بالتجزئة يغطّي بصمة الحمولة لا الحمولة نفسها، فيبقى إثبات السلامة قائمًا حتى بعد إسقاط البايتات الحسّاسة. ويعيد العرض المباشر تشغيل ستّة مسارات حقيقية ويحسب بصمات SHA-256 العشر داخل متصفّح الزائر نفسه، فيغدو كشف العبث قابلًا للتحقّق لا مأخوذًا على الثقة. والتنفيذ معزول في دالة واحدة موسومة بـ POLICY SEAM، فيصبح تعديل موقف المؤسسة من المخاطر تعديلًا في دالة واحدة.",
    description: "طبقة تشغيل بيني متوافقة مع المعايير تتحدّث MCP من Anthropic وA2A من Google عبر مسار واحد محكوم، تفحص كل رسالة تعبر الحدود ثم تمرّرها أو تحجب حقولها أو ترفضها.",
    tech: ["LangGraph", "MCP", "A2A", "JSON-RPC 2.0", "Python 3.13", "Pydantic", "GitHub Pages"],
    github: "https://github.com/asadullah48/protobridge",
    demo: "https://asadullah48.github.io/protobridge/",
    video: "https://youtu.be/fRyhCSqvunk",
    liveA2a: { href: "https://84-12-146-32.sslip.io/", note: "نظير A2A مرجعي فقط (بيانات اصطناعية)" },
    metrics: [
      { label: "اختبارات", value: "75" },
      { label: "مفاتيح API", value: "0" },
    ],
  },
  {
    id: "finagent-nexus",
    title: "فِن-إيجنت نكسس: ذكاء مالي متعدد الوكلاء",
    status: "Completed",
    tagline: "تبنّي الذكاء الاصطناعي الوكيل في الخدمات المالية",
    problem: "تتعثّر معظم مشاريع الذكاء الاصطناعي الوكيل في القطاع المالي عند مرحلة المراجعة الرقابية، لا لضعف النماذج، بل لأن النظام الذي يعجز عن تبرير كيفية وصوله إلى نتيجته لا يمكن اعتماده من خط الدفاع الثاني. والضابط الذي يستطيع النموذج تجاوزه بالحجّة ليس ضابطًا.",
    solution: "ثلاثة وكلاء متخصصين، هم محلل السوق ومسؤول الالتزام ومخطط الثروات، يعملون ضمن آلة حالات ثابتة قوامها التخطيط ثم التنفيذ ثم التحقّق، لا حوار مفتوح. والالتزام هنا خاصية بنيوية: لا يجمع أي وكيل بين اثنتين من الصلاحيات الثلاث، وهي بيانات السوق وتحديد الأوزان وإصدار الحكم، ولا يوجد مسار في الرسم البياني ينقل التوصية من الصياغة إلى الاعتماد مباشرة، فلا سبيل إلى تخطّي التحقّق. وتُحفظ مبادئ الشريعة والتنظيم في دستور مُوثّق يُراجَع كما تُراجَع الشيفرة، وكل ما يمكن التعبير عنه حسابيًا يُحسم في بايثون دون تدخّل أي نموذج.",
    impact: "يتم الفحص الرقابي الكامل في أقل من ملي ثانيتين ودون أي استدعاء للنموذج، محسومًا فيه 8 من أصل 14 مبدأً بالحساب المجرّد، وبصورة قابلة لإعادة الإنتاج دون اتصال وبتكلفة حدية معدومة. ويُسجَّل لكل تشغيل أثر تدقيق مُسلسل بالتجزئة يكشف أي عبث. وتنجح 94 اختبارًا دون مفتاح واجهة برمجية ودون اتصال بالشبكة، ومحرّك الفحص منشور ومتاح للتجربة مباشرةً، فكل رقم هنا قابل للتحقق بنقرة واحدة.",
    description: "نظام وكلاء ذكاء اصطناعي مستقل لأتمتة أبحاث إدارة الثروات والتدقيق الرقابي المتوافق مع الشريعة.",
    tech: ["LangGraph", "Anthropic Claude", "Constitutional AI", "Python 3.12", "Pydantic", "pytest", "Vercel"],
    github: "https://github.com/asadullah48/finagent-nexus",
    demo: "https://finagent-nexus.vercel.app",
    metrics: [
      { label: "زمن الفحص الرقابي", value: "<2ms" },
      { label: "استدعاءات النموذج", value: "0"    },
      { label: "الاختبارات",        value: "94"   },
    ],
  },
  {
    // Mirrors the EN entry; same VERIFIED sources, same 2026-10-14 cut-off.
    id: "factory-line",
    title: "Factory Line: مصنع برمجيات وكيلي لـ Claude Code",
    status: "In Development",
    tagline: "الوكلاء يُنجزون العمل، وموجّه حتمي يقرّر ما يُدمَج",
    problem: "تترك فرق الوكلاء عادةً للنموذج أن يقرّر إن كان عمله جيدًا بما يكفي للدمج. والضابط الذي يستطيع النموذج أن يجادل حتى يتجاوزه ليس ضابطًا.",
    solution: "Harness × Loop × Graph. الوكلاء يُنجزون العمل: كاتب المواصفات، والباني، وأربعة مراجعين متوازين (الأمان، وتجربة المستخدم، والواجهة، والكود)، ومُعتمِد يكتب حكمًا مُنمَّطًا في verdict.json. ثم يطبّق موجّه حتمي، board.py، قاعدة الدمج أو إعادة العمل انطلاقًا من ذلك الحكم لا من نموذج: فلا تدمج POLICY SEAM إلّا حين يكون القرار دمجًا والمخاطرة منخفضة وقيمة tests_passed هي true حرفيًا، وكل حكم ناقص أو مشوّه أو عالي المخاطرة يذهب إلى إعادة العمل أو إلى إنسان. التطبيق الأول: neon-agent، خلفية لمساعد مستندات على Neon (Postgres، والمصادقة، والدوال، والتخزين).",
    impact: "اختيرَ تصميم الأمان بالاختبارات على فرع قاعدة بيانات حقيقي. فشل الخيار A لسبب مسجَّل: يمنع Neon أيّ دور غير مالك من الوصول إلى مخطط المصادقة، ولا يعبر مفتاح التوقيع مُجمِّع الاتصالات، فاعتُمد الخيار B. وعزل كل مستخدم تفرضه Postgres نفسها عبر أمان مستوى الصفوف المفروض، ولكل فرع مهمة بيانات اعتماد خاصة به، وقد ثبت رفض بيانات الاعتماد القديمة. وحتى 14 أكتوبر 2026: تنجح 117 من 117 اختبارًا، وتنجح اختبارات الموجّه الـ 14 كلها، وواجهتا health و documents منشورتان على فرع تطوير، وقد فُحصتا برموز دخول حقيقية: لا يرى مستخدم ثانٍ أيًّا من مستندات المستخدم الأول. أمّا خط الوكلاء نفسه فمكتوب لكنه لم يُشغَّل بعد من البداية إلى النهاية.",
    next: "المحادثة الذكية واستيعاب المستندات على واجهة documents (التضمينات والاسترجاع والإجابات المستشهِدة بالمصادر). لم يُبنَ شيء منها بعد.",
    description: "مصنع برمجيات وكيلي لـ Claude Code. الوكلاء يُنجزون العمل (كاتب المواصفات، والباني، وأربعة مراجعين، والمُعتمِد)، وموجّه حتمي، board.py، يطبّق قاعدة الدمج أو إعادة العمل من حكم مُنمَّط لا من نموذج. التطبيق الأول: neon-agent، خلفية لمساعد مستندات على Neon.",
    tech: ["Claude Code", "Python", "TypeScript", "Neon Postgres", "Row-Level Security", "Neon Auth", "Neon Functions"],
    sourceOnRequest: true,
    metrics: [
      { label: "الاختبارات",          value: "117/117"       },
      { label: "اختبارات الموجّه",    value: "14/14"         },
      { label: "نشر التطوير",         value: "14 أكتوبر 2026" },
    ],
    isNew: true,
  },
  {
    // Mirrors the EN entry; same repo commit (0e48b87), same 2026-10-14 count.
    id: "weekly-certification-loop",
    title: "Weekly Certification Loop: حلقة الشهادات الأسبوعية",
    status: "Running weekly",
    tagline: "حلقة وكلاء بميزانية محددة تجد شهادات الذكاء الاصطناعي المجانية وتتحقق منها وتنشرها كل أسبوع",
    problem: "تظهر برامج التعلّم المجانية في الذكاء الاصطناعي والحوسبة السحابية وتنتهي بهدوء عبر مواقع مزوّدين كثيرين. والمراجعة اليدوية الأسبوعية سهلة الإهمال وصعبة الانتظام.",
    solution: "يطلق برنامج جدولة المهام في Windows نبضة كل 7 أيام. يبحث وكيل Claude Code يعمل دون واجهة في المزوّدين العشرة المتتبَّعين ضمن ميزانية صارمة: 10 عمليات بحث و12 عملية جلب و2.50 دولار كحد أقصى لكل تشغيل. ثم يتحقق certloop.py من النتائج بشكل حتمي (البحث في كل مزوّد، و5 فرص على الأقل، وكل الحقول المطلوبة، وروابط https رسمية، وعدم التكرار) ويرفض التشغيل إن لم تتحقق. وتصوغ مرحلة الصانع والمدقق ملف README للأسبوع وتفرض بنيته ونبرة مهنية بسيطة وحدّاً أقصى للجملة 40 كلمة، لمدة تصل إلى 6 جولات. ويُضاف كل أسبوع إلى progress.md مع وسم كل فرصة بأنها جديدة أو متكررة، ثم يُحفظ ويُدفع إلى GitHub.",
    impact: "حتى 14 أكتوبر 2026 نشرت الحلقة تشغيلين أسبوعيين (1 و8 أكتوبر 2026): 13 إدراجاً منها 8 فريدة، وكلاهما ضمن الميزانية (7 و5 من 10 عمليات بحث) واجتاز المدقق من الجولة الأولى. والمزوّدون الذين لا يملكون برنامجاً رسمياً (xAI Grok، DeepSeek، Ollama) يُسجَّلون كذلك بدلاً من حشو القائمة بدورات من جهات خارجية.",
    description: "حلقة وكلاء أسبوعية: بحث Claude Code بميزانية محددة في 10 مزوّدين، وتحقق حتمي في certloop.py، ومرحلة صانع ومدقق لملف README، وسجل progress.md، تُحفظ في GitHub كل أسبوع.",
    tech: ["Claude Code (headless)", "Python", "PowerShell", "Windows Task Scheduler", "GitHub"],
    github: "https://github.com/asadullah48/weekly-certification-loop",
    metrics: [
      { label: "تشغيلات أسبوعية",     value: "2"           },
      { label: "مزوّدون متتبَّعون",    value: "10"          },
      { label: "ميزانية البحث",        value: "حتى 10 لكل تشغيل" },
    ],
    isNew: true,
  },
  {
    id: "bazaar",
    title: "بازار: سوق B2B + B2C الموحد",
    status: "Featured",
    tagline: "سوق موحد B2B + B2C للشركات الباكستانية الصغيرة والمتوسطة",
    problem: "الشركات الصغيرة في باكستان والإمارات تفتقر إلى واجهة رقمية موحدة. المشترون يتنقلون بين منصات متعددة، والبائعون يفتقرون للتحليلات، وعملاء المؤسسات يحتاجون مرونة العلامة البيضاء, جميع الفئات غير خاضعة للخدمة الكاملة.",
    solution: "بازار يوحّد تجارة التجزئة B2C (التصفح، السلة، الدفع, JazzCash وEasypaisa والبطاقة) والجملة B2B (محرك طلبات العروض، التسعير بالكمية، الموردون الموثقون) في منصة واحدة. الهندسة: متجر Next.js 15 متعدد المستأجرين، خدمات FastAPI المصغرة، Supabase BaaS للمصادقة، بوابات دفع محلية وStripe، لوحة تحكم البائع، ومهام توصيات ليلية.",
    impact: "قاعدة كود واحدة تخدم دفع التجزئة ومحرك طلبات عروض الجملة. الروبية الباكستانية عملة أصلية، وثلاث لغات (الإنجليزية والأردية والعربية)، وطرق دفع محلية (JazzCash وEasypaisa) إلى جانب البطاقات. يعمل العرض التجريبي على بيانات أولية، ولا يوجد بائعون فعليون بعد.",
    description: "سوق موحد بواجهة B2C للتجزئة ومحرك B2B للجملة وطلبات العروض، ومدفوعات بـ JazzCash/Easypaisa/بطاقة، والروبية الباكستانية عملة أصلية وثلاث لغات. يعمل العرض التجريبي على بيانات أولية.",
    tech: ["Next.js 15", "FastAPI", "Supabase", "PostgreSQL", "Redis", "Docker", "TypeScript", "WhatsApp"],
    github: "https://github.com/asadullah48/bazaar",
    demo: "https://frontend-three-kappa-64.vercel.app",
    image: "/images/bazaar-preview.svg",
    metrics: [
      { label: "النمط",     value: "B2B + B2C" },
      { label: "الدفع",  value: "JazzCash · Easypaisa · بطاقة" },
      { label: "اللغات", value: "EN · UR · AR" },
    ],
    featured: true,
  },
  {
    id: "ai-tradeflow",
    title: "AI TradeFlow: المحاسبة والمخزون لتجار الجملة",
    status: "Featured",
    tagline: "المخزون ودفتر الحسابات ومنشي ذكي للقراءة فقط لتجار الجملة في باكستان",
    problem: "يعمل تجار الجملة في باكستان على سجلات مخزون ودفاتر ديون (أدهار) وواتساب. والأعطال محددة: بيع يُدوَّن ولا يُخصم من المخزون، وديون لا يلاحقها أحد حتى يمر عليها 90 يوماً، وعملاء يواصلون الشراء بالآجل متجاوزين أي حد معقول، وتصحيحات تتم بالكتابة فوق الصفحة.",
    solution: "منصة مخزون ودفتر حسابات ثنائية اللغة (أردو + إنجليزية) تفرض فيها قاعدة البيانات صحة الدفاتر. لا يرى كل نشاط تجاري إلا بياناته، عبر آلية واحدة تحصر كل استعلام وكل كتابة وكل أداة ذكاء اصطناعي في نشاط المستخدم. البيع والشراء يقيّدان المخزون ومتوسط التكلفة المرجّح ودفتر الحسابات في معاملة واحدة مع قفل على الصف. النقر المزدوج لا يقيّد العملية مرتين، والأخطاء تُلغى بقيود عكسية بدلاً من تعديلها، والبيع بالآجل يتوقف عند حد ائتمان العميل ما لم يوافق المالك. ومكتب التحصيل يرتّب من يجب ملاحقته أولاً ويشرح السبب ويفتح تذكيراً جاهزاً على واتساب. أما Munshi AI فمبني على OpenAI Agents SDK بخمس أدوات للقراءة فقط ودستور حتمي يمنع طلبات الفواتير المزيفة والتهرب الضريبي قبل أي استدعاء للنموذج.",
    impact: "142 اختباراً للخلفية، منها اختبارات تسرّب بين نشاطين تجاريين على كل نقطة وصول، واختبارات سباق على PostgreSQL: 12 عملية بيع متزامنة على 5 وحدات في المخزون تبيع 5 بالضبط، وتفشل الاختبارات إذا أُزيل القفل أو مرشّح العزل. الترحيلات تعمل ذهاباً وإياباً على PostgreSQL في CI دون أي انحراف في المخطط. العرض التجريبي العام بلا تكلفة استضافة: الواجهة نفسها تخدم الـAPI من المتصفح وفق نسخة من قواعد الخلفية. لا يوجد عميل إنتاجي بعد؛ الخلفية جاهزة بـDocker وتُنشر عند توقيع أول عميل.",
    description: "مخزون ودفتر حسابات ثنائي اللغة لتجار الجملة الباكستانيين: دفاتر معزولة لكل نشاط، وحد ائتمان، وإلغاء بقيود عكسية، ومكتب تحصيل عبر واتساب، ومنشي ذكي محكوم دستورياً، مع عرض تجريبي مباشر بلا تسجيل.",
    tech: ["FastAPI", "PostgreSQL", "SQLAlchemy 2", "OpenAI Agents SDK", "Next.js 16", "TypeScript", "Expo"],
    github: "https://github.com/asadullah48/ai-tradeflow",
    demo: "https://ai-tradeflow-demo.vercel.app",
    metrics: [
      { label: "الاختبارات",   value: "142"            },
      { label: "أدوات الوكيل", value: "5 للقراءة فقط"  },
      { label: "اللغات",       value: "أردو + إنجليزي" },
    ],
    featured: true,
  },
  {
    id: "textile-erp",
    title: "منصة ERP للمنسوجات: وحدة مصنع الأقمشة",
    status: "Featured",
    tagline: "ERP متعدد المستأجرين لمصانع النسيج الباكستانية، اكتملت الوحدة 1 من 7",
    problem: "تعمل مصانع الأقمشة في فيصل آباد وغوجرانوالا وكراتشي على سجلات رولات في Excel ودفاتر غزل ورقية وواتساب. والأعطال محددة: رول يُصرف مرتين، ومخزون غزل موجود على الورق فقط، وشحنة اعتماد مستندي تتراكم عليها رسوم التأخير في ميناء كراتشي لأن أحداً لم يلاحظ تخليصها.",
    solution: "تُرقمن الوحدة 1 سجل الرولات ودفتر مخزون الغزل وملف الاعتمادات المستندية على خلفية FastAPI وPostgreSQL متعددة المستأجرين، حيث تفرض قاعدة البيانات القواعد لا انضباط الموظفين. عزل المستأجرين يتم عبر أمان مستوى الصفوف في PostgreSQL، وتعمل الواجهة بدور لا يستطيع تجاوزه. صرف الرولات يأخذ قفلاً على الصف، ومخزون الغزل يتحرك فقط عبر دفتر قيود إلحاقي، وورديات النسج والحياكة تقيّد الغزل في المعاملة نفسها، وتُحسب تكلفة الاستيراد الفعلية على الخادم. ويطلق Mill Pulse سبعة تنبيهات حتمية، يعرض كل منها الأرقام التي أطلقته.",
    impact: "42 اختباراً للخلفية تعمل على PostgreSQL حقيقي بالدور محدود الصلاحيات، منها اختبار سباق صرف متزامن يفشل إذا أُزيل القفل. العرض التجريبي العام بلا تكلفة استضافة: الواجهة نفسها تخدم الـAPI من المتصفح وفق نسخة من قواعد الخلفية، وأعطت أرقاماً مطابقة للنظام الحقيقي. لا يوجد عميل إنتاجي بعد؛ فوترة CMT والدفاتر والمالية مخطط لها ولم تُبنَ.",
    description: "ERP متعدد المستأجرين لمصانع الأقمشة: سجل الرولات ودفتر الغزل والأنوال والاستيراد وتتبع الرولات، مع عرض تجريبي مباشر بلا تسجيل.",
    tech: ["FastAPI", "PostgreSQL RLS", "SQLAlchemy 2", "Next.js 15", "TypeScript", "pytest"],
    github: "https://github.com/asadullah48/textile-erp-platform",
    demo: "https://textile-erp-platform.vercel.app/",
    metrics: [
      { label: "الاختبارات",       value: "42"     },
      { label: "قواعد التنبيه",    value: "7"      },
      { label: "الوحدة 1",         value: "مكتملة" },
    ],
    featured: true,
  },
  {
    id: "devunity",
    title: "منصة DevUnity",
    status: "Featured",
    tagline: "مركز مجتمع مطورين مفتوح المصدر",
    problem: "المطورون الباكستانيون يفتقرون إلى منصة أسئلة وأجوبة محلية تراعي السياق. معظم البدائل عامة جداً وليست مجتمعية.",
    solution: "منصة مجتمع مفتوحة المصدر مع أسئلة وأجوبة متسلسلة ومدونات وتعاون في المشاريع واقتراحات إجابات بالذكاء الاصطناعي. مبنية بـ Next.js 15 App Router وshadcn/ui.",
    impact:
      "متاحة مع الشيفرة ونشر حي. هذا الموقع هو تلك الشيفرة نفسها: منسّق Agents SDK وخادم MCP والدستور تُشحن جميعها من هذا المستودع.",
    description: "منصة مجتمع مطورين مفتوحة المصدر مع أسئلة وأجوبة ومدونات وميزات تعاون.",
    tech: ["Next.js 15", "TypeScript", "Tailwind CSS", "shadcn/ui", "PostgreSQL"],
    github: "https://github.com/asadullah48/asadullahshafique_devunity",
    demo:   "https://asadullahshafique-devunity.vercel.app",
    image:  "/images/devunity-preview.svg",
    metrics: [
      { label: "التقنية",  value: "Next.js 15"   },
      { label: "الحالة",   value: "مباشر"        },
      { label: "الرخصة",   value: "مفتوح المصدر" },
    ],
    featured: true,
  },
  {
    id: "stitching-packing",
    title: "نظام CMT للتخييط والتعبئة",
    status: "Featured",
    tagline: "مبني لوحدة الخياطة الخاصة بي ومستخدم فيها يوميًا",
    description: "إدارة الإنتاج لأعمال التخييط والتعبئة (القص والخياطة والتشطيب): دورة حياة الطلب من الانتظار حتى الشحن، وجلسات التخييط والتعبئة مع فحص الجودة، وأربع سلاسل فواتير تُنشأ عند الشحن من قوالب الأسعار، وحسابات النقد والبنك، ودفاتر الأطراف مع تصدير CSV/XLSX، ومخزون قائمة المواد، وروابط فواتير عامة للقراءة فقط.",
    tech: ["Next.js 15", "FastAPI", "SQLAlchemy 2", "PostgreSQL", "Alembic", "TypeScript"],
    github: "https://github.com/asadullah48/cmt-stitching-system",
    demo: "https://cmt-stitching-asadullah-shafiques-projects.vercel.app/",
    metrics: [
      { label: "سلاسل الفواتير", value: "4"         },
      { label: "الترحيلات",      value: "24"        },
      { label: "القطاع",         value: "CMT/ملابس" },
    ],
  },
  {
    id: "paid-growth-measured",
    title: "Paid Growth, Measured",
    status: "In Development",
    tagline: "مساحة عمل للوكالات الإعلانية يمكن فيها تتبّع كل رقم وكل ادعاء إعلاني",
    description: "مساحة عمل لوكالات الإعلان: إدارة العملاء والطلبات وفريق العمل والمهام، ومراجعة الأعمال الإبداعية واعتمادها من العميل، وتخطيط الحملات مع استيراد وتصدير ملفات CSV بعد التحقق منها. تحفظ حزم سياق العميل الحقائق التي يعتمدها العميل، وتُبنى النصوص الإعلانية من قوالب تربط كل ادعاء بحقيقة معتمدة، وتعتمد التقارير الشهرية على لقطات ثابتة للأرقام مع اعتماد متسلسل من مدير الحساب ثم العميل وتصدير PDF. عرض مباشر للقراءة فقط ببيانات اصطناعية (دخول بنقرة واحدة لكل دور من الأدوار الخمسة)، دون ربط مباشر بمنصات الإعلان.",
    tech: ["FastAPI", "Next.js 16", "PostgreSQL", "SQLAlchemy 2", "Alembic", "TypeScript"],
    github: "https://github.com/asadullah48/paid-growth-measured",
    demo: "https://paid-growth-measured.vercel.app",
    metrics: [
      { label: "الاختبارات", value: "29"            },
      { label: "الأدوار",    value: "5"             },
      { label: "المرحلة",    value: "عرض مباشر" },
    ],
    isNew: true,
  },
  {
    id: "rag-textbook",
    title: "منصة الكتب المدرسية بـ RAG",
    status: "Completed",
    tagline: "كتاب الذكاء الاصطناعي المادي والروبوتات البشرية مع مدرّس يستشهد بالكتاب",
    description: "كتاب دراسي من 13 أسبوعاً في الذكاء الاصطناعي المادي والروبوتات البشرية (ROS 2 وGazebo وNVIDIA Isaac ونماذج الرؤية واللغة والفعل) مع مدرّس RAG يجيب من الكتاب ويربط القسم الذي استخدمه بالضبط. من دون خادم يسترجع داخل المتصفح من فهرس يُبنى مع الموقع ويرفض الأسئلة التي لا يغطيها الكتاب؛ وعندما تكون خلفية FastAPI سليمة يتحول إلى Gemini فوق Qdrant. بُني بمنهجية Spec-Kit Plus لهاكاثون Panaversity.",
    tech: ["Docusaurus", "TypeScript", "FastAPI", "Gemini", "Qdrant", "Neon Postgres"],
    github: "https://github.com/asadullah48/physical-ai-textbook-speckit",
    demo: "https://asadullah48.github.io/physical-ai-textbook-speckit/",
    metrics: [
      { label: "الفصول",      value: "16"         },
      { label: "الاختبارات",  value: "48"         },
      { label: "الاسترجاع",   value: "RAG + BM25" },
    ],
  },
];

const STATUS_ICONS: Record<ProjectStatus, React.ReactNode> = {
  "Enterprise Grade": <ShieldCheck className="w-3 h-3" />,
  Flagship:         <ShoppingBag className="w-3 h-3" />,
  Featured:         <Star className="w-3 h-3" />,
  "In Development": <Clock className="w-3 h-3" />,
  Completed:        <Zap className="w-3 h-3" />,
  Research:         <Zap className="w-3 h-3" />,
  Reference:        <FlaskConical className="w-3 h-3" />,
  "Running weekly": <Repeat className="w-3 h-3" />,
};

/**
 * Hierarchy is carried by INTENSITY of one colour, not by hue. Flagship gets
 * the full brand + bloom; Featured a softer cyan; everything else recedes to
 * neutral. That is what makes a grid scan — five competing hues flatten it,
 * because every card shouts equally loud.
 */
type StatusTone = {
  badge: string;   // badge fill + border
  accent: string;  // tagline / metric text
  card: string;    // card border, resting + hover
  rule: string;    // the 2px bar across the card top
};

const STATUS_TOKENS: Record<ProjectStatus, StatusTone> = {
  // Peer of Flagship at the top tier: same full-brand intensity, distinguished
  // by icon and label rather than by a second accent hue.
  "Enterprise Grade": {
    badge:  "bg-brand/15 text-brand border-brand/40",
    accent: "text-brand",
    card:   "border-brand/25 hover:border-brand/50",
    rule:   "via-brand/70",
  },
  Flagship: {
    badge:  "bg-brand/15 text-brand border-brand/40",
    accent: "text-brand",
    card:   "border-brand/25 hover:border-brand/50",
    rule:   "via-brand/70",
  },
  Featured: {
    badge:  "bg-brand/10 text-brand-soft border-brand/25",
    accent: "text-brand-soft",
    card:   "border-border hover:border-brand/35",
    rule:   "via-brand/40",
  },
  "In Development": {
    badge:  "bg-surface-3 text-muted-foreground border-border",
    accent: "text-muted-foreground",
    card:   "border-border hover:border-brand/25",
    rule:   "via-muted-foreground/30",
  },
  Completed: {
    badge:  "bg-surface-3 text-muted-foreground border-border",
    accent: "text-muted-foreground",
    card:   "border-border hover:border-brand/25",
    rule:   "via-muted-foreground/30",
  },
  // Synthetic-data reference implementations: real code and tests, no
  // production traffic. Neutral, like Completed — never a top-tier tone.
  Reference: {
    badge:  "bg-surface-3 text-muted-foreground border-border",
    accent: "text-muted-foreground",
    card:   "border-border hover:border-brand/25",
    rule:   "via-muted-foreground/30",
  },
  Research: {
    badge:  "bg-violet/10 text-brand-soft border-violet/25",
    accent: "text-muted-foreground",
    card:   "border-border hover:border-brand/25",
    rule:   "via-violet/40",
  },
  // A live, scheduled system (real data, real runs): same tone as Featured.
  "Running weekly": {
    badge:  "bg-brand/10 text-brand-soft border-brand/25",
    accent: "text-brand-soft",
    card:   "border-border hover:border-brand/35",
    rule:   "via-brand/40",
  },
};

function StatusBadge({ status, label }: { status: ProjectStatus; label: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium ${STATUS_TOKENS[status].badge}`}
    >
      {STATUS_ICONS[status]}
      {label}
    </span>
  );
}

function ProjectCard({
  project,
  labels,
}: {
  project: Project;
  labels: Record<string, string>;
}) {
  const [expanded, setExpanded] = useState(false);
  const [terminalView, setTerminalView] = useState(false);
  const hasCaseStudy = !!(project.problem && project.solution && project.impact);
  const tone = STATUS_TOKENS[project.status];
  // Only the ids curated in module-flows.ts get this button — a project with
  // no entry there gets nothing extra, the same drop-rather-than-fabricate
  // convention FLAGSHIP_IDS uses.
  const flow = MODULE_FLOWS[project.id];

  // Spotlight: track the cursor via CSS vars so the glow follows the mouse
  // without triggering React re-renders on every pointer move.
  const handleSpotlight = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  // glass-panel supplies the blur, lit rim and tinted drop shadow; the status
  // tone supplies only the border. Cards sit over the ambient command-field,
  // so the blur has something real to refract instead of frosting flat carbon.
  // `layout` (framer's automatic layout animation) is gone and not replaced.
  // Its only job was to ease the card's height change when the case study
  // expanded, and the grid-template-rows transition on that section now
  // animates the same resize directly.
  return (
    <Reveal
      onMouseMove={handleSpotlight}
      className={`group glass-panel relative rounded-panel overflow-hidden transition-all duration-300 ease-spring flex flex-col spotlight-border hover:-translate-y-1 ${tone.card}`}
    >
      <div
        className={`h-0.5 w-full flex-shrink-0 bg-gradient-to-r from-transparent to-transparent ${tone.rule}`}
      />

      {/* Cursor-tracking glow (position set by handleSpotlight) */}
      <div className="spotlight-overlay absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-[1]" />

      {project.image && (
        // Fixed 200px band + `fill` gives next/image a bounded box to lay out
        // against, so the card never reflows once the asset decodes.
        // `sizes` matches the 1/2/3-column grid below or the browser would
        // fetch a full-width source for a ~380px slot.
        <div className="relative w-full h-[200px] overflow-hidden bg-surface-1">
          <Image
            src={project.image}
            alt={`${project.title} — interface preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            // NOT `priority`. The Projects grid sits far below the fold —
            // after Hero, TechMarquee, About, Skills, AgentEngineering and
            // Roadmap — so preloading the first card stole bandwidth from
            // Hero's image, which is the real LCP element. next/image lazy
            // loads by default, which is correct here.
            loading="lazy"
            // The optimizer rejects SVG unless `dangerouslyAllowSVG` is on.
            // Vectors gain nothing from resizing, so bypass the pipeline for
            // them instead of loosening that flag site-wide.
            unoptimized={project.image.endsWith(".svg")}
            className="object-cover object-top transition-transform duration-500 ease-spring group-hover:scale-[1.03]"
          />
        </div>
      )}

      {project.isNew && (
        <div className="absolute top-4 end-4 z-10">
          {/* `animate-think-pulse` rather than Tailwind's `animate-pulse`:
              the site's own heartbeat easing, and it stops under
              prefers-reduced-motion via the one block in globals.css. */}
          <span className="text-eyebrow font-bold px-2 py-0.5 rounded-full bg-brand/15 text-brand border border-brand/40 animate-think-pulse">
            {labels.new}
          </span>
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={project.status} label={labels[project.status] ?? project.status} />
          {/* Sits beside the status badge, not buried in the expandable case
              study, because the two answer different questions and a reader who
              never expands the card still needs the second answer. `status`
              says how mature the CODE is; this says how real the DATA is.
              Deliberately neutral styling — muted, not a warning colour. This
              is a factual classification of a legitimate reference
              implementation, not a defect notice, and dressing it as a warning
              would misrepresent the work in the opposite direction. */}
          {project.dataMode === "reference" && (
            <span
              title={labels.referenceDataTitle}
              className="rounded-full border border-border bg-surface-2 px-2 py-0.5 font-mono text-eyebrow text-muted-foreground"
            >
              {labels.referenceData}
            </span>
          )}
        </div>
        <h3 className="font-display text-xl font-bold text-foreground mt-3 mb-1.5 group-hover:text-brand transition-colors duration-200 pe-12">
          {project.title}
        </h3>
        <p className={`text-sm font-medium mb-4 ${tone.accent}`}>
          {project.tagline}
        </p>
        <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">{project.description}</p>

        {project.metrics && (
          <div className="flex gap-6 mb-5 flex-wrap">
            {project.metrics.map((m) => (
              <div key={m.label}>
                {/* tabular-nums so metric values line up column-to-column
                    instead of jittering with proportional digits. */}
                <div className={`font-display font-bold text-sm tabular-nums ${tone.accent}`}><bdi>{m.value}</bdi></div>
                <div className="text-muted-foreground text-xs mt-0.5"><bdi>{m.label}</bdi></div>
              </div>
            ))}
          </div>
        )}

        {/* Stack, in two readings of the SAME data: chips for scanning, a
            terminal log for the "this is a system, not a brochure" register.
            Deliberately a toggle rather than an addition — showing both would
            just be the tech list twice. */}
        <div className="mb-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-eyebrow uppercase text-muted-foreground">
              {terminalView ? labels.terminalView : labels.stack}
            </span>
            <button
              type="button"
              onClick={() => setTerminalView((v) => !v)}
              // aria-pressed, not aria-expanded: this toggles BETWEEN two
              // representations, it does not reveal extra content.
              aria-pressed={terminalView}
              aria-label={terminalView ? labels.showChips : labels.showTerminal}
              title={terminalView ? labels.showChips : labels.showTerminal}
              className="rounded-sm p-1 text-muted-foreground transition-colors duration-200 hover:bg-brand/10 hover:text-brand"
            >
              {terminalView ? <LayoutGrid className="h-3.5 w-3.5" /> : <Terminal className="h-3.5 w-3.5" />}
            </button>
          </div>

          {/* Was AnimatePresence mode="wait". The two views are mutually
              exclusive and each remounts when `terminalView` flips, so a CSS
              enter animation replays on its own and they can never overlap —
              exactly what mode="wait" was there to guarantee. The outgoing
              view now disappears instantly instead of fading out. */}
          {terminalView ? (
            <div
              key="terminal"
              className="rounded-lg border border-border bg-surface-1 p-3 font-mono text-xs animate-in fade-in-0 duration-200"
            >
              <div className="mb-2 flex items-center gap-1.5 border-b border-border pb-2">
                <span className="h-2 w-2 rounded-full bg-surface-3" />
                <span className="h-2 w-2 rounded-full bg-surface-3" />
                <span className="h-2 w-2 rounded-full bg-surface-3" />
                <span className="ml-1.5 truncate text-muted-foreground">{project.id}</span>
              </div>
              <p className="text-brand">$ inspect --stack</p>
              <ul className="mt-1 space-y-0.5">
                {project.tech.map((tech) => (
                  <li key={tech} className="flex items-center gap-2">
                    <span className="text-brand/50">›</span>
                    <span className="text-muted-foreground"><bdi>{tech.toLowerCase()}</bdi></span>
                    <span className="ml-auto text-brand-soft">ok</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-brand-soft">
                ✓ {project.tech.length} {labels.modulesResolved}
              </p>
            </div>
          ) : (
            <div key="chips" className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span key={tech} className="px-2.5 py-1 bg-surface-3/60 border border-border text-muted-foreground text-xs rounded-md font-mono hover:border-brand/30 hover:text-brand-soft transition-colors">
                  <bdi>{tech}</bdi>
                </span>
              ))}
            </div>
          )}
        </div>

        {(hasCaseStudy || flow) && (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-4">
            {hasCaseStudy && (
              <button
                type="button"
                onClick={() => setExpanded(!expanded)}
                aria-expanded={expanded}
                className={`flex items-center gap-2 text-xs font-medium transition-colors duration-200 w-fit hover:text-brand ${
                  expanded ? "text-brand" : "text-muted-foreground"
                }`}
              >
                {expanded ? (
                  <><ChevronUp className="w-3.5 h-3.5" /> {labels.hideCaseStudy}</>
                ) : (
                  <><ChevronDown className="w-3.5 h-3.5" /> {labels.viewCaseStudy}</>
                )}
              </button>
            )}
            {flow && (
              <ModuleFlowDialog
                flow={flow}
                title={project.title}
                statusBadge={<StatusBadge status={project.status} label={labels[project.status] ?? project.status} />}
                problem={project.problem}
                solution={project.solution}
                impact={project.impact}
                tech={project.tech}
                github={project.github}
                demo={project.demo}
                labels={{
                  inspectSystem: labels.inspectSystem,
                  problem: labels.problem,
                  solution: labels.solution,
                  impact: labels.impact,
                  viewCode: labels.viewCode,
                  viewDemo: labels.viewDemo,
                }}
              />
            )}
          </div>
        )}

        {/* The grid-template-rows 0fr -> 1fr idiom. CSS cannot transition to
            `height: auto`, which is the whole reason this was a JS animation,
            but it CAN transition a grid track between those two values and let
            the row resolve to the content's natural height.
            This is the one conversion that gains a capability: the element
            stays mounted, so unlike every other AnimatePresence removal here
            the CLOSE animates too. Kept out of the DOM entirely when the
            project has no case study, and hidden from assistive tech while
            collapsed since it is visually inert then. */}
        {hasCaseStudy && (
          <div
            aria-hidden={!expanded}
            className={`grid transition-[grid-template-rows] duration-300 ease-out ${
              expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            }`}
          >
            <div className="overflow-hidden">
              {/* Problem → Solution → Impact reads as a progression, so it is
                  keyed to RISING cyan intensity rather than to three unrelated
                  hues. The previous version paired a `bg-brand` cyan dot with
                  #84cc16 lime text on the same row — a half-finished migration
                  that visibly contradicted itself. */}
              <div className="border border-border rounded-lg p-5 mb-5 space-y-4 bg-surface-1/60">
                {[
                  { label: labels.problem,  dot: "bg-muted-foreground/50", text: "text-muted-foreground", body: project.problem  },
                  { label: labels.solution, dot: "bg-brand/50",            text: "text-brand-soft",       body: project.solution },
                  { label: labels.impact,   dot: "bg-brand",               text: "text-brand",            body: project.impact   },
                  // Planned work drops back to the muted tone: it is not
                  // evidence, so it must not inherit Impact's full-cyan weight.
                  ...(project.next
                    ? [{ label: labels.next, dot: "bg-muted-foreground/50", text: "text-muted-foreground", body: project.next }]
                    : []),
                ].map((row) => (
                  <div key={row.label}>
                    <div className={`text-eyebrow font-semibold uppercase mb-2 flex items-center gap-2 ${row.text}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${row.dot} inline-block`} />
                      {row.label}
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{row.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-3 mt-auto">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm border border-border hover:border-brand/30 px-4 py-2 rounded-md transition-all duration-200 ease-spring active:scale-[0.97]">
              <Github className="w-4 h-4" /> {labels.viewCode}
            </a>
          )}
          {!project.github && project.sourceOnRequest && (
            <span className="flex items-center gap-2 text-muted-foreground text-sm border border-dashed border-border px-4 py-2 rounded-md">
              <Github className="w-4 h-4" aria-hidden="true" /> {labels.sourceOnRequest}
            </span>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-brand text-sm border border-border hover:border-brand/40 px-4 py-2 rounded-md transition-all duration-200 ease-spring active:scale-[0.97]">
              <ExternalLink className="w-4 h-4" /> {labels.viewDemo}
            </a>
          )}
          {project.video && (
            <a href={project.video} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-brand text-sm border border-border hover:border-brand/40 px-4 py-2 rounded-md transition-all duration-200 ease-spring active:scale-[0.97]">
              <Play className="w-4 h-4" /> {labels.viewVideo}
            </a>
          )}
          {project.liveA2a && (
            <span className="flex flex-wrap items-center gap-2">
              <a href={project.liveA2a.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-brand text-sm border border-border hover:border-brand/40 px-4 py-2 rounded-md transition-all duration-200 ease-spring active:scale-[0.97]">
                <ExternalLink className="w-4 h-4" /> {labels.viewLiveA2a}
              </a>
              <span className="text-xs text-muted-foreground">{project.liveA2a.note}</span>
            </span>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export function ProjectsSection({ compact = false }: { compact?: boolean }) {
  const { t, locale } = useLocale();
  const PROJECTS = locale === "ar" ? PROJECTS_AR : PROJECTS_EN;

  // Spotlight is the default view: 32 cards is a wall, and a reader deciding
  // whether to make contact should not have to survive all of them to find the
  // six that carry the argument. Nothing is hidden — the count on the second
  // tab states the real total, and the GitHub CTA below still leads to all of
  // it. Collapsed-by-default is the editorial claim; expandable is the proof.
  const [showReference, setShowReference] = useState(false);

  // Flagship keeps FLAGSHIP_IDS order so the sequence is editorial, not
  // whatever order the source array happens to be in. A miss is dropped rather
  // than rendered as a hole: an id renamed in the data should quietly shorten
  // the row, never crash the section or leave a blank card.
  const flagship = (compact ? HOME_IDS : FLAGSHIP_IDS).map((id) =>
    PROJECTS.find((p) => p.id === id)
  ).filter((p): p is Project => Boolean(p));

  const engineering = PROJECTS.filter((p) => tierOf(p) === "engineering");
  const reference = PROJECTS.filter((p) => tierOf(p) === "reference");

  const labels = {
    new: t("projects.new"),
    referenceData: t("projects.referenceData"),
    referenceDataTitle: t("projects.referenceDataTitle"),
    viewCode: t("projects.viewCode"),
    viewDemo: t("projects.viewDemo"),
    viewVideo: t("projects.viewVideo"),
    viewLiveA2a: t("projects.viewLiveA2a"),
    viewCaseStudy: t("projects.viewCaseStudy"),
    hideCaseStudy: t("projects.hideCaseStudy"),
    inspectSystem: t("projects.inspectSystem"),
    problem: t("projects.problem"),
    solution: t("projects.solution"),
    impact: t("projects.impact"),
    next: t("projects.next"),
    sourceOnRequest: t("projects.sourceOnRequest"),
    Flagship: t("projects.flagship"),
    "Enterprise Grade": t("projects.enterpriseGrade"),
    // Hardcoded English, matching the status labels below rather than
    // `t()`: these keys do not exist in the locale files yet, and a missing
    // key renders the raw key string into the card.
    stack: "Stack",
    terminalView: "Terminal",
    showTerminal: "Show as terminal log",
    showChips: "Show as tags",
    modulesResolved: "modules resolved",
    Featured: "Featured",
    "In Development": "In Development",
    Completed: "Completed",
    Research: "Research",
    Reference: t("projects.statusReference"),
    "Running weekly": t("projects.statusRunningWeekly"),
  };

  if (compact) {
    return (
      <section id="projects" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <Reveal className="mb-14 text-center">
            <h2 className="mb-4 text-4xl font-bold text-foreground lg:text-5xl">
              {t("projects.title")} <span className="text-brand">{t("projects.titleHighlight")}</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {flagship.map((project) => (
              <ProjectCard key={project.id} project={project} labels={labels} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href={locale === "ar" ? "/ar/projects" : "/projects"}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-brand/40 px-5 py-2.5 text-sm font-semibold text-brand transition-colors hover:border-brand hover:bg-brand/10"
            >
              {t("projects.seeAll")}
              <span className="tabular-nums text-muted-foreground">· {PROJECTS.length}</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-6">

        <Reveal
          className="text-center mb-14"
        >
          <div className="text-xs font-mono text-brand/60 uppercase tracking-widest mb-3">
            <bdi>{"// projects"}</bdi>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t("projects.title")} <span className="text-brand">{t("projects.titleHighlight")}</span>
          </h2>
          <div className="w-16 h-0.5 bg-brand mx-auto mb-5" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            {t("projects.subtitle")}
          </p>
        </Reveal>

        {/* The 21-platform matrix indexes the ecosystem; the grid below
            argues individual platforms in depth. Index first, then depth -
            a reviewer checking coverage should not have to scroll a few
            dozen cards to find out how many platforms there are. */}
        <AgentEcosystem referenceCount={reference.length} />

        {/* ------------------------------------------------------------------
            TIER 1 — FLAGSHIP. Two columns, not three, so these cards are
            physically larger than everything below them. Size is the hierarchy
            signal here; a heading alone would not survive a reader who skims.
            ------------------------------------------------------------------ */}
        <Reveal className="mb-8">
          <h3 className="font-display text-2xl font-bold text-foreground">
            {t("projects.tierFlagship")}{" "}
            <span className="font-mono text-base font-normal tabular-nums text-muted-foreground">
              {flagship.length}
            </span>
          </h3>
          <p className="mt-2 max-w-3xl text-pretty text-sm leading-relaxed text-muted-foreground">
            {t("projects.tierFlagshipDesc")}
          </p>
        </Reveal>

        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {flagship.map((project) => (
            <ProjectCard key={project.id} project={project} labels={labels} />
          ))}
        </div>

        <Reveal className="mb-20 text-center">
          <a
            href="https://discord.gg/JFSrdyXJqz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-brand"
          >
            {t("projects.discordCta")}
          </a>
        </Reveal>

        {/* ------------------------------------------------------------------
            TIER 2 — ENGINEERING. Three columns: present in full, visibly
            secondary to the four above.
            ------------------------------------------------------------------ */}
        <Reveal className="mb-8">
          <h3 className="font-display text-2xl font-bold text-foreground">
            {t("projects.tierEngineering")}{" "}
            <span className="font-mono text-base font-normal tabular-nums text-muted-foreground">
              {engineering.length}
            </span>
          </h3>
          <p className="mt-2 max-w-3xl text-pretty text-sm leading-relaxed text-muted-foreground">
            {t("projects.tierEngineeringDesc")}
          </p>
        </Reveal>

        <div className="mb-20 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {engineering.map((project) => (
            <ProjectCard key={project.id} project={project} labels={labels} />
          ))}
        </div>

        {/* ------------------------------------------------------------------
            TIER 3 — REFERENCE. Collapsed by default and rendered as rows, not
            cards. Twenty full cards of synthetic-data implementations is
            precisely what makes a portfolio read as a pile of experiments; a
            compact index reads as a catalogue, which is what this is.

            Nothing is hidden: the count is stated on the toggle, and every row
            still links to its source. Collapsed-by-default is the editorial
            claim; expandable is the proof.
            ------------------------------------------------------------------ */}
        <Reveal className="mb-6">
          <h3 className="font-display text-2xl font-bold text-foreground">
            {t("projects.tierReference")}{" "}
            <span className="font-mono text-base font-normal tabular-nums text-muted-foreground">
              {reference.length}
            </span>
          </h3>
          <p className="mt-2 max-w-3xl text-pretty text-sm leading-relaxed text-muted-foreground">
            {t("projects.tierReferenceDesc")}
          </p>
        </Reveal>

        <Reveal className="mb-6">
          <button
            type="button"
            onClick={() => setShowReference(!showReference)}
            aria-expanded={showReference}
            aria-controls="reference-implementations"
            className="inline-flex items-center gap-2 rounded-lg border border-brand/20 bg-surface-2 px-4 py-2 font-mono text-sm text-brand transition-colors duration-200 hover:bg-brand/10"
          >
            {showReference ? (
              <>
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
                {t("projects.hideReference")}
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
                {t("projects.showReference")}
                <span className="opacity-60 tabular-nums">
                  {reference.length}
                </span>
              </>
            )}
          </button>
        </Reveal>

        {showReference && (
          <ul
            id="reference-implementations"
            className="mb-4 grid grid-cols-1 gap-px bg-border/50"
          >
            {reference.map((project) => (
              <li
                key={project.id}
                className="flex flex-col gap-1 bg-background px-4 py-4 transition-colors duration-200 hover:bg-surface-1/50 sm:flex-row sm:items-baseline sm:gap-4"
              >
                <span className="min-w-[9rem] font-semibold text-foreground">
                  {project.title.split(":")[0]}
                </span>
                <span className="flex-1 text-sm text-muted-foreground">
                  {project.tagline}
                </span>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  <bdi>{project.metrics?.[0]?.value}</bdi> <bdi>{project.metrics?.[0]?.label}</bdi>
                </span>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${labels.viewDemo}: ${project.title}`}
                    className="inline-flex items-center gap-1 font-mono text-xs text-brand-soft transition-colors hover:text-brand"
                  >
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    {labels.viewDemo}
                  </a>
                )}
                {project.video && (
                  <a
                    href={project.video}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${labels.viewVideo}: ${project.title}`}
                    className="inline-flex items-center gap-1 font-mono text-xs text-brand-soft transition-colors hover:text-brand"
                  >
                    <Play className="h-3 w-3" aria-hidden="true" />
                    {labels.viewVideo}
                  </a>
                )}
                {project.liveA2a && (
                  <a
                    href={project.liveA2a.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${labels.viewLiveA2a}: ${project.title}`}
                    className="inline-flex items-center gap-1 font-mono text-xs text-brand-soft transition-colors hover:text-brand"
                  >
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    {labels.viewLiveA2a}
                  </a>
                )}
                {project.liveA2a && (
                  <span className="font-mono text-xs text-muted-foreground">{project.liveA2a.note}</span>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-brand-soft transition-colors hover:text-brand"
                  >
                    <Github className="h-3 w-3" aria-hidden="true" />
                    <span className="sr-only">
                      {labels.viewCode}: {project.title}
                    </span>
                    {t("projects.viewCode")}
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}

        <Reveal step={3}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/asadullah48"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-brand/40 text-brand hover:bg-brand/10 px-6 py-3 rounded-lg transition-all duration-200"
          >
            <Github className="w-4 h-4" />
            {t("projects.viewAllGithub")}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export default ProjectsSection;
