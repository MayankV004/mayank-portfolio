export interface LeetCodeStats {
  totalSolved: number;
  easySolved: number;
  easyTotal: number;
  mediumSolved: number;
  mediumTotal: number;
  hardSolved: number;
  hardTotal: number;
  contestRating: number;
  globalRank: number;
  topPercentage: number;
  badge: string;
}

export interface CodeforcesStats {
  rating: number;
  maxRating: number;
  rank: string;
  maxRank: string;
  solved: number;
  contests: number;
  badge: string;
}

export interface GeeksForGeeksStats {
  score: number;
  solved: number;
  instituteRank: number;
  streak?: number;
  badge: string;
}

export type StatSource = "live" | "fallback" | "static";

export interface CodingStatsSources {
  leetcode: Exclude<StatSource, "static">;
  codeforces: Exclude<StatSource, "static">;
  geeksforgeeks: "static";
}

export interface CodingStatsData {
  leetcode: LeetCodeStats;
  codeforces: CodeforcesStats;
  geeksforgeeks: GeeksForGeeksStats;
  sources: CodingStatsSources;
  updatedAt?: string;
}

export const DEFAULT_CODING_STATS: CodingStatsData = {
  leetcode: {
    totalSolved: 468,
    easySolved: 140,
    easyTotal: 958,
    mediumSolved: 272,
    mediumTotal: 2095,
    hardSolved: 56,
    hardTotal: 960,
    contestRating: 1633,
    globalRank: 231640,
    topPercentage: 20,
    badge: "Rating 1633 · Top 20%",
  },
  codeforces: {
    rating: 942,
    maxRating: 992,
    rank: "newbie",
    maxRank: "newbie",
    solved: 12,
    contests: 15,
    badge: "Newbie · Rating 942 (Max 992)",
  },
  geeksforgeeks: {
    score: 90,
    solved: 22,
    instituteRank: 246,
    badge: "Institute Rank #246",
  },
  sources: {
    leetcode: "fallback",
    codeforces: "fallback",
    geeksforgeeks: "static",
  },
};
