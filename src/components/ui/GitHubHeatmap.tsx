"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type {
  GitHubContributionDay,
  GitHubContributionsResponse,
} from "@/app/api/github-stats/route";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-secondary/75 dark:bg-secondary/50",
  1: "bg-primary/25",
  2: "bg-primary/50",
  3: "bg-primary/75",
  4: "bg-primary",
};

const LEVEL_LABELS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "Rest day",
  1: "Light",
  2: "Steady",
  3: "Active",
  4: "High output",
};

function parseUtcDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function formatShortDate(dateStr: string): string {
  const date = parseUtcDate(dateStr);
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;
}

function formatMonthDay(dateStr: string): string {
  const date = parseUtcDate(dateStr);
  return `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}`;
}

function toIsoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

interface GridCell {
  day: GitHubContributionDay | null;
  monthIndex: number | null;
  weekday: number;
}

interface WeekColumn {
  cells: GridCell[];
  monthLabel?: { label: string; monthIndex: number };
}

function buildWeeks(days: GitHubContributionDay[]): WeekColumn[] {
  if (days.length === 0) return [];

  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const firstDate = parseUtcDate(sorted[0].date);
  const startPad = firstDate.getUTCDay(); // 0 = Sun

  const padded: GridCell[] = [];
  for (let i = 0; i < startPad; i++) {
    padded.push({ day: null, monthIndex: null, weekday: i });
  }

  for (const day of sorted) {
    const dt = parseUtcDate(day.date);
    padded.push({
      day,
      monthIndex: dt.getUTCMonth(),
      weekday: dt.getUTCDay(),
    });
  }

  while (padded.length % 7 !== 0) {
    padded.push({ day: null, monthIndex: null, weekday: padded.length % 7 });
  }

  const weeks: WeekColumn[] = [];
  let lastLabeledMonth: number | null = null;

  for (let w = 0; w < padded.length; w += 7) {
    const cells = padded.slice(w, w + 7);
    const firstOfMonth = cells.find(
      (c) => c.day && parseUtcDate(c.day.date).getUTCDate() === 1
    );
    const fallbackCell = cells.find((c) => c.day !== null);

    let monthLabel: WeekColumn["monthLabel"];
    if (firstOfMonth && firstOfMonth.monthIndex !== null) {
      monthLabel = {
        label: MONTHS[firstOfMonth.monthIndex],
        monthIndex: firstOfMonth.monthIndex,
      };
      lastLabeledMonth = firstOfMonth.monthIndex;
    } else if (w === 0 && fallbackCell && fallbackCell.monthIndex !== null) {
      monthLabel = {
        label: MONTHS[fallbackCell.monthIndex],
        monthIndex: fallbackCell.monthIndex,
      };
      lastLabeledMonth = fallbackCell.monthIndex;
    } else if (
      fallbackCell &&
      fallbackCell.monthIndex !== null &&
      fallbackCell.monthIndex !== lastLabeledMonth &&
      weeks.length === 0
    ) {
      monthLabel = {
        label: MONTHS[fallbackCell.monthIndex],
        monthIndex: fallbackCell.monthIndex,
      };
      lastLabeledMonth = fallbackCell.monthIndex;
    }

    weeks.push({ cells, monthLabel });
  }

  // Prevent colliding month labels on very first two columns
  if (weeks.length > 1 && weeks[0].monthLabel && weeks[1].monthLabel) {
    weeks[0].monthLabel = undefined;
  }

  return weeks;
}

interface TelemetryStats {
  total: number;
  longestStreak: number;
  currentStreak: number;
  bestDay: GitHubContributionDay | null;
  activeDays: number;
  activePct: number;
  topWeekday: string;
}

