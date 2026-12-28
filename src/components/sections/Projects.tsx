"use client";

import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useParallax } from "@/hooks/useParallax";
import { GitHubHeatmap } from "@/components/ui/GitHubHeatmap";

type Category = "All" | "AI" | "Systems" | "Full Stack";

interface ProjectMetric {
  value: string;
  label: string;
}

interface Project {
  id: string;
  title: string;
  category: Exclude<Category, "All">;
  subtitle: string;
  description: string;
  metrics: readonly ProjectMetric[];
  flow: readonly string[];
  details: readonly string[];
  tags: readonly string[];
  date: string;
  link: string;
  github: string;
}

const CATEGORIES: readonly Category[] = ["All", "AI", "Systems", "Full Stack"];

const PROJECTS: readonly Project[] = [
  {
    id: "01",
    title: "IncidentIQ",
    category: "AI",
    subtitle: "Multi-Agent AI Incident Investigation & Remediation Platform",
    description:
      "Helps an on-call engineer work out what broke, using logs, metrics and runbooks. It suggests a fix but waits for human approval.",
    metrics: [
      { value: "100%", label: "Hit@3 Retrieval" },
      { value: "0.975", label: "MRR Score" },
      { value: "24/24", label: "Eval Runs Passed" },
    ],
    flow: ["LangGraph Supervisor", "4 Parallel Agents", "Citation Guards", "Human Approval"],
    details: [
      "Multi-Agent LangGraph Orchestration & MCP Tooling: Built a deterministic supervisor fanning out across 4 parallel branches (Metrics, Logs, Runbook RAG, and Episodic Memory) backed by FastMCP servers, Okapi BM25 + Jaccard retrieval (Hit@3 100%, MRR 0.975), and SQLite persistence across 8 Alembic-managed tables.",
      "Groundedness, Guardrails & Human Approval: Enforced regex input/output guards (20/20 red-team probes blocked), citation-validity verification (0.85 groundedness / 0.50 abstention thresholds), token-level cost accounting via LiteLLM, and HMAC capability-token approval gating dry-run remediation actions.",
      "End-to-End Evaluation & Observability UI: Paired a fault-injectable 4-service FastAPI shop workload and Prometheus scraping with an in-process evaluation harness (100% accuracy, groundedness, abstention, and action safety across 24 runs on IncidentBench-mini), SSE streaming, and a Next.js 16 + BFF proxy dashboard.",
    ],
    tags: [
      "FastAPI",
      "LangGraph",
      "Next.js 16",
      "TypeScript",
      "FastMCP",
      "LiteLLM",
      "SQLite",
      "Alembic",
      "BM25 RAG",
      "Prometheus",
      "Langfuse",
      "Tailwind CSS v4",
      "Docker",
    ],
    date: "Nov 2026",
    link: "#",
    github: "https://github.com/MayankV004/incidentiq",
  },
  {
    id: "02",
    title: "BigO",
    category: "Full Stack",
    subtitle: "Personal Placement-Prep Tracker & Core CS Knowledge Base",
    description:
      "Multi-user placement preparation tracker and CS knowledge platform organizing DSA problems by core pattern variations, CS subject notes, and interactive flashcards with visual analytics.",
    metrics: [
      { value: "12+", label: "DSA Patterns" },
      { value: "90-day", label: "Activity Heatmap" },
      { value: "Live", label: "bigoprep.tech" },
    ],
    flow: ["DSA Patterns", "Core CS Notes", "Velocity Charts", "Invite RBAC"],
    details: [
      "Pattern-Based DSA Tracker: Structured 12+ core patterns (Sliding Window, DP, Graphs, Monotonic Stack, etc.) grouped by fundamental variation with rich metadata (Easy/Med/Hard, platform links, tags) and Markdown notes.",
      "Core CS & Advanced Systems: Integrated notes and revision modules for OS, DBMS, CN, OOP alongside deep dives into System Design, DevOps, Docker, Kubernetes, and GenAI with live MD editor (@uiw/react-md-editor & Shiki).",
      "Analytics & User Governance: Tracked candidate activity via 90-day SVG heatmaps, Recharts completion velocity charts, invite-only registration via Resend/React Email, RBAC, and OpenTelemetry observability.",
    ],
    tags: [
      "Next.js 16",
      "TypeScript",
      "Better Auth",
      "MongoDB",
      "Mongoose 9",
      "TanStack Query",
      "Tailwind CSS v4",
      "Recharts",
      "Resend",
      "OpenTelemetry",
    ],
    date: "Aug 2026",
    link: "https://www.bigoprep.tech",
    github: "https://github.com/MayankV004/OA-prep",
  },
  {
    id: "03",
    title: "Throttle",
    category: "Systems",
    subtitle: "Production API Gateway & Distributed Rate Limiter in Go",
    description:
      "A rate limiter in Go that keeps limits consistent across 3 replicas. In local tests at 1,000 RPS, p99 latency was 1.15 ms.",
    metrics: [
      { value: "1.15 ms", label: "p99 Latency" },
      { value: "1,000", label: "RPS Local Test" },
      { value: "3", label: "Synced Replicas" },
    ],
    flow: ["Client Traffic", "Go API Gateway", "Redis Lua EVALSHA", "Circuit Breaker"],
    details: [
      "Atomic Multi-Replica Rate Limiting: Built 4 swappable algorithms (Token Bucket, Sliding Window Log, Sliding Window Counter, Leaky Bucket) backed by Redis Lua scripts (EVALSHA) to guarantee atomic quota accuracy across N gateway replicas without check-and-act race conditions.",
      "Config-Driven Routing & Hot Reloads: Architected dynamic YAML route configuration and tier resolution with zero-downtime hot reloads via SIGHUP signals without dropping active HTTP traffic.",
      "Resilience & Observability: Implemented an automated Circuit Breaker with Fail-Open / Fail-Closed fallback policies, L1 sub-millisecond in-process caching, and Prometheus + Grafana metrics monitoring sub-millisecond latency histograms.",
    ],
    tags: [
      "Go (Golang)",
      "Redis",
      "Lua",
      "Docker Compose",
      "Nginx",
      "Prometheus",
      "Grafana",
      "chi Router",
      "YAML",
      "Vegeta",
      "k6",
    ],
    date: "Jul – Aug 2026",
    link: "#",
    github: "https://github.com/MayankV004/distribute-rate-limiter",
  },
  {
    id: "04",
    title: "ClearNote",
    category: "AI",
    subtitle: "AI-Powered Clinical Workflow Automation Platform",
    description:
      "Turns a recorded consultation into draft clinical notes and flags drug interactions for a doctor to review.",
    metrics: [
      { value: "SOAP", label: "Clinical Notes" },
      { value: "pgvector", label: "Guideline RAG" },
      { value: "Redis", label: "LLM Cache" },
    ],
    flow: ["Deepgram Audio", "Gemini / Groq", "pgvector RAG", "PDF Prescription"],
    details: [
      "Engineered an end-to-end pipeline transcribing doctor-patient audio via Deepgram, generating SOAP notes through Gemini/Groq LLMs, running drug-interaction checks, and exporting formatted PDF prescriptions via WeasyPrint — with Redis caching LLM responses to cut repeat API costs.",
      "Built a RAG pipeline with LangChain and pgvector to chunk and embed medical guidelines into PostgreSQL, grounding LLM outputs against clinical standards rather than raw generation; stored audio/documents in S3-compatible object storage (AWS S3/MinIO).",
      "Provisioned cloud infrastructure with Terraform, enforced code quality via GitHub Actions (lint/test checks on every PR), and validated logic with Pytest unit and integration tests.",
    ],
    tags: [
      "FastAPI",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "AWS S3/MinIO",
      "LangChain",
      "Gemini",
      "Groq",
      "Deepgram",
      "Docker",
      "GitHub Actions",
      "Terraform",
      "Pytest",
    ],
    date: "May – Jun 2026",
    link: "#",
    github: "https://github.com/MayankV004/clearnote",
  },
  {
    id: "05",
    title: "Pluto",
    category: "AI",
    subtitle: "AI-Powered Frontend Builder",
    description:
      "AI-powered platform that generates production-ready React components from natural language.",
    metrics: [
      { value: "50+", label: "Active Users" },
      { value: "60%", label: "Less Boilerplate" },
      { value: "8+", label: "Templates" },
    ],
    flow: ["Prompt", "Gemini API", "E2B Sandbox", "Clerk Credits"],
    details: [
      "Repetitive boilerplate had no reliable path to production-ready components from natural language; engineered a Gemini API platform generating responsive React components inside isolated E2B sandboxes — cutting boilerplate time by 60% across 8+ templates.",
      "Uncontrolled generation requests risked abuse and blocked monetization; built a tiered credit system via Clerk Billing tracked in Prisma/NeonDB — 5 free generations, 100 pro with seamless upgrades, serving 50+ active users since launch.",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "Gemini API",
      "E2B Sandbox",
      "Clerk Auth",
      "Clerk Billing",
      "Prisma",
      "NeonDB",
      "Inngest",
    ],
    date: "Jan – Feb 2026",
    link: "#",
    github: "https://github.com/MayankV004/pluto",
  },
  {
    id: "06",
    title: "Origyn",
    category: "Systems",
    subtitle: "Blockchain Document Verification",
    description:
      "Built a document-verification system to make invoice and receipt forgery instantly detectable, giving recipients cryptographic proof of authenticity without relying on a third-party notary.",
    metrics: [
      { value: "5 req/s", label: "Upload Limit" },
      { value: "30 req/s", label: "API Rate Limit" },
      { value: "10 tx / 5s", label: "Block Sealing" },
    ],
    flow: ["PDF Fingerprint", "SHA-256 Merkle", "Docker Node", "WS Verification"],
    details: [
      "Custom Blockchain & Merkle Tree: Fingerprinted each document via composite SHA-256 hash (filename + raw bytes + extracted PDF text) and anchored it into a dedicated blockchain microservice that batch-seals blocks at 10 transactions or every 5 seconds, with Redis persisting chain state across restarts for zero-dependency tamper detection.",
      "Real-Time, Rate-Limited Architecture: Decoupled the blockchain node from the API layer into independently-scaling Docker services behind Nginx rate limiting (5 req/s upload, 30 req/s API); broadcast verification events via WebSocket + Redis Pub/Sub for admin monitoring.",
    ],
    tags: [
      "Python",
      "FastAPI",
      "Next.js",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Nginx",
      "Cloudflare R2",
    ],
    date: "Feb – Mar 2025",
    link: "#",
    github: "https://github.com/MayankV004/blockchain-receipt-verification",
  },
];

