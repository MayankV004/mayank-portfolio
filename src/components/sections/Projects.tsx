"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "@/lib/gsap";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { useParallax } from "@/hooks/useParallax";

const PROJECTS = [
  {
    id: "01",
    title: "IncidentIQ",
    subtitle: "Multi-Agent AI Incident Investigation & Remediation Platform",
    description:
      "Autonomous multi-agent incident response platform orchestrating parallel telemetry, log, runbook RAG, and episodic memory agents with citation-grounded root-cause analysis and human-in-the-loop remediation.",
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
    subtitle: "Personal Placement-Prep Tracker & Core CS Knowledge Base",
    description:
      "Multi-user placement preparation tracker and CS knowledge platform organizing DSA problems by core pattern variations, CS subject notes, and interactive flashcards with visual analytics.",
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
    title: "Distributed Rate Limiter",
    subtitle: "Production API Gateway & Distributed Rate Limiter in Go",
    description:
      "Engineered a production-grade stateless Go API Gateway enforcing configurable rate limits across multiple replicas using atomic Redis Lua scripts, zero-downtime hot reloads, and automated circuit breaking.",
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
    subtitle: "AI-Powered Clinical Workflow Automation Platform",
    description:
      "Built an AI clinical workflow platform to automate documentation for doctors — converting live consultations directly into structured, guideline-grounded prescriptions and eliminating manual note-taking.",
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
    date: "May 2026 – Jun 2026",
    link: "#",
    github: "https://github.com/MayankV004/clearnote",
  },
  {
    id: "05",
    title: "Pluto",
    subtitle: "AI-Powered Frontend Builder",
    description:
      "AI-powered platform that generates production-ready React components from natural language.",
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
    subtitle: "Blockchain Document Verification",
    description:
      "Built a document-verification system to make invoice and receipt forgery instantly detectable, giving recipients cryptographic proof of authenticity without relying on a third-party notary.",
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
] as const;

type Project = (typeof PROJECTS)[number];

function ProjectPopup({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isClosingRef = useRef(false);
  const titleId = `project-dialog-title-${project.id}`;

  const close = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;
    const tl = gsap.timeline({ onComplete: onClose });
    tl.to(cardRef.current, {
      opacity: 0,
      y: 24,
      scale: 0.97,
      duration: 0.25,
      ease: "power3.in",
    }).to(backdropRef.current, { opacity: 0, duration: 0.16 }, "-=0.1");
  }, [onClose]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const tl = gsap.timeline();
    tl.fromTo(
      backdropRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.25, ease: "power2.out" }
    ).fromTo(
      cardRef.current,
      { opacity: 0, y: 40, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: "expo.out" },
      "-=0.12"
    );
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }

      if (e.key === "Tab" && cardRef.current) {
        const focusable = Array.from(
          cardRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [close]);

  return createPortal(
    <div
      ref={backdropRef}
      className="fixed inset-0 z-[9990] flex items-center justify-center p-4 md:p-10 bg-background/80 backdrop-blur-md"
      onClick={close}
    >
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-card text-card-foreground border border-border shadow-[0_32px_80px_rgba(0,0,0,0.55)]"
        style={{ scrollbarWidth: "none" }}
      >
        {/* ── Gradient accent bar at top ── */}
        <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl bg-gradient-to-r from-transparent via-primary to-transparent" />

        {/* ── Ambient glow ── */}
        <div
          className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-40 rounded-full opacity-15 blur-3xl pointer-events-none bg-primary"
        />

        {/* Close button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={close}
          aria-label="Close project details"
          className="absolute top-5 right-5 z-10 w-8 h-8 rounded-full bg-secondary hover:bg-secondary/80 border border-border flex items-center justify-center transition-all duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="w-3.5 h-3.5 text-muted-foreground" />
        </button>

        <div className="p-7 md:p-9 flex flex-col gap-7">
          {/* ── Header ── */}
          <div className="flex items-start gap-5 pr-8">
            <span className="font-syne font-black text-5xl md:text-6xl leading-none select-none text-foreground/10">
              {project.id}
            </span>
            <div className="pt-1">
              <span className="font-mono text-[10px] tracking-[0.28em] uppercase text-muted-foreground mb-1.5 block">
                Project {project.id}
              </span>
              <h2
                id={titleId}
                className="font-syne text-2xl md:text-[1.75rem] font-black text-foreground leading-[1.18] pb-0.5"
              >
                {project.title}
              </h2>
              <p className="font-mono text-[11px] tracking-widest uppercase mt-1 text-muted-foreground">
                {project.subtitle}
              </p>
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          {/* ── Tech Stack ── */}
          <div>
            <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-muted-foreground mb-3">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] px-3 py-1.5 rounded-lg border border-border bg-secondary/50 text-foreground/85 transition-colors duration-200 hover:border-primary/40"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* ── Key Details ── */}
          <div>
            <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-muted-foreground mb-4">
              Key Details
            </p>
            <ul className="flex flex-col gap-3">
              {project.details.map((d, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <span className="shrink-0 w-5 h-5 rounded-full border border-primary/30 bg-primary/10 flex items-center justify-center font-mono text-[10px] text-primary mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-sm text-muted-foreground leading-relaxed">{d}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          {/* ── Footer: date + links ── */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
              {project.date}
            </span>
            <div className="flex items-center gap-3">
              {project.link !== "#" && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-secondary hover:bg-secondary/80 border border-border hover:border-primary/50 font-mono text-xs text-foreground hover:text-primary transition-all duration-200"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Live Site
                </a>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(0,255,135,0.35)] font-mono text-xs font-semibold transition-all duration-200"
              >
                <svg
                  className="w-3.5 h-3.5"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                View on GitHub
                <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useParallax(
    headingRef as React.RefObject<HTMLElement>,
    { yPercent: -15, scrub: 1, start: "top bottom", end: "bottom top" },
    containerRef as React.RefObject<HTMLElement>
  );

  return (
    <>
      <section
        id="work"
        className="py-24 md:py-32 bg-background min-h-screen"
        ref={containerRef}
      >
        <div className="w-full max-w-8xl mx-auto px-4 md:px-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div className="space-y-4 max-w-2xl">
              <h2
                ref={headingRef}
                className="font-syne text-4xl md:text-6xl font-bold tracking-tighter uppercase"
              >
                Projects
              </h2>
              <p className="text-muted-foreground text-lg">
                A curated selection of my latest projects.
              </p>
            </div>
            <p className="text-sm font-mono text-muted-foreground border border-border px-4 py-2 rounded-full hidden md:block">
              {PROJECTS.length} PROJECTS DISPLAYED
            </p>
          </div>

          <div className="flex flex-col border-t border-border">
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                role="button"
                tabIndex={0}
                aria-label={`View ${project.title} details`}
                onClick={() => setActiveProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveProject(project);
                  }
                }}
                className="group cursor-pointer border-b border-border py-8 md:py-12 px-2 md:px-4 relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {/* Background hover sweep */}
                <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />

                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-transform duration-500 group-hover:translate-x-2">
                  <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-8 flex-1 min-w-0">
                    <span className="font-mono text-muted-foreground/40 text-xl md:text-5xl font-light transition-colors group-hover:text-primary">
                      {project.id}
                    </span>
                    <div className="space-y-3 min-w-0">
                      <h3 className="font-syne text-3xl md:text-5xl font-bold leading-[1.18] pb-1 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-base md:text-lg italic">
                        <strong className="font-semibold text-foreground not-italic">
                          {project.subtitle}
                        </strong>{" "}
                        — {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 justify-between md:justify-end w-full md:w-auto mt-4 md:mt-0">
                    <div className="flex flex-wrap gap-2 md:max-w-[280px] md:justify-end">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-xs px-3 py-1 rounded-full border border-border text-muted-foreground group-hover:border-primary/40 group-hover:text-foreground transition-colors bg-background/50 backdrop-blur-sm"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 3 && (
                        <span className="font-mono text-xs px-3 py-1 rounded-full border border-border text-muted-foreground bg-background/50 backdrop-blur-sm">
                          +{project.tags.length - 3}
                        </span>
                      )}
                    </div>

                    <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:shadow-[0_0_20px_rgba(0,255,135,0.4)] transition-all duration-300 shrink-0 group-hover:scale-110 bg-background">
                      <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6 text-foreground group-hover:text-primary-foreground group-hover:rotate-45 transition-all duration-300" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {activeProject && (
        <ProjectPopup
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </>
  );
}