function computeStats(days: GitHubContributionDay[]): TelemetryStats {
  if (days.length === 0) {
    return {
      total: 0,
      longestStreak: 0,
      currentStreak: 0,
      bestDay: null,
      activeDays: 0,
      activePct: 0,
      topWeekday: "—",
    };
  }

  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  let total = 0;
  let longest = 0;
  let running = 0;
  let activeDays = 0;
  let bestDay: GitHubContributionDay | null = null;
  const weekdayTotals = [0, 0, 0, 0, 0, 0, 0];

  for (const d of sorted) {
    total += d.count;
    if (d.count > 0) {
      activeDays++;
      running++;
      if (running > longest) longest = running;
      const wd = parseUtcDate(d.date).getUTCDay();
      weekdayTotals[wd] += d.count;
    } else {
      running = 0;
    }
    if (!bestDay || d.count > bestDay.count) {
      bestDay = d;
    }
  }

  // Current streak measured from latest non-future date backwards
  const todayIso = toIsoDate(new Date());
  let endIdx = sorted.length - 1;
  while (endIdx > 0 && sorted[endIdx].date > todayIso) {
    endIdx--;
  }
  // Allow today to still be 0 without breaking yesterday's active streak
  if (endIdx > 0 && sorted[endIdx].date === todayIso && sorted[endIdx].count === 0) {
    endIdx--;
  }

  let currentStreak = 0;
  for (let i = endIdx; i >= 0; i--) {
    if (sorted[i].count > 0) currentStreak++;
    else break;
  }

  let topWdIdx = 0;
  for (let i = 1; i < 7; i++) {
    if (weekdayTotals[i] > weekdayTotals[topWdIdx]) topWdIdx = i;
  }

  return {
    total,
    longestStreak: longest,
    currentStreak,
    bestDay: bestDay && bestDay.count > 0 ? bestDay : null,
    activeDays,
    activePct: Math.round((activeDays / sorted.length) * 100),
    topWeekday: total > 0 ? WEEKDAYS[topWdIdx] : "—",
  };
}

