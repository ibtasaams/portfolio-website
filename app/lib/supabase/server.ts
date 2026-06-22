"use server";

// Mock Supabase Server Client
export default async function createSupabaseServerClient() {
  return {
    auth: {
      getUser: async () => ({ data: { user: null }, error: null }),
      getSession: async () => ({ data: { session: null }, error: null }),
    },
    from: (table: string) => ({
      select: () => ({ data: [], error: null }),
      insert: () => ({ error: null, select: () => ({ error: null }) }),
      update: () => ({ error: null }),
      delete: () => ({ error: null }),
    }),
  } as any;
}

export async function createSupabaseAdminClient() {
  return createSupabaseServerClient();
}
