import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");

  if (!origin || origin !== request.nextUrl.origin) {
    return new Response("Forbidden", { status: 403 });
  }

  const client = await createSupabaseServerClient();
  const { error } = await client.auth.signOut();

  if (error) {
    return new Response("Unable to sign out", { status: 500 });
  }

  return NextResponse.redirect(
    new URL("/admin/login", request.url),
    { status: 303 }
  );
}
