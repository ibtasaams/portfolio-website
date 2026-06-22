import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { origin } = new URL(request.url);
  // Without real auth, we just redirect back to the community wall.
  return NextResponse.redirect(`${origin}/community-wall?show=true`);
}
