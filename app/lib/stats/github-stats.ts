"use server";

import { unstable_cache } from "next/cache";
import type { GitHubStats } from "./types";

export const getGitHubStats = unstable_cache(
  async (): Promise<GitHubStats> => {
    // Static mock data replacing GitHub API queries
    
    // Generate a mock contribution graph for the past year
    const weeks: { contributionDays: { date: string; contributionCount: number; contributionLevel: "NONE" | "FIRST_QUARTILE" | "SECOND_QUARTILE" | "THIRD_QUARTILE" | "FOURTH_QUARTILE" }[] }[] = [];
    let currentDate = new Date();
    currentDate.setFullYear(currentDate.getFullYear() - 1);
    
    for (let w = 0; w < 52; w++) {
      const contributionDays: { date: string; contributionCount: number; contributionLevel: "NONE" | "FIRST_QUARTILE" | "SECOND_QUARTILE" | "THIRD_QUARTILE" | "FOURTH_QUARTILE" }[] = [];
      for (let d = 0; d < 7; d++) {
        const count = Math.floor(Math.random() * 10);
        let level: "NONE" | "FIRST_QUARTILE" | "SECOND_QUARTILE" | "THIRD_QUARTILE" | "FOURTH_QUARTILE" = "NONE";
        if (count > 0 && count < 3) level = "FIRST_QUARTILE";
        else if (count >= 3 && count < 5) level = "SECOND_QUARTILE";
        else if (count >= 5 && count < 8) level = "THIRD_QUARTILE";
        else if (count >= 8) level = "FOURTH_QUARTILE";
        
        contributionDays.push({
          date: currentDate.toISOString().split("T")[0],
          contributionCount: count,
          contributionLevel: level
        });
        currentDate.setDate(currentDate.getDate() + 1);
      }
      weeks.push({ contributionDays });
    }

    return {
      stars: 1250,
      forks: 140,
      commits: 3450,
      contributions: {
        totalContributions: 2150,
        weeks
      },
    };
  },
  ["github-stats"],
  { revalidate: 86400 }
);
