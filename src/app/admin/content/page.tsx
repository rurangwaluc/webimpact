import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  BookOpen,
  Plus,
  LogOut,
  Settings,
} from "lucide-react";
import { requireContentAccess } from "@/lib/cms/content-access";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Content dashboard",
  robots: {
    index: false,
    follow: false,
  },
};

async function signOut() {
  "use server";

  const client = await createSupabaseServerClient();
  await client.auth.signOut();

  redirect("/admin/login");
}

export default async function ContentDashboard() {
  const access = await requireContentAccess();

  const [projects, articles] = await Promise.all([
    supabaseAdmin
      .from("work_projects")
      .select("id, title, status, updated_at")
      .order("updated_at", { ascending: false })
      .limit(5),
    supabaseAdmin
      .from("blog_posts")
      .select("id, title, status, updated_at")
      .order("updated_at", { ascending: false })
      .limit(5),
  ]);

  const groups = [
    {
      title: "Projects",
      description: "Add completed work, screenshots and project case studies.",
      icon: BriefcaseBusiness,
      href: "/admin/work",
      create: "/admin/work/new",
      action: "Add project",
      items: projects.data || [],
      error: projects.error,
    },
    {
      title: "Articles",
      description: "Write, edit and publish useful business technology insights.",
      icon: BookOpen,
      href: "/admin/blog",
      create: "/admin/blog/new",
      action: "Write article",
      items: articles.data || [],
      error: articles.error,
    },
  ];

  return (
    <main className="wil-cms">
      <div className="wil-site-container">
        <header className="wil-cms-header">
          <div>
            <h1>Website content</h1>
            <p>Manage projects and articles in one place.</p>
            <small>
              Signed in as {access.email} ·
              {" "}{access.role === "owner" ? "Owner" : "Content editor"}
            </small>
          </div>

          <div className="wil-cms-header-actions">
            {access.role === "owner" && (
              <Link href="/admin" className="wil-cms-secondary">
                <Settings size={17} aria-hidden="true" />
                Administration
              </Link>
            )}

            <form action={signOut}>
              <button className="wil-cms-secondary" type="submit">
                <LogOut size={17} aria-hidden="true" />
                Sign out
              </button>
            </form>
          </div>
        </header>

        <div className="wil-cms-grid">
          {groups.map(({ icon: Icon, ...group }) => (
            <section className="wil-cms-panel" key={group.title}>
              <div className="wil-cms-panel-heading">
                <Icon size={24} aria-hidden="true" />
                <div>
                  <h2>{group.title}</h2>
                  <p>{group.description}</p>
                </div>
              </div>

              <Link href={group.create} className="wil-cms-primary">
                <Plus size={18} aria-hidden="true" />
                {group.action}
              </Link>

              <h3>Recently updated</h3>

              {group.error ? (
                <p role="alert">
                  Unable to load content. Please try again.
                </p>
              ) : group.items.length ? (
                <ul className="wil-cms-items">
                  {group.items.map(item => (
                    <li key={item.id}>
                      <Link href={`${group.href}/${item.id}/edit`}>
                        <span>
                          <strong>{item.title}</strong>
                          <small>
                            {item.status === "published"
                              ? "Published"
                              : "Draft"}
                          </small>
                        </span>
                        <ArrowRight size={17} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No content added yet.</p>
              )}

              <Link href={group.href} className="wil-cms-view-all">
                Manage all {group.title.toLowerCase()}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </section>
          ))}
        </div>

        <section className="wil-cms-guide">
          <h2>Before publishing</h2>
          <ul>
            <li>Use a clear title and an accurate description.</li>
            <li>Upload images you have permission to publish.</li>
            <li>Save unfinished content as a draft.</li>
            <li>Publish only after checking the information and images.</li>
          </ul>
        </section>
      </div>
    </main>
  );
}
