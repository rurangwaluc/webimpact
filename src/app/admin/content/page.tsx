import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  BriefcaseBusiness,
  BookOpen,
  CircleCheck,
  Clock3,
  Plus,
} from "lucide-react";
import { requireContentAccess } from "@/lib/cms/content-access";
import { supabaseAdmin } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Content overview",
  robots: { index: false, follow: false },
};

export default async function ContentDashboard() {
  await requireContentAccess();

  const [
    projects,
    articles,
    projectTotal,
    articleTotal,
    projectPublished,
    articlePublished,
    projectDrafts,
    articleDrafts,
  ] = await Promise.all([
    supabaseAdmin.from("work_projects")
      .select("id,title,status,updated_at,cover_image_url")
      .order("updated_at", { ascending: false }).limit(5),

    supabaseAdmin.from("blog_posts")
      .select("id,title,status,updated_at,cover_image_url")
      .order("updated_at", { ascending: false }).limit(5),

    supabaseAdmin.from("work_projects")
      .select("id", { count: "exact", head: true }),

    supabaseAdmin.from("blog_posts")
      .select("id", { count: "exact", head: true }),

    supabaseAdmin.from("work_projects")
      .select("id", { count: "exact", head: true })
      .eq("status", "published"),

    supabaseAdmin.from("blog_posts")
      .select("id", { count: "exact", head: true })
      .eq("status", "published"),

    supabaseAdmin.from("work_projects")
      .select("id", { count: "exact", head: true })
      .eq("status", "draft"),

    supabaseAdmin.from("blog_posts")
      .select("id", { count: "exact", head: true })
      .eq("status", "draft"),
  ]);

  const stats = [
    {
      title: "Projects",
      value: projectTotal.error ? null : projectTotal.count,
      icon: BriefcaseBusiness,
      href: "/admin/work",
    },
    {
      title: "Articles",
      value: articleTotal.error ? null : articleTotal.count,
      icon: BookOpen,
      href: "/admin/blog",
    },
    {
      title: "Published",
      value: projectPublished.error || articlePublished.error
        ? null
        : (projectPublished.count ?? 0) + (articlePublished.count ?? 0),
      icon: CircleCheck,
      href: null,
    },
    {
      title: "Drafts",
      value: projectDrafts.error || articleDrafts.error
        ? null
        : (projectDrafts.count ?? 0) + (articleDrafts.count ?? 0),
      icon: Clock3,
      href: null,
    },
  ];

  const groups = [
    {
      title: "Recent projects",
      icon: BriefcaseBusiness,
      href: "/admin/work",
      items: projects.data ?? [],
      error: projects.error,
    },
    {
      title: "Recent articles",
      icon: BookOpen,
      href: "/admin/blog",
      items: articles.data ?? [],
      error: articles.error,
    },
  ];

  const formatDate = (value: string | null) =>
    value
      ? new Intl.DateTimeFormat("en-GB", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }).format(new Date(value))
      : "";

  return (
    <main className="wil09d-overview">
      <header className="wil09d-page-heading">
        <div>
          <h1>Overview</h1>
          <p>Manage your website content.</p>
        </div>
        <div className="wil09d-actions">
          <Link href="/admin/blog/new" className="wil09d-button">
            <Plus size={17} /> Write article
          </Link>
          <Link href="/admin/work/new" className="wil09d-button is-primary">
            <Plus size={17} /> Add project
          </Link>
        </div>
      </header>

      <div className="wil09d-stats">
        {stats.map(({ icon: Icon, ...stat }) => (
          <section className="wil09d-stat" key={stat.title}>
            <div className="wil09d-stat-heading">
              <span>{stat.title}</span>
              <Icon size={20} aria-hidden="true" />
            </div>
            {stat.href ? (
              <Link className="wil09d-stat-value" href={stat.href}>
                {stat.value ?? "—"}
                <ArrowUpRight size={16} />
              </Link>
            ) : (
              <strong className="wil09d-stat-value">
                {stat.value ?? "—"}
              </strong>
            )}
            {stat.value === null && (
              <small role="status">Unavailable</small>
            )}
          </section>
        ))}
      </div>

      <div className="wil09d-recent">
        {groups.map(({ icon: Icon, ...group }) => (
          <section key={group.title} className="wil09d-panel">
            <header className="wil09d-panel-heading">
              <h2><Icon size={20} /> {group.title}</h2>
              <Link href={group.href}>View all <ArrowRight size={16} /></Link>
            </header>

            {group.error ? (
              <p className="wil09d-empty" role="alert">Unable to load content.</p>
            ) : group.items.length === 0 ? (
              <p className="wil09d-empty">No content yet.</p>
            ) : (
              <ul className="wil09d-items">
                {group.items.map(item => (
                  <li key={item.id}>
                    <Link href={`${group.href}/${item.id}/edit`}>
                      <div className="wil09d-thumbnail">
                        {item.cover_image_url ? (
                          <img
                            src={item.cover_image_url}
                            alt=""
                            loading="lazy"
                            width={72}
                            height={54}
                          />
                        ) : <Icon size={22} />}
                      </div>
                      <div className="wil09d-item-details">
                        <strong>{item.title}</strong>
                        <div className="wil09d-meta">
                          <span className={`wil09d-status ${item.status === "published" ? "is-published" : ""}`}>
                            {item.status === "published" ? "Published" : item.status === "draft" ? "Draft" : item.status}
                          </span>
                          <span>{formatDate(item.updated_at)}</span>
                        </div>
                      </div>
                      <ArrowRight className="wil09d-item-arrow" size={17} />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </main>
  );
}