function splitDetail(detail: string): { lead: string | null; body: string } {
  const colonIdx = detail.indexOf(": ");
  if (colonIdx > 0 && colonIdx < 56) {
    return {
      lead: detail.slice(0, colonIdx),
      body: detail.slice(colonIdx + 2),
    };
  }
  return { lead: null, body: detail };
}

function ProjectDetailBody({ project }: { project: Project }) {
  return (
    <div className="flex flex-col gap-6">
      {/* Meta & actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          <span className="text-primary font-semibold">NO. {project.id}</span>
          <span aria-hidden="true">/</span>
          <span>{project.category}</span>
          <span aria-hidden="true">&middot;</span>
          <span>{project.date}</span>
        </div>

        <div className="flex items-center gap-2">
          {project.link !== "#" && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-secondary/50 hover:border-primary/50 hover:text-primary font-mono text-[11px] text-foreground transition-colors duration-200"
            >
              <ExternalLink className="w-3 h-3" />
              Live Site
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group/gh inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 font-mono text-[11px] font-semibold transition-colors duration-200"
          >
            <FaGithub className="w-3.5 h-3.5" />
            GitHub
            <ArrowUpRight className="w-3 h-3 transition-transform duration-200 group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* Title & summary */}
      <div>
        <h3 className="font-sans text-3xl xl:text-4xl font-bold tracking-tight leading-[1.12] text-foreground">
          {project.title}
        </h3>
        <p className="font-serif italic text-xl xl:text-[1.45rem] leading-snug text-primary mt-1.5">
          {project.subtitle}
        </p>
        <p className="text-sm md:text-[15px] leading-relaxed text-muted-foreground mt-4 max-w-2xl">
          {project.description}
        </p>
      </div>

      {/* Signature metrics */}
      <div className="grid grid-cols-3 gap-4 border-y border-border/80 py-5">
        {project.metrics.map((metric) => (
          <div key={metric.label} className="min-w-0">
            <span className="block font-serif italic text-2xl sm:text-3xl leading-none text-foreground truncate">
              {metric.value}
            </span>
            <span className="block font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-muted-foreground mt-1.5">
              {metric.label}
            </span>
          </div>
        ))}
      </div>

      {/* Minimal architecture flow */}
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-3">
          Architecture Flow
        </p>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-2">
          {project.flow.map((step, i) => (
            <div key={step} className="inline-flex items-center gap-2">
              <span className="font-mono text-[11px] px-2.5 py-1 rounded-md border border-border/80 bg-background/70 text-foreground/90">
                {step}
              </span>
              {i < project.flow.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="w-3 h-3 text-primary/70 shrink-0"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Engineering highlights */}
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-3.5">
          Highlights
        </p>
        <ul className="space-y-3.5">
          {project.details.map((detail, i) => {
            const { lead, body } = splitDetail(detail);
            return (
              <li key={i} className="flex gap-3.5 items-start">
                <span className="font-mono text-[10px] text-primary/80 shrink-0 mt-1 tabular-nums">
                  0{i + 1}
                </span>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {lead && (
                    <strong className="font-semibold text-foreground">
                      {lead}:{" "}
                    </strong>
                  )}
                  {body}
                </p>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Tech stack */}
      <div className="pt-4 border-t border-border/70">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] px-2.5 py-1 rounded-md border border-border/70 bg-secondary/40 text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [category, setCategory] = useState<Category>("All");
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(PROJECTS[0].id);

  useParallax(
    headingRef as React.RefObject<HTMLElement>,
    { yPercent: -10, scrub: 1, start: "top bottom", end: "bottom top" },
    sectionRef as React.RefObject<HTMLElement>
  );

  const filteredProjects = useMemo(() => {
    if (category === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  const activeProject = useMemo(() => {
    return (
      filteredProjects.find((p) => p.id === selectedId) ?? filteredProjects[0]
    );
  }, [filteredProjects, selectedId]);

  const handleCategoryChange = (next: Category) => {
    setCategory(next);
    const nextList =
      next === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === next);
    if (nextList.length > 0) {
      setSelectedId(nextList[0].id);
      setMobileOpenId(nextList[0].id);
    }
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="py-24 md:py-32 bg-background relative overflow-x-clip"
    >
      <div className="w-full max-w-8xl mx-auto px-4 md:px-10">
        {/* Header + minimal underline filter bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary/80">
              {"// Selected Work"}
            </p>
            <h2
              ref={headingRef}
              className="font-syne text-4xl md:text-6xl font-bold tracking-tight uppercase text-foreground"
            >
              Projects
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Select a project to inspect its architecture, metrics, and stack.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-5 border-b border-border/70 pb-1"
          >
            {CATEGORIES.map((tab) => {
              const isActive = category === tab;
              const count =
                tab === "All"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === tab).length;
              return (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleCategoryChange(tab)}
                  className={`relative pb-2.5 font-mono text-xs uppercase tracking-[0.16em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm ${
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab}
                  <span className="ml-1.5 text-[10px] text-muted-foreground/65">
                    {count}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-line"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-primary"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Desktop: Interactive Split Showcase ── */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          {/* Left Index */}
          <div className="lg:col-span-5 border-t border-border">
            {filteredProjects.map((project) => {
              const isActive = activeProject.id === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedId(project.id)}
                  onFocus={() => setSelectedId(project.id)}
                  className={`group relative w-full text-left border-b border-border py-7 pl-5 pr-4 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring ${
                    isActive ? "bg-card/60" : "hover:bg-secondary/30"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-active-bar"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 32,
                      }}
                      className="absolute left-0 top-0 bottom-0 w-[2px] bg-primary"
                    />
                  )}

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums transition-colors ${
                          isActive
                            ? "text-primary font-semibold"
                            : "text-muted-foreground/60 group-hover:text-foreground"
                        }`}
                      >
                        {project.id}
                      </span>
                      <div className="min-w-0">
                        <span
                          className={`block font-sans text-2xl xl:text-[1.7rem] font-bold tracking-tight leading-tight transition-colors ${
                            isActive
                              ? "text-foreground"
                              : "text-foreground/75 group-hover:text-foreground"
                          }`}
                        >
                          {project.title}
                        </span>
                        <span className="block text-sm text-muted-foreground mt-1 line-clamp-1">
                          {project.subtitle}
                        </span>
                        <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground/75 mt-3">
                          <span>{project.category}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span>{project.date}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span className="text-foreground/75">
                            {project.metrics[0].value}
                          </span>
                        </div>
                      </div>
                    </div>

                    <ArrowRight
                      aria-hidden="true"
                      className={`w-4 h-4 mt-1.5 shrink-0 transition-all duration-200 ${
                        isActive
                          ? "text-primary translate-x-0.5 opacity-100"
                          : "text-muted-foreground/40 -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Sticky Live Inspection Card */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="relative rounded-2xl bg-card text-card-foreground border border-border shadow-[0_24px_60px_-24px_rgba(0,0,0,0.3)] dark:shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)] overflow-hidden">
              {/* Razor-thin top accent hairline */}
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-primary/75 to-transparent"
              />

              <div className="p-8 xl:p-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{
                      duration: 0.24,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <ProjectDetailBody project={activeProject} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* ── Mobile & Tablet: Inline Accordions ── */}
        <div className="lg:hidden border-t border-border">
          {filteredProjects.map((project) => {
            const isOpen = mobileOpenId === project.id;
            const panelId = `project-mobile-panel-${project.id}`;
            return (
              <div key={project.id} className="border-b border-border">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setMobileOpenId(isOpen ? null : project.id)}
                  className="w-full py-6 px-1 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="flex items-baseline gap-3.5 min-w-0">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isOpen ? "text-primary font-semibold" : "text-muted-foreground/60"
                      }`}
                    >
                      {project.id}
                    </span>
                    <div className="min-w-0">
                      <span className="block font-sans text-2xl font-bold tracking-tight text-foreground truncate">
                        {project.title}
                      </span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground mt-1">
                        {project.category} &middot; {project.date}
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-primary" : "rotate-0"
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-7 pt-2 px-1">
                        <div className="rounded-xl bg-card border border-border p-5 sm:p-6">
                          <ProjectDetailBody project={project} />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* ── GitHub Commit Heatmap ── */}
        <GitHubHeatmap />
      </div>
    </section>
  );
}
