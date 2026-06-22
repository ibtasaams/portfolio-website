"use server";

import { unstable_cache } from "next/cache";
import { posts } from "#site/content";
import type { ServerStats, ReactionType, ArticleMetric } from "./types";

const VALID_REACTIONS: ReactionType[] = [
  "like",
  "heart",
  "celebrate",
  "insightful",
];

export const getServerStats = unstable_cache(
  async (): Promise<ServerStats> => {
    // Static mock data replacing Supabase queries
    const totalViews = 125430;
    const totalReactions = 15890;

    const reactionsByType: Record<ReactionType, number> = {
      like: 8500,
      heart: 4200,
      celebrate: 1800,
      insightful: 1390,
    };

    // Get the first 5 published posts for top viewed/reacted mocks
    const publishedPosts = posts.filter((p) => !p.draft).slice(0, 5);

    const topViewedRaw: ArticleMetric[] = publishedPosts.map((post, i) => ({
      slug: post.slug,
      title: post.title,
      count: 25000 - i * 3000,
      imageName: post.imageName,
    }));

    const topReactedRaw: ArticleMetric[] = publishedPosts.map((post, i) => ({
      slug: post.slug,
      title: post.title,
      count: 3500 - i * 500,
      imageName: post.imageName,
    }));

    return {
      totalViews,
      totalReactions,
      reactionsByType,
      topViewedArticles: topViewedRaw,
      topReactedArticles: topReactedRaw,
      communityWallMessages: 420,
    };
  },
  ["server-stats"],
  { revalidate: 3600 }
);
