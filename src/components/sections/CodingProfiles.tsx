"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Globe,
  Trophy,
} from "lucide-react";
import {
  SiLeetcode,
  SiGeeksforgeeks,
  SiCodeforces,
} from "react-icons/si";
import { NumberCounter } from "@/components/ui/NumberCounter";
import {
  CodingStatsData,
  DEFAULT_CODING_STATS,
} from "@/lib/coding-stats";

interface ProfileListItem {
  id: string;
  platform: string;
  username: string;
  link: string;
  icon: React.ReactNode;
  badge: string;
  sourceLabel?: string;
  stats: { label: string; value: number; suffix?: string; prefix?: string }[];
  difficultyBreakdown?: { label: string; solved: number; total: number }[];
}

export function CodingProfiles() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  const [liveStats, setLiveStats] = useState<CodingStatsData>(
    DEFAULT_CODING_STATS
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

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (headingRef.current) {
        gsap.to(headingRef.current, {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      }

      rowsRef.current.forEach((row, i) => {
        if (!row) return;
        gsap.fromTo(
          row,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            delay: i * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const grandTotalSolved =
    liveStats.leetcode.totalSolved +
    liveStats.geeksforgeeks.solved +
    liveStats.codeforces.solved;

  const hasAnyLive =
    liveStats.sources.leetcode === "live" ||
    liveStats.sources.codeforces === "live";

  const OVERALL_KPIS = [
    {
      label: "Total Solved",
      value: grandTotalSolved,
      suffix: "+",
      icon: <CheckCircle2 className="w-4 h-4 text-foreground/80" />,
    },
    {
      label: "LeetCode Rating",
      value: liveStats.leetcode.contestRating,
      suffix: "",
      icon: <Trophy className="w-4 h-4 text-foreground/80" />,
    },
    {
      label: "Active Platforms",
      value: 3,
      suffix: "",
      icon: <Globe className="w-4 h-4 text-foreground/80" />,
    },
  ];

  const PROFILES: ProfileListItem[] = [
    {
      id: "leetcode",
      platform: "LeetCode",
      username: "@Mayank004",
      link: "https://leetcode.com/Mayank004/",
      icon: <SiLeetcode className="w-6 h-6 text-[#FFA116]" />,
      badge: liveStats.leetcode.badge,
      stats: [
        { label: "Solved", value: liveStats.leetcode.totalSolved, suffix: "" },
        { label: "Rating", value: liveStats.leetcode.contestRating, suffix: "" },
        {
          label: "Contest Percentile",
          value: liveStats.leetcode.topPercentage,
          prefix: "Top ",
          suffix: "%",
        },
      ],
      difficultyBreakdown: [
        {
          label: "Easy",
          solved: liveStats.leetcode.easySolved,
          total: liveStats.leetcode.easyTotal,
        },
        {
          label: "Medium",
          solved: liveStats.leetcode.mediumSolved,
          total: liveStats.leetcode.mediumTotal,
        },
        {
          label: "Hard",
          solved: liveStats.leetcode.hardSolved,
          total: liveStats.leetcode.hardTotal,
        },
      ],
    },
    {
      id: "geeksforgeeks",
      platform: "GeeksforGeeks",
      username: "@streamliner",
      link: "https://www.geeksforgeeks.org/profile/streamliner?tab=overview",
      icon: <SiGeeksforgeeks className="w-6 h-6 text-[#2F8D46]" />,
      badge: liveStats.geeksforgeeks.badge,
      sourceLabel: "Snapshot",
      stats: [
        { label: "Score", value: liveStats.geeksforgeeks.score, suffix: "" },
        { label: "Solved", value: liveStats.geeksforgeeks.solved, suffix: "" },
        {
          label: "Institute Rank",
          value: liveStats.geeksforgeeks.instituteRank,
          prefix: "#",
        },
      ],
    },
    {
      id: "codeforces",
      platform: "Codeforces",
      username: "@Mayank004",
      link: "https://codeforces.com/profile/Mayank004",
      icon: <SiCodeforces className="w-6 h-6 text-[#1F8ACB]" />,
      badge: liveStats.codeforces.badge,
      stats: [
        { label: "Rating", value: liveStats.codeforces.rating, suffix: "" },
        { label: "Max Rating", value: liveStats.codeforces.maxRating, suffix: "" },
        { label: "CP Solved", value: liveStats.codeforces.solved, suffix: "" },
      ],
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="coding-profiles"
      className="py-16 md:py-24 pb-12 md:pb-16 bg-background relative overflow-hidden"
    >
      <div className="container px-4 md:px-12 mx-auto max-w-7xl">
        {/* Section Header */}
        <div
          ref={headingRef}
          className="flex flex-col items-center text-center mb-12 md:mb-16"
        >
          <h2 className="font-syne text-5xl md:text-6xl font-bold tracking-tighter uppercase mb-4 text-foreground">
            Coding Profiles
          </h2>
          <div className="h-[1px] w-full max-w-[200px] bg-primary shadow-[0_0_8px_rgba(0,255,135,0.4)] mb-6" />
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl font-sans">
            {hasAnyLive
              ? "Passionate about problem solving and competitive programming. LeetCode and Codeforces metrics synced live; GeeksforGeeks shown as a snapshot."
              : "Passionate about problem solving and competitive programming. Displaying latest saved profile metrics."}
          </p>

          {/* Aggregated KPI Summary Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 w-full max-w-4xl">
            {OVERALL_KPIS.map((kpi, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center sm:justify-start gap-3.5 p-4 bg-transparent border-none"
              >
                <div className="p-2 bg-secondary rounded-sm">{kpi.icon}</div>
                <div className="text-left">
                  <div className="text-xl md:text-2xl font-bold font-mono text-foreground flex items-center">
                    <NumberCounter value={kpi.value} duration={1.5} />
                    <span>{kpi.suffix}</span>
                  </div>
                  <div className="text-xs text-muted-foreground font-sans">
                    {kpi.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Profile Rows */}
        <ul className="flex flex-col border-t border-border">
          {PROFILES.map((profile, idx) => (
            <li key={profile.id} className="border-b border-border last:border-b-0">
              <a
                ref={(el) => {
                  rowsRef.current[idx] = el;
                }}
                href={profile.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group/row relative flex flex-col md:flex-row md:items-center justify-between gap-6 py-6 md:py-8 overflow-hidden transition-colors duration-300 px-2 md:px-4"
              >
                {/* Hover sweep background effect */}
                <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover/row:translate-y-0 transition-transform duration-300 ease-out pointer-events-none" />

                {/* Left: Index, Icon, Title & Badge */}
                <div className="relative z-10 flex items-center gap-5 md:gap-8">
                  <span className="hidden sm:inline font-mono text-xs text-muted-foreground w-6 shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="p-2.5 shrink-0">{profile.icon}</div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="font-syne text-xl md:text-2xl font-bold tracking-tight text-foreground">
                        {profile.platform}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-mono bg-secondary text-secondary-foreground">
                        <Award className="w-3 h-3 text-muted-foreground" />
                        {profile.badge}
                      </span>
                      {profile.sourceLabel && (
                        <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground border border-border px-2 py-0.5 rounded-sm">
                          {profile.sourceLabel}
                        </span>
                      )}
                    </div>
                    <span className="text-xs md:text-sm font-mono text-muted-foreground mt-0.5">
                      {profile.username}
                    </span>
                  </div>
                </div>

                {/* Middle: Stats & Difficulty Distribution */}
                <div className="relative z-10 flex flex-wrap items-center gap-6 md:gap-8">
                  <div className="flex items-center gap-4 sm:gap-6 font-mono text-xs md:text-sm">
                    {profile.stats.map((st, sIdx) => (
                      <div key={sIdx} className="flex flex-col">
                        <span className="text-muted-foreground text-[10px] uppercase tracking-wider font-sans">
                          {st.label}
                        </span>
                        <span className="font-bold text-foreground">
                          <span>{st.prefix ?? ""}</span>
                          <NumberCounter value={st.value} duration={1.5} />
                          <span>{st.suffix ?? ""}</span>
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* LeetCode Difficulty Distribution Inline */}
                  {profile.id === "leetcode" && profile.difficultyBreakdown && (
                    <div className="hidden xl:flex items-center gap-3 border-l border-border pl-6">
                      {profile.difficultyBreakdown.map((diff, dIdx) => {
                        const percentage =
                          diff.total > 0
                            ? Math.round((diff.solved / diff.total) * 100)
                            : 0;
                        return (
                          <div key={dIdx} className="flex flex-col w-20">
                            <div className="flex justify-between text-[11px] font-mono text-muted-foreground mb-1">
                              <span>{diff.label}</span>
                              <span className="text-foreground font-semibold">
                                {diff.solved}
                              </span>
                            </div>
                            <div className="h-1 w-full bg-secondary overflow-hidden">
                              <motion.div
                                className="h-full bg-foreground/80"
                                initial={{ width: 0 }}
                                whileInView={{ width: `${percentage}%` }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{
                                  duration: 1,
                                  delay: dIdx * 0.15,
                                  ease: "easeOut",
                                }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Right: Visit Profile Action */}
                <div className="relative z-10 flex items-center gap-3 shrink-0">
                  <span className="hidden sm:inline font-mono text-xs text-muted-foreground group-hover/row:text-foreground transition-colors duration-300">
                    Visit Profile
                  </span>
                  <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6 text-muted-foreground/60 group-hover/row:text-foreground group-hover/row:translate-x-1 group-hover/row:-translate-y-1 transition-all duration-300" />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
