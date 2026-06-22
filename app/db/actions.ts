"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { type CurrentlyPlaying, getCurrentlyPlaying as getSpotifyCurrentlyPlaying } from "./spotify";

type ReactionType = "like" | "heart" | "celebrate" | "insightful";
const VALID_REACTIONS: ReactionType[] = [
  "like",
  "heart",
  "celebrate",
  "insightful",
];

type CreateContactResponse = {
  success: boolean;
  error?: string;
};

// Static view count — no database needed
export async function incrementViewCount(slug: string) {
  // Generate a deterministic "view count" from the slug for consistent display
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    const char = slug.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return Math.abs(hash % 900) + 100; // Returns a number between 100-999
}

// Static reaction counts — no database needed
export async function getArticleReactions(slug: string) {
  // Generate deterministic reaction counts from slug
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    const char = slug.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  const base = Math.abs(hash);

  const reactionCounts: Record<string, number> = {
    like: (base % 30) + 5,
    heart: (base % 20) + 3,
    celebrate: (base % 15) + 2,
    insightful: (base % 25) + 4,
  };

  return reactionCounts;
}

// Get user's reactions for an article from cookie
export async function getUserReactions(slug: string) {
  const cookieStore = await cookies();
  const reactionsJson = cookieStore.get(`article_reactions_${slug}`)?.value;

  if (!reactionsJson) return [];

  try {
    return JSON.parse(reactionsJson) as string[];
  } catch {
    return [];
  }
}

// Toggle reaction — cookie-based only, no database
export async function toggleReaction(slug: string, reactionType: ReactionType) {
  const cookieStore = await cookies();

  try {
    // Get user's current reactions for this article
    const cookieKey = `article_reactions_${slug}`;
    const existingReactionsJson = cookieStore.get(cookieKey)?.value;
    let userReactions: string[] = [];

    if (existingReactionsJson) {
      try {
        userReactions = JSON.parse(existingReactionsJson);
      } catch {
        userReactions = [];
      }
    }

    // Check if user has already reacted with this type
    const hasReacted = userReactions.includes(reactionType);

    if (hasReacted) {
      // Remove reaction
      userReactions = userReactions.filter(r => r !== reactionType);
    } else {
      // Add reaction
      userReactions.push(reactionType);
    }

    // Update cookie with new reactions
    cookieStore.set(cookieKey, JSON.stringify(userReactions), {
      expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      path: '/',
      httpOnly: true,
      sameSite: 'lax'
    });

    revalidatePath(`/blog/${slug}`);

    return {
      success: true,
      added: !hasReacted,
      removed: hasReacted,
      userReactions
    };
  } catch (error) {
    console.error('Error toggling reaction:', error);
    return {
      success: false,
      message: 'Error processing reaction'
    };
  }
}

// Newsletter — no-op, always returns success
export async function createContact(
  email: string,
  honeypot?: string
): Promise<CreateContactResponse> {
  // If honeypot field is filled, it's likely a bot - silently reject
  if (honeypot) {
    return { success: true };
  }

  // No external API call — just return success
  return { success: true };
}

export async function getCurrentlyPlaying(): Promise<CurrentlyPlaying | null> {
  try {
    const result = await getSpotifyCurrentlyPlaying();
    return result || null;
  } catch (error) {
    console.error("Error fetching Spotify data:", error);
    return null;
  }
}