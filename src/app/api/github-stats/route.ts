import { NextResponse } from "next/server";

export const revalidate = 3600; // Cache for 1 hour

const GITHUB_USERNAME = "MayankV004";

export interface GitHubContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubContributionsResponse {
  username: string;
  totals: Record<string, number>;
  contributions: GitHubContributionDay[];
  source: "live" | "unavailable";
  updatedAt: string;
}

interface UpstreamResponse {
  total?: Record<string, number>;
  contributions?: Array<{
    date: string;
    count: number;
    level: number;
  }>;
}

export async function GET() {
  const updatedAt = new Date().toISOString();

  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}`,
      {
        signal: AbortSignal.timeout(5000),
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      throw new Error(`Upstream status ${res.status}`);
    }

    const raw: UpstreamResponse = await res.json();
    const contributions: GitHubContributionDay[] = (raw.contributions ?? [])
      .map((d) => ({
        date: d.date,
        count: d.count,
        level: Math.max(0, Math.min(4, Math.round(d.level))) as
          | 0
          | 1
          | 2
          | 3
          | 4,
      }))
      .sort((a, b) => a.date.localeCompare(b.date));

    const payload: GitHubContributionsResponse = {
      username: GITHUB_USERNAME,
      totals: raw.total ?? {},
      contributions,
      source: "live",
      updatedAt,
    };

    return NextResponse.json(payload);
  } catch (err) {
    console.error("GitHub contributions fetch error:", err);
    const payload: GitHubContributionsResponse = {
      username: GITHUB_USERNAME,
      totals: {},
      contributions: [],
      source: "unavailable",
      updatedAt,
    };
    return NextResponse.json(payload);
  }
}