export function GitHubHeatmap() {
  const [data, setData] = useState<GitHubContributionsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedRange, setSelectedRange] = useState<string>("last");

  // Interactive inspection states
  const [hoveredDay, setHoveredDay] = useState<GitHubContributionDay | null>(null);
  const [pinnedDay, setPinnedDay] = useState<GitHubContributionDay | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);
  const [activeMonth, setActiveMonth] = useState<number | null>(null);
  const [activeWeekday, setActiveWeekday] = useState<number | null>(null);
  const [activeLevel, setActiveLevel] = useState<number | null>(null);

  const gridContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch("/api/github-stats");
        if (!res.ok) throw new Error("Failed");
        const json: GitHubContributionsResponse = await res.json();
        if (active) setData(json);
      } catch {
        if (active) {
          setData({
            username: "MayankV004",
            totals: {},
            contributions: [],
            source: "unavailable",
            updatedAt: new Date().toISOString(),
          });
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const rangeOptions = useMemo(() => {
    if (!data) return [{ id: "last", label: "Last 12m" }];
    const years = Object.keys(data.totals)
      .filter((y) => (data.totals[y] ?? 0) > 0)
      .sort((a, b) => Number(b) - Number(a))
      .slice(0, 3);
    return [
      { id: "last", label: "Last 12m" },
      ...years.map((y) => ({ id: y, label: y })),
    ];
  }, [data]);

  const visibleDays = useMemo(() => {
    if (!data || data.contributions.length === 0) return [];
    const todayIso = toIsoDate(new Date());

    if (selectedRange === "last") {
      const upToToday = data.contributions
        .filter((d) => d.date <= todayIso)
        .sort((a, b) => a.date.localeCompare(b.date));
      return upToToday.slice(-365);
    }

    return data.contributions
      .filter((d) => d.date.startsWith(`${selectedRange}-`))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [data, selectedRange]);

  const weeks = useMemo(() => buildWeeks(visibleDays), [visibleDays]);
  const stats = useMemo(() => computeStats(visibleDays), [visibleDays]);

  const allTimeTotal = useMemo(() => {
    if (!data) return 0;
    const totalValues = Object.values(data.totals);
    if (totalValues.length > 0) {
      return totalValues.reduce((sum, n) => sum + (n ?? 0), 0);
    }
    return data.contributions.reduce((sum, d) => sum + d.count, 0);
  }, [data]);

  const inspectedDay = pinnedDay ?? hoveredDay;
  const hasFilter =
    activeMonth !== null || activeWeekday !== null || activeLevel !== null;

  const handleCellEnter = (
    day: GitHubContributionDay,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    setHoveredDay(day);
    const container = gridContainerRef.current;
    if (!container) return;
    const cRect = container.getBoundingClientRect();
    const tRect = e.currentTarget.getBoundingClientRect();
    setTooltipPos({
      x: tRect.left - cRect.left + tRect.width / 2,
      y: tRect.top - cRect.top,
    });
  };

  const handleRangeChange = (next: string) => {
    setSelectedRange(next);
    setPinnedDay(null);
    setHoveredDay(null);
    setActiveMonth(null);
    setActiveWeekday(null);
    setActiveLevel(null);
    setTooltipPos(null);
  };

  const clearFilters = () => {
    setActiveMonth(null);
    setActiveWeekday(null);
    setActiveLevel(null);
  };

  const username = data?.username ?? "MayankV004";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="mt-16 md:mt-20"
    >
      <div className="relative rounded-2xl bg-card text-card-foreground border border-border shadow-[0_24px_60px_-28px_rgba(0,0,0,0.3)] dark:shadow-[0_28px_70px_-28px_rgba(0,0,0,0.85)] overflow-hidden">
        {/* Razor-thin top accent hairline */}
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-primary/75 to-transparent"
        />

        <div className="p-6 sm:p-8 lg:p-10 space-y-8">
          {/* ── Header + Year Tabs ── */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-5">
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-xl bg-secondary/70 border border-border/80 flex items-center justify-center shrink-0 mt-0.5">
                <FaGithub className="w-5 h-5 text-foreground" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary/80">
                  {"// Shipping Consistency"}
                </p>
                <div className="flex items-center gap-3 flex-wrap mt-1">
                  <h3 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                    GitHub Activity
                  </h3>
                  <a
                    href={`https://github.com/${username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/gh inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
                  >
                    @{username}
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>

            <div
              role="group"
              aria-label="Select GitHub activity range"
              className="flex flex-wrap items-center gap-4 border-b border-border/70 pb-1"
            >
              {rangeOptions.map((opt) => {
                const isActive = selectedRange === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleRangeChange(opt.id)}
                    className={`relative pb-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm ${
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {opt.label}
                    {isActive && (
                      <motion.span
                        layoutId="gh-year-line"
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

          {/* ── Telemetry Strip ── */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 border-y border-border/75 py-5">
            <div>
              <span className="font-serif italic text-3xl sm:text-4xl leading-none text-foreground">
                {loading ? "—" : stats.total.toLocaleString("en-US")}
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground mt-1.5">
                {selectedRange === "last" ? "Last 12m" : selectedRange}
              </span>
            </div>
            <div>
              <span className="font-serif italic text-3xl sm:text-4xl leading-none text-primary">
                {loading ? "—" : allTimeTotal.toLocaleString("en-US")}
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground mt-1.5">
                All-Time
              </span>
            </div>
            <div>
              <span className="font-serif italic text-3xl sm:text-4xl leading-none text-foreground">
                {loading ? "—" : `${stats.currentStreak}d`}
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground mt-1.5">
                Current Streak
              </span>
            </div>
            <div>
              <span className="font-serif italic text-3xl sm:text-4xl leading-none text-foreground">
                {loading ? "—" : `${stats.longestStreak}d`}
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground mt-1.5">
                Longest Streak
              </span>
            </div>
            <div>
              <span className="font-serif italic text-3xl sm:text-4xl leading-none text-foreground">
                {loading || !stats.bestDay ? "—" : stats.bestDay.count}
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground mt-1.5">
                {stats.bestDay
                  ? `Best · ${formatMonthDay(stats.bestDay.date)}`
                  : "Best Day"}
              </span>
            </div>
            <div>
              <span className="font-serif italic text-3xl sm:text-4xl leading-none text-foreground">
                {loading ? "—" : `${stats.activePct}%`}
              </span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground mt-1.5">
                Active · Peak {stats.topWeekday}
              </span>
            </div>
          </div>

          {/* ── Heatmap Grid ── */}
          {loading ? (
            <div className="h-[156px] w-full rounded-xl bg-secondary/40 animate-pulse" />
          ) : data?.source === "unavailable" || weeks.length === 0 ? (
            <div className="py-10 text-center border border-dashed border-border rounded-xl space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Contribution feed temporarily unavailable
              </p>
              <a
                href={`https://github.com/${username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-primary hover:underline"
              >
                View directly on GitHub
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          ) : (
            <div
              ref={gridContainerRef}
              className="relative"
              onMouseLeave={() => {
                setHoveredDay(null);
                setTooltipPos(null);
              }}
            >
              {/* Floating tooltip */}
              {hoveredDay && tooltipPos && (
                <div
                  role="status"
                  className="pointer-events-none hidden sm:block absolute z-30 -translate-x-1/2 -translate-y-full pb-2.5"
                  style={{
                    left: Math.min(
                      Math.max(tooltipPos.x, 84),
                      (gridContainerRef.current?.clientWidth ?? 800) - 84
                    ),
                    top: tooltipPos.y,
                  }}
                >
                  <div className="rounded-lg bg-foreground text-background px-3 py-1.5 shadow-lg whitespace-nowrap font-mono text-[10px]">
                    <span className="font-semibold">
                      {hoveredDay.count}{" "}
                      {hoveredDay.count === 1 ? "contribution" : "contributions"}
                    </span>
                    <span className="opacity-70 ml-1.5">
                      &middot; {formatShortDate(hoveredDay.date)}
                    </span>
                  </div>
                </div>
              )}

              <div className="overflow-x-auto pb-2">
                <div className="min-w-[740px] flex gap-2.5">
                  {/* Interactive Weekday labels */}
                  <div className="flex flex-col pt-6 gap-[4px] shrink-0 w-8">
                    {[0, 1, 2, 3, 4, 5, 6].map((wd) => {
                      const show = wd === 1 || wd === 3 || wd === 5;
                      const isActive = activeWeekday === wd;
                      return (
                        <button
                          key={wd}
                          type="button"
                          disabled={!show}
                          onClick={() =>
                            setActiveWeekday((prev) => (prev === wd ? null : wd))
                          }
                          aria-label={show ? `Highlight ${WEEKDAYS[wd]}` : undefined}
                          className={`h-[13px] text-[9px] font-mono uppercase tracking-wider text-right leading-[13px] transition-colors ${
                            !show
                              ? "pointer-events-none"
                              : isActive
                              ? "text-primary font-semibold"
                              : "text-muted-foreground/75 hover:text-foreground cursor-pointer"
                          }`}
                        >
                          {show ? WEEKDAYS[wd] : ""}
                        </button>
                      );
                    })}
                  </div>

                  {/* Weeks */}
                  <div className="flex-1 flex flex-col">
                    {/* Interactive Month labels */}
                    <div
                      className="grid gap-[4px] mb-2 h-4"
                      style={{
                        gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                      }}
                    >
                      {weeks.map((week, wIdx) => (
                        <div key={wIdx} className="relative overflow-visible">
                          {week.monthLabel && (
                            <button
                              type="button"
                              onClick={() =>
                                setActiveMonth((prev) =>
                                  prev === week.monthLabel!.monthIndex
                                    ? null
                                    : week.monthLabel!.monthIndex
                                )
                              }
                              className={`text-[10px] font-mono uppercase tracking-wider whitespace-nowrap leading-none transition-colors cursor-pointer ${
                                activeMonth === week.monthLabel.monthIndex
                                  ? "text-primary font-semibold"
                                  : "text-muted-foreground/80 hover:text-foreground"
                              }`}
                            >
                              {week.monthLabel.label}
                            </button>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Cell Matrix */}
                    <div
                      className="grid gap-[4px]"
                      style={{
                        gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
                      }}
                    >
                      {weeks.map((week, wIdx) => (
                        <div key={wIdx} className="flex flex-col gap-[4px]">
                          {week.cells.map((cell, rIdx) => {
                            if (!cell.day) {
                              return (
                                <span
                                  key={`empty-${wIdx}-${rIdx}`}
                                  aria-hidden="true"
                                  className="block w-full aspect-square max-h-[14px]"
                                />
                              );
                            }

                            const d = cell.day;
                            const isPinned = pinnedDay?.date === d.date;
                            const matchesFilter =
                              (activeMonth === null ||
                                cell.monthIndex === activeMonth) &&
                              (activeWeekday === null ||
                                cell.weekday === activeWeekday) &&
                              (activeLevel === null || d.level === activeLevel);

                            return (
                              <button
                                key={d.date}
                                type="button"
                                aria-label={`${d.count} contributions on ${formatShortDate(d.date)}`}
                                aria-pressed={isPinned}
                                onMouseEnter={(e) => handleCellEnter(d, e)}
                                onFocus={(e) => {
                                  setHoveredDay(d);
                                  const container = gridContainerRef.current;
                                  if (!container) return;
                                  const cRect = container.getBoundingClientRect();
                                  const tRect =
                                    e.currentTarget.getBoundingClientRect();
                                  setTooltipPos({
                                    x: tRect.left - cRect.left + tRect.width / 2,
                                    y: tRect.top - cRect.top,
                                  });
                                }}
                                onClick={() =>
                                  setPinnedDay((prev) =>
                                    prev?.date === d.date ? null : d
                                  )
                                }
                                className={`block w-full aspect-square max-h-[14px] rounded-[3px] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary hover:scale-125 hover:z-10 ${
                                  LEVEL_CLASSES[d.level]
                                } ${
                                  isPinned
                                    ? "ring-2 ring-foreground scale-125 z-10"
                                    : ""
                                } ${
                                  hasFilter && !matchesFilter
                                    ? "opacity-15"
                                    : "opacity-100"
                                }`}
                              />
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── Inspector Bar + Interactive Legend ── */}
          <div className="pt-4 border-t border-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-h-[24px] font-mono text-[11px] text-muted-foreground">
              {inspectedDay ? (
                <>
                  <span
                    className={`w-2.5 h-2.5 rounded-[2px] shrink-0 ${LEVEL_CLASSES[inspectedDay.level]}`}
                  />
                  <span className="text-foreground font-medium">
                    {formatShortDate(inspectedDay.date)}
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span>
                    {inspectedDay.count}{" "}
                    {inspectedDay.count === 1 ? "contribution" : "contributions"}
                  </span>
                  <span className="hidden md:inline text-muted-foreground/70">
                    ({LEVEL_LABELS[inspectedDay.level]})
                  </span>
                  {pinnedDay && (
                    <button
                      type="button"
                      onClick={() => setPinnedDay(null)}
                      aria-label="Clear pinned day"
                      className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-muted-foreground hover:text-foreground ml-1"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </>
              ) : (
                <span className="text-muted-foreground/80">
                  Hover or click any day, month, weekday, or intensity level to
                  inspect.
                </span>
              )}

              {hasFilter && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="font-mono text-[10px] uppercase tracking-[0.16em] text-primary hover:underline ml-2"
                >
                  Reset filter
                </button>
              )}
            </div>

            {/* Interactive Intensity Legend */}
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground shrink-0">
              <span>Less</span>
              <div className="flex items-center gap-1">
                {([0, 1, 2, 3, 4] as const).map((lvl) => {
                  const active = activeLevel === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      aria-label={`Filter intensity level ${lvl}`}
                      aria-pressed={active}
                      onClick={() =>
                        setActiveLevel((prev) => (prev === lvl ? null : lvl))
                      }
                      className={`w-3 h-3 rounded-[2px] transition-all ${LEVEL_CLASSES[lvl]} ${
                        active
                          ? "ring-2 ring-foreground scale-110"
                          : "hover:scale-110"
                      }`}
                    />
                  );
                })}
              </div>
              <span>More</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
