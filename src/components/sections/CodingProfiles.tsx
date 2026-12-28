"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  SiLeetcode,
  SiGeeksforgeeks,
  SiCodeforces,
} from "react-icons/si";
import { NumberCounter } from "@/components/ui/NumberCounter";
import { useParallax } from "@/hooks/useParallax";
import {
  CodingStatsData,
  DEFAULT_CODING_STATS,
} from "@/lib/coding-stats";

const cardReveal = {
  hidden: { opacity: 0, y: 20 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
};

export function CodingProfiles() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const [liveStats, setLiveStats] = useState<CodingStatsData>(
    DEFAULT_CODING_STATS
  );

  useParallax(
    headingRef as React.RefObject<HTMLElement>,
    { yPercent: -10, scrub: 1, start: "top bottom", end: "bottom top" },
    sectionRef as React.RefObject<HTMLElement>
  );

  useEffect(() => {
    let active = true;
    async function fetchLiveStats() {
      try {
        const res = await fetch("/api/coding-stats");
        if (!res.ok) return;
        const data: CodingStatsData = await res.json();
        if (!active) return;
        setLiveStats((prev) => ({
          ...prev,
          ...data,
          geeksforgeeks: {
            ...prev.geeksforgeeks,
            ...(data.geeksforgeeks ?? {}),
          },
          sources: {
            ...prev.sources,
            ...(data.sources ?? {}),
          },
        }));
      } catch (err) {
        console.warn("Using baseline stats fallback:", err);
      }
    }
    fetchLiveStats();
    return () => {
      active = false;
    };
  }, []);

  const grandTotalSolved =
    liveStats.leetcode.totalSolved +
    liveStats.geeksforgeeks.solved +
    liveStats.codeforces.solved;

  const difficultyItems = [
    {
      label: "Easy",
      solved: liveStats.leetcode.easySolved,
      total: liveStats.leetcode.easyTotal,
      barClass: "bg-emerald-500",
      dotClass: "bg-emerald-500",
    },
    {
      label: "Medium",
      solved: liveStats.leetcode.mediumSolved,
      total: liveStats.leetcode.mediumTotal,
      barClass: "bg-amber-500",
      dotClass: "bg-amber-500",
    },
    {
      label: "Hard",
      solved: liveStats.leetcode.hardSolved,
      total: liveStats.leetcode.hardTotal,
      barClass: "bg-rose-500",
      dotClass: "bg-rose-500",
    },
  ];

  const lcTotal = Math.max(1, liveStats.leetcode.totalSolved);

  const lcLive = liveStats.sources.leetcode === "live";
  const cfLive = liveStats.sources.codeforces === "live";

  return (
    <section
      ref={sectionRef}
      id="coding-profiles"
      className="py-24 md:py-32 bg-secondary/15 relative overflow-x-clip"
    >
      <div className="w-full max-w-8xl mx-auto px-4 md:px-10">
        {/* ── Header + Aggregate Summary Strip ── */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 md:mb-16 gap-8">
          <div className="space-y-3 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary/80">
              {"// Problem Solving"}
            </p>
            <h2
              ref={headingRef}
              className="font-syne text-4xl md:text-6xl font-bold tracking-tight uppercase text-foreground"
            >
              Coding Profiles
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              {lcLive || cfLive
                ? "LeetCode and Codeforces sync automatically; GeeksforGeeks is shown as a snapshot."
                : "Consistent DSA and competitive programming across three platforms."}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 sm:gap-10 border-t lg:border-t-0 lg:border-l border-border pt-6 lg:pt-0 lg:pl-10 w-full lg:w-auto">
            <div>
              <div className="font-serif italic text-3xl sm:text-4xl leading-none text-foreground flex items-baseline">
                <NumberCounter value={grandTotalSolved} duration={1.4} />
                <span className="text-primary">+</span>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground mt-2">
                Total Solved
              </p>
            </div>
            <div>
              <div className="font-serif italic text-3xl sm:text-4xl leading-none text-foreground">
                <NumberCounter
                  value={liveStats.leetcode.contestRating}
                  duration={1.4}
                />
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground mt-2">
                LC Rating
              </p>
            </div>
            <div>
              <div className="font-serif italic text-3xl sm:text-4xl leading-none text-foreground">
                03
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground mt-2">
                Platforms
              </p>
            </div>
          </div>
        </div>

        {/* ── Asymmetric Platform Showcase ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Spotlight: LeetCode */}
          <motion.a
            custom={0}
            variants={cardReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: "some" }}
            href="https://leetcode.com/Mayank004/"
            target="_blank"
            rel="noopener noreferrer"
            className="group lg:col-span-7 relative flex flex-col justify-between rounded-2xl bg-card text-card-foreground border border-border hover:border-primary/40 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.3)] dark:shadow-[0_28px_70px_-28px_rgba(0,0,0,0.85)] overflow-hidden p-7 sm:p-9 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {/* Razor-thin top accent hairline */}
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-primary/75 to-transparent"
            />

            <div>
              {/* Card Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="h-12 w-12 rounded-xl bg-secondary/70 border border-border/80 flex items-center justify-center shrink-0">
                    <SiLeetcode className="w-6 h-6 text-[#FFA116]" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="font-sans text-2xl font-bold tracking-tight text-foreground">
                        LeetCode
                      </h3>
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] px-2 py-0.5 rounded-full border border-border bg-secondary/50 text-muted-foreground">
                        {lcLive ? "Live" : "Saved"}
                      </span>
                    </div>
                    <p className="font-mono text-xs text-muted-foreground mt-0.5">
                      @Mayank004
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  aria-hidden="true"
                  className="w-5 h-5 text-muted-foreground/60 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0"
                />
              </div>

              {/* Hero Metric Row */}
              <div className="grid grid-cols-3 gap-4 sm:gap-8 border-y border-border/75 py-7 my-7">
                <div>
                  <span className="font-serif italic text-4xl sm:text-5xl md:text-6xl leading-none text-foreground">
                    <NumberCounter
                      value={liveStats.leetcode.totalSolved}
                      duration={1.5}
                    />
                  </span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground mt-2">
                    Solved
                  </span>
                </div>
                <div>
                  <span className="font-serif italic text-4xl sm:text-5xl md:text-6xl leading-none text-foreground">
                    <NumberCounter
                      value={liveStats.leetcode.contestRating}
                      duration={1.5}
                    />
                  </span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground mt-2">
                    Contest Rating
                  </span>
                </div>
                <div>
                  <span className="font-serif italic text-4xl sm:text-5xl md:text-6xl leading-none text-primary">
                    <NumberCounter
                      value={liveStats.leetcode.topPercentage}
                      duration={1.5}
                    />
                    %
                  </span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground mt-2">
                    Top Percentile
                  </span>
                </div>
              </div>

              {/* Difficulty Distribution */}
              <div className="space-y-5">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  <span>Difficulty Breakdown</span>
                  <span className="text-foreground/75">
                    {liveStats.leetcode.totalSolved} accepted
                  </span>
                </div>

                {/* Combined proportional bar */}
                <div className="h-2 w-full rounded-full bg-secondary overflow-hidden flex gap-0.5">
                  {difficultyItems.map((diff, idx) => {
                    const share = (diff.solved / lcTotal) * 100;
                    return (
                      <motion.div
                        key={diff.label}
                        className={`h-full ${diff.barClass}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${share}%` }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          duration: 0.9,
                          delay: idx * 0.1,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    );
                  })}
                </div>

                {/* Per-difficulty numbers & totals */}
                <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-1">
                  {difficultyItems.map((diff) => {
                    const pct =
                      diff.total > 0
                        ? Math.round((diff.solved / diff.total) * 100)
                        : 0;
                    return (
                      <div key={diff.label} className="space-y-1.5 min-w-0">
                        <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                          <span
                            aria-hidden="true"
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${diff.dotClass}`}
                          />
                          {diff.label}
                        </div>
                        <div className="font-mono text-sm sm:text-base font-semibold text-foreground tabular-nums">
                          {diff.solved}
                          <span className="text-xs font-normal text-muted-foreground">
                            /{diff.total}
                          </span>
                        </div>
                        <p className="font-mono text-[10px] text-muted-foreground/75">
                          {pct}% complete
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Footer line */}
            <div className="mt-8 pt-4 border-t border-border/70 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              <span>
                Global Rank #{liveStats.leetcode.globalRank.toLocaleString("en-US")}
              </span>
              <span className="text-foreground/75 group-hover:text-primary transition-colors">
                Open Profile &rarr;
              </span>
            </div>
          </motion.a>

          {/* Right Column: Codeforces + GeeksforGeeks */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Codeforces Card */}
            <motion.a
              custom={0.08}
              variants={cardReveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: "some" }}
              href="https://codeforces.com/profile/Mayank004"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-1 flex flex-col justify-between rounded-2xl bg-card text-card-foreground border border-border hover:border-primary/40 p-7 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="h-11 w-11 rounded-xl bg-secondary/70 border border-border/80 flex items-center justify-center shrink-0">
                      <SiCodeforces className="w-5 h-5 text-[#1F8ACB]" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-sans text-xl font-bold tracking-tight text-foreground">
                          Codeforces
                        </h3>
                        <span className="font-mono text-[9px] uppercase tracking-[0.2em] px-2 py-0.5 rounded-full border border-border bg-secondary/50 text-muted-foreground">
                          {cfLive ? "Live" : "Saved"}
                        </span>
                      </div>
                      <p className="font-mono text-xs text-muted-foreground mt-0.5">
                        @Mayank004
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="w-5 h-5 text-muted-foreground/60 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0"
                  />
                </div>

                <p className="font-serif italic text-xl text-primary mt-5 capitalize">
                  {liveStats.codeforces.rank}
                  <span className="text-muted-foreground font-mono text-[10px] not-italic uppercase tracking-[0.16em] ml-2.5">
                    {liveStats.codeforces.contests} contests
                  </span>
                </p>

                <div className="grid grid-cols-3 gap-4 border-t border-border/75 pt-5 mt-5">
                  <div>
                    <span className="font-mono text-xl sm:text-2xl font-semibold text-foreground tabular-nums">
                      <NumberCounter
                        value={liveStats.codeforces.rating}
                        duration={1.4}
                      />
                    </span>
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground mt-1">
                      Rating
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-xl sm:text-2xl font-semibold text-foreground tabular-nums">
                      <NumberCounter
                        value={liveStats.codeforces.maxRating}
                        duration={1.4}
                      />
                    </span>
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground mt-1">
                      Max Rating
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-xl sm:text-2xl font-semibold text-foreground tabular-nums">
                      <NumberCounter
                        value={liveStats.codeforces.solved}
                        duration={1.4}
                      />
                    </span>
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground mt-1">
                      CP Solved
                    </span>
                  </div>
                </div>
              </div>
            </motion.a>

            {/* GeeksforGeeks Card */}
            <motion.a
              custom={0.16}
              variants={cardReveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: "some" }}
              href="https://www.geeksforgeeks.org/profile/streamliner?tab=overview"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-1 flex flex-col justify-between rounded-2xl bg-card text-card-foreground border border-border hover:border-primary/40 p-7 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="h-11 w-11 rounded-xl bg-secondary/70 border border-border/80 flex items-center justify-center shrink-0">
                      <SiGeeksforgeeks className="w-5 h-5 text-[#2F8D46]" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-sans text-xl font-bold tracking-tight text-foreground">
                          GeeksforGeeks
                        </h3>
                        <span className="font-mono text-[9px] uppercase tracking-[0.2em] px-2 py-0.5 rounded-full border border-border bg-secondary/50 text-muted-foreground">
                          Snapshot
                        </span>
                      </div>
                      <p className="font-mono text-xs text-muted-foreground mt-0.5">
                        @streamliner
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="w-5 h-5 text-muted-foreground/60 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0"
                  />
                </div>

                <p className="font-serif italic text-xl text-primary mt-5">
                  Institute Rank #{liveStats.geeksforgeeks.instituteRank}
                </p>

                <div className="grid grid-cols-3 gap-4 border-t border-border/75 pt-5 mt-5">
                  <div>
                    <span className="font-mono text-xl sm:text-2xl font-semibold text-foreground tabular-nums">
                      <NumberCounter
                        value={liveStats.geeksforgeeks.score}
                        duration={1.4}
                      />
                    </span>
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground mt-1">
                      Score
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-xl sm:text-2xl font-semibold text-foreground tabular-nums">
                      <NumberCounter
                        value={liveStats.geeksforgeeks.solved}
                        duration={1.4}
                      />
                    </span>
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground mt-1">
                      Solved
                    </span>
                  </div>
                  <div>
                    <span className="font-mono text-xl sm:text-2xl font-semibold text-foreground tabular-nums">
                      #
                      <NumberCounter
                        value={liveStats.geeksforgeeks.instituteRank}
                        duration={1.4}
                      />
                    </span>
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground mt-1">
                      Inst. Rank
                    </span>
                  </div>
                </div>
              </div>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
