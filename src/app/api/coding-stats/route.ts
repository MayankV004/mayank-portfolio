import { NextResponse } from "next/server";
import {
  CodingStatsData,
  DEFAULT_CODING_STATS,
} from "@/lib/coding-stats";

export const revalidate = 3600; // Cache for 1 hour

interface DifficultyCount {
  difficulty: string;
  count: number;
}

interface LeetCodeGraphQLResponse {
  data?: {
    allQuestionsCount?: DifficultyCount[];
    matchedUser?: {
      username?: string;
      submitStats?: {
        acSubmissionNum?: DifficultyCount[];
      };
      profile?: {
        ranking?: number;
      };
    };
    userContestRanking?: {
      rating?: number;
      globalRanking?: number;
      topPercentage?: number;
    };
  };
}

interface CodeforcesUser {
  rating?: number;
  maxRating?: number;
  rank?: string;
  maxRank?: string;
}

interface CodeforcesUserInfoResponse {
  status: string;
  result?: CodeforcesUser[];
}

interface CodeforcesSubmission {
  verdict?: string;
  problem?: {
    contestId?: number;
    index?: string;
  };
}

interface CodeforcesStatusResponse {
  status: string;
  result?: CodeforcesSubmission[];
}

interface CodeforcesRatingResponse {
  status: string;
  result?: unknown[];
}

export async function GET() {
  const stats: CodingStatsData = {
    leetcode: { ...DEFAULT_CODING_STATS.leetcode },
    codeforces: { ...DEFAULT_CODING_STATS.codeforces },
    geeksforgeeks: { ...DEFAULT_CODING_STATS.geeksforgeeks },
    sources: {
      leetcode: "fallback",
      codeforces: "fallback",
      geeksforgeeks: "static",
    },
    updatedAt: new Date().toISOString(),
  };

  try {
    // 1. Fetch LeetCode stats via GraphQL
    const lcRes = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `
          query getUserProfile($username: String!) {
            allQuestionsCount {
              difficulty
              count
            }
            matchedUser(username: $username) {
              username
              submitStats {
                acSubmissionNum {
                  difficulty
                  count
                }
              }
              profile {
                ranking
              }
            }
            userContestRanking(username: $username) {
              rating
              globalRanking
              topPercentage
            }
          }
        `,
        variables: { username: "Mayank004" },
      }),
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 3600 },
    });

    if (lcRes.ok) {
      const lcData: LeetCodeGraphQLResponse = await lcRes.json();
      const matchedUser = lcData?.data?.matchedUser;
      const allQ = lcData?.data?.allQuestionsCount;
      const contest = lcData?.data?.userContestRanking;

      if (matchedUser) {
        const subs = matchedUser.submitStats?.acSubmissionNum ?? [];
        const allItem = subs.find((x) => x.difficulty === "All");
        const easyItem = subs.find((x) => x.difficulty === "Easy");
        const medItem = subs.find((x) => x.difficulty === "Medium");
        const hardItem = subs.find((x) => x.difficulty === "Hard");

        if (allItem) stats.leetcode.totalSolved = allItem.count;
        if (easyItem) stats.leetcode.easySolved = easyItem.count;
        if (medItem) stats.leetcode.mediumSolved = medItem.count;
        if (hardItem) stats.leetcode.hardSolved = hardItem.count;

        if (allQ) {
          const eT = allQ.find((x) => x.difficulty === "Easy");
          const mT = allQ.find((x) => x.difficulty === "Medium");
          const hT = allQ.find((x) => x.difficulty === "Hard");
          if (eT) stats.leetcode.easyTotal = eT.count;
          if (mT) stats.leetcode.mediumTotal = mT.count;
          if (hT) stats.leetcode.hardTotal = hT.count;
        }

        if (contest?.rating !== undefined) {
          stats.leetcode.contestRating = Math.round(contest.rating);
          stats.leetcode.badge = `Rating ${Math.round(contest.rating)}`;
        }
        if (contest?.topPercentage !== undefined) {
          stats.leetcode.topPercentage = Math.round(contest.topPercentage);
          stats.leetcode.badge += ` · Top ${Math.round(contest.topPercentage)}%`;
        }
        if (matchedUser.profile?.ranking !== undefined) {
          stats.leetcode.globalRank = matchedUser.profile.ranking;
        }

        stats.sources.leetcode = "live";
      }
    }
  } catch (e) {
    console.error("LeetCode fetch error:", e);
  }

  try {
    // 2. Fetch Codeforces stats via REST API
    const [cfUserRes, cfStatusRes, cfRatingRes] = await Promise.all([
      fetch("https://codeforces.com/api/user.info?handles=Mayank004", {
        signal: AbortSignal.timeout(5000),
        next: { revalidate: 3600 },
      }),
      fetch("https://codeforces.com/api/user.status?handle=Mayank004", {
        signal: AbortSignal.timeout(5000),
        next: { revalidate: 3600 },
      }),
      fetch("https://codeforces.com/api/user.rating?handle=Mayank004", {
        signal: AbortSignal.timeout(5000),
        next: { revalidate: 3600 },
      }),
    ]);

    if (cfUserRes.ok) {
      const cfData: CodeforcesUserInfoResponse = await cfUserRes.json();
      const user = cfData.status === "OK" ? cfData.result?.[0] : undefined;
      if (user) {
        stats.codeforces.rating = user.rating ?? DEFAULT_CODING_STATS.codeforces.rating;
        stats.codeforces.maxRating =
          user.maxRating ?? DEFAULT_CODING_STATS.codeforces.maxRating;
        stats.codeforces.rank = user.rank ?? DEFAULT_CODING_STATS.codeforces.rank;
        stats.codeforces.maxRank =
          user.maxRank ?? DEFAULT_CODING_STATS.codeforces.maxRank;
        const rankCap =
          stats.codeforces.rank.charAt(0).toUpperCase() +
          stats.codeforces.rank.slice(1);
        stats.codeforces.badge = `${rankCap} · Rating ${stats.codeforces.rating} (Max ${stats.codeforces.maxRating})`;
        stats.sources.codeforces = "live";
      }
    }

    if (cfStatusRes.ok) {
      const cfStatus: CodeforcesStatusResponse = await cfStatusRes.json();
      if (cfStatus.status === "OK" && Array.isArray(cfStatus.result)) {
        const uniqueSolved = new Set(
          cfStatus.result
            .filter(
              (s) =>
                s.verdict === "OK" &&
                s.problem?.contestId !== undefined &&
                s.problem?.index !== undefined
            )
            .map((s) => `${s.problem?.contestId}-${s.problem?.index}`)
        );
        if (uniqueSolved.size > 0) {
          stats.codeforces.solved = uniqueSolved.size;
        }
      }
    }

    if (cfRatingRes.ok) {
      const cfRating: CodeforcesRatingResponse = await cfRatingRes.json();
      if (cfRating.status === "OK" && Array.isArray(cfRating.result)) {
        stats.codeforces.contests = cfRating.result.length;
      }
    }
  } catch (e) {
    console.error("Codeforces fetch error:", e);
  }

  return NextResponse.json(stats);
}
