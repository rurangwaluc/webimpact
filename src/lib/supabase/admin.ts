import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export function isCmsConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );
}

let client: SupabaseClient | undefined;

function getClient(): SupabaseClient {
  if (client) return client;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !key) {
    throw new Error("Supabase CMS configuration is required.");
  }

  client = createClient(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  return client;
}

export function isLocalCmsPreview(): boolean {
  return process.env.NODE_ENV === "development" && !isCmsConfigured();
}

export const supabaseAdmin = new Proxy({} as SupabaseClient, {
  get(_target, property) {
    const current = getClient();
    const value = Reflect.get(current, property, current);

    return typeof value === "function"
      ? value.bind(current)
      : value;
  },
});
