"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ExternalLink, Loader2, LockKeyhole } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

function getAdminRedirectUrl() {
  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const origin = configuredSiteUrl || window.location.origin;

  return `${origin.replace(/\/$/, "")}/auth/callback?next=/admin`;
}

export default function AdminLoginPage() {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail.includes("@")) {
      setStatus("error");
      setMessage("Please enter a valid email.");
      return;
    }
    setIsSubmitting(true);
    setStatus("idle");
    setMessage("");

    const { error } = await supabase.auth.signInWithOtp({
      email: cleanEmail,
      options: {
        emailRedirectTo: getAdminRedirectUrl(),
        shouldCreateUser: false,
      },
    });

    setIsSubmitting(false);
    if (error) {
      setStatus("error");
      setMessage(
        "Unable to send a login link. Check your authorized email and try again."
      );
    } else {
      setStatus("success");
      setMessage(
        "Check your email for the secure login link. Open the secure link to access your workspace.",
      );
    }
  }

  return (
    <main className="wil-admin-login min-h-screen bg-white px-4 py-10 dark:bg-[#070707] sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl items-center justify-center">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-lg border border-black/10 bg-[#f7f7f7] shadow-2xl dark:border-white/10 dark:bg-[#111111] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="hidden border-r border-black/10 p-10 dark:border-white/10 lg:block">
            <div className="relative">
              <Link
                href="/"
                className="wil-admin-brand"
              >
                <img src="/brand/symbol-orange.png"
                  width={36} height={36} alt="" />
                <span>WebImpact Lab</span>
              </Link>
              <h1 className="mt-10 text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[0.96] tracking-[-0.065em] text-black dark:text-white">
                Manage your website content.
              </h1>
              <p className="mt-6 text-black/60 dark:text-white/60">
                Upload projects, write articles and keep your website up to date.
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:p-10">
            <div className="mx-auto max-w-md">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#ff6900] text-white shadow-lg shadow-[#ff6900]/20">
                <LockKeyhole className="h-6 w-6" />
              </div>

              <p className="mt-8 text-xs font-black uppercase tracking-[0.22em] text-[#ff6900]">
                Content management
              </p>

              <h2 className="mt-4 text-3xl font-semibold text-black dark:text-white">
                Sign in to your workspace
              </h2>

              <form onSubmit={handleLogin} className="mt-8 grid gap-4">
                <label htmlFor="wil-admin-email">Email address</label>
                <input
                  id="wil-admin-email"
                  name="email"
                  autoComplete="email"
                  required
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setStatus("idle");
                    setMessage("");
                  }}
                  className="input-field"
                />

                {status !== "idle" && (
                  <div
                    className={`rounded-2xl border p-4 text-sm font-bold ${
                      status === "success"
                        ? "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        : "border-red-500 bg-red-500/10 text-red-700 dark:text-red-300"
                    }`}
                  >
                    {message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6900] px-6 py-4 text-sm font-black text-white shadow-lg shadow-[#ff6900]/25 transition hover:-translate-y-0.5 hover:bg-[#e85e00] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending link...
                    </>
                  ) : (
                    <>
                      Send login link <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm font-black">
                <Link
                  href="/admin/content"
                  className="inline-flex items-center gap-2 text-[#ff6900] hover:text-[#e85e00]"
                >
                  Open content dashboard <ExternalLink className="h-4 w-4" />
                </Link>
                <Link
                  href="/"
                  className="inline-flex text-black hover:text-[#ff6900] dark:text-white"
                >
                  Back to website
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
