"use server";

import { unstable_cache } from "next/cache";
import type { LighthouseStats } from "./types";

export const getLighthouseStats = unstable_cache(
  async (): Promise<LighthouseStats> => {
    // Static mock scores replacing Google PageSpeed API
    const timestamp = new Date().toISOString();
    
    return {
      mobile: {
        performance: 95,
        accessibility: 100,
        bestPractices: 100,
        seo: 100,
        fetchedAt: timestamp
      },
      desktop: {
        performance: 100,
        accessibility: 100,
        bestPractices: 100,
        seo: 100,
        fetchedAt: timestamp
      },
    };
  },
  ["lighthouse-stats"],
  { revalidate: 2592000 }
);
