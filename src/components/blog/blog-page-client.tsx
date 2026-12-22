"use client";

import { useState } from "react";
import Link from "next/link";
import { WilCategoryNavigation } from "@/components/website/wil-category-navigation";
import { ArrowRight } from "lucide-react";
import { WilSelect } from "@/components/website/wil-select";
import type { BlogPost } from "@/lib/cms/blog";

const PAGE_SIZE = 6;

function formatArticleDate(value: string | null | undefined) {
  if (!value) return "";

  const date = new Date(value);

  if (!Number.isFinite(date.getTime())) return "";

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}



export function BlogPageClient({
  posts,
  isAdmin,
}: {
  posts: BlogPost[];
  isAdmin: boolean;
}) {
  const [category, setCategory] = useState("All insights");
  const [sort, setSort] = useState("recent");
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const categories = [
    "All insights",
    ...Array.from(new Set(posts.map(post => post.category))),
  ];

  const filtered = posts
    .filter(post => category === "All insights" || category === post.category)
    .filter(post => sort !== "featured" || post.is_featured)
    .filter(post => {
      const query = search.trim().toLowerCase();

      return !query || [
        post.title,
        post.excerpt,
        post.category
      ].join(" ").toLowerCase().includes(query);
    })
    .sort((a, b) => sort === "long"
      ? b.reading_time_minutes - a.reading_time_minutes
      : Date.parse(b.published_at || b.created_at) -
        Date.parse(a.published_at || a.created_at));

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = filtered.slice(
    (current - 1) * PAGE_SIZE,
    current * PAGE_SIZE
  );

  return (
    <div className="wil-site wil-final-insights">
      <section className="wil-final-editorial-hero">
        <div className="wil-site-container wil-final-editorial-grid">
          <div>
            <span className="wil-final-eyebrow">Insights</span>
            <h1>Practical insights for better business.</h1>
            <p>
              Explore practical ideas on business systems, digital commerce,
              technology decisions and improving everyday operations.
            </p>
            {isAdmin && <Link href="/admin/blog/new">Add article →</Link>}
          </div>

          <img
            src="/blog/business-systems.webp"
            alt="Illustrative business technology photograph"
            width={900}
            height={500}
          />
        </div>
      </section>

      <section className="wil-site-container wil-final-section" id="insights-results">
        <div className="wil-f-insights-search">
          <label htmlFor="wil-f-search">Search insights</label>
          <input
            id="wil-f-search"
            type="search"
            value={search}
            placeholder="Search articles..."
            onChange={event => {
              setSearch(event.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className="wil-final-insights-toolbar">
          <WilCategoryNavigation
            items={categories.map(item => ({
              label: item,
              value: item,
            }))}
            value={category}
            label="Article categories"
            onChange={next => {
              setCategory(next);
              setPage(1);
            }}
          />

          {posts.length > PAGE_SIZE && (
            <WilSelect
              label="Sort articles"
              value={sort}
              options={[
                { value: "recent", label: "Most recent" },
                { value: "featured", label: "Featured" },
                { value: "long", label: "Longer guides" },
              ]}
              onChange={value => {
                setSort(value);
                setPage(1);
              }}
            />
          )}
        </div>

        <div className="wil-final-article-grid" aria-live="polite">
          {visible.map(post => (
            <article className="wil-final-article-card" key={post.id}>
              <Link href={`/blog/${encodeURIComponent(post.slug)}`}>
                {post.cover_image_url && (
                  <img
                    src={post.cover_image_url}
                    alt=""
                    width={640}
                    height={400}
                    loading="lazy"
                  />
                )}

                <div className="wil-final-article-copy">
                  <span className="wil-final-eyebrow">{post.category}</span>
                  <h2>{post.title}</h2>
                  <p>{post.excerpt}</p>

                  <div className="wil-final-article-meta">
                    <time dateTime={post.published_at || post.created_at}>
                      {formatArticleDate(post.published_at || post.created_at)}
                    </time>
                    <span>{post.reading_time_minutes} min read</span>
                    <ArrowRight size={18} />
                  </div>

                  {post.id.startsWith("demo-") && <small>Demo</small>}
                </div>
              </Link>
            </article>
          ))}
        </div>

        {!visible.length && (
          <p className="wil-final-empty" role="status">No articles match your selection.</p>
        )}

        {pages > 1 && (
          <nav className="wil-pagination" aria-label="Article pagination">
            <button
              disabled={current === 1}
              aria-label="Previous page"
              onClick={() => setPage(current - 1)}
            >‹</button>

            <div className="wil-f-page-numbers">
              {Array.from({ length: pages }, (_, index) => index + 1)
                .filter(number =>
                  number === 1 ||
                  number === pages ||
                  Math.abs(number - current) <= 1
                )
                .map((number, index, numbers) => (
                  <span key={number}>
                    {index > 0 && number - numbers[index - 1] > 1 && (
                      <span aria-hidden="true">…</span>
                    )}
                    <button
                      type="button"
                      aria-label={`Page ${number}`}
                      aria-current={current === number ? "page" : undefined}
                      onClick={() => setPage(number)}
                    >
                      {number}
                    </button>
                  </span>
                ))}
            </div>

            <button
              disabled={current === pages}
              aria-label="Next page"
              onClick={() => setPage(current + 1)}
            >›</button>
          </nav>
        )}
      </section>
    </div>
  );
}
