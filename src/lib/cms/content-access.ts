import "server-only";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type ContentRole = "owner" | "editor";

export function resolveContentRole(
  email: string | null | undefined,
  ownerEmail: string | undefined,
  editorEmails: string | undefined
): ContentRole | null {
  const normalized = email?.trim().toLowerCase();
  const owner = ownerEmail?.trim().toLowerCase();

  if (!normalized || !owner) return null;

  if (normalized === owner) return "owner";

  const editors = new Set(
    (editorEmails || "")
      .split(",")
      .map(value => value.trim().toLowerCase())
      .filter(Boolean)
  );

  return editors.has(normalized) ? "editor" : null;
}

export async function getContentAccess() {
  // Local demonstration mode has no configured authentication backend.
  // Deny access before initializing the Supabase authentication client.
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
    !process.env.ADMIN_EMAIL?.trim()
  ) {
    return null;
  }

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user?.email || !user.email_confirmed_at) return null;

  const role = resolveContentRole(
    user.email,
    process.env.ADMIN_EMAIL,
    process.env.CONTENT_EDITOR_EMAILS
  );

  return role ? { role, email: user.email, userId: user.id } : null;
}

export async function requireContentAccess() {
  const access = await getContentAccess();

  if (!access) redirect("/admin/login");

  return access;
}

export async function requireContentOwner() {
  const access = await requireContentAccess();

  if (access.role !== "owner") {
    throw new Error("This action is restricted to the website owner.");
  }

  return access;
}
