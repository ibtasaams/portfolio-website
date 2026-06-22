"use server";

export default async function getUserSession() {
  return { data: { session: null }, error: null } as any;
}
