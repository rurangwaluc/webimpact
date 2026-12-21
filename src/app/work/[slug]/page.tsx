import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

import { demoProjects } from "@/lib/website/demo-projects";
import {
  getPublishedWorkProjectBySlug,
  getPublishedWorkProjects,
} from "@/lib/cms/work";

import { JsonLd } from "@/components/seo/json-ld";
import { ProjectCaseSections } from "@/components/website/project-case-sections";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://www.webimpactlab.com"
).replace(/\/+$/, "");

export async function generateStaticParams() {
  const projects = await getPublishedWorkProjects();

  return projects.map(project => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const demo = demoProjects().find(item => item.slug === slug);
  const project = demo ?? await getPublishedWorkProjectBySlug(slug);

  if (!project) {
    return {
      title: "Case Study Not Found",
      robots: { index: false, follow: false },
    };
  }

  if (demo) {
    return {
      title: `${project.title} — Design Demo`,
      description: project.summary,
      robots: { index: false, follow: false },
    };
  }

  const canonical = `${siteUrl}/work/${project.slug}`;

  return {
    title: `${project.title} Case Study`,
    description: project.summary,
    alternates: { canonical },
    openGraph: {
      title: `${project.title} Case Study | WebImpact Lab`,
      description: project.summary,
      url: canonical,
      type: "article",
      images: project.cover_image_url
        ? [
            {
              url: project.cover_image_url,
              alt: `${project.title} project preview`,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
      images: project.cover_image_url
        ? [project.cover_image_url]
        : undefined,
    },
  };
}

export default async function WorkCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;

  const demo = demoProjects().find(item => item.slug === slug);
  const project = demo ?? await getPublishedWorkProjectBySlug(slug);

  if (!project) notFound();

  const liveUrl =
    project.live_url &&
    /^https?:\/\//i.test(project.live_url)
      ? project.live_url
      : null;

  return (
    <main className="wil-site wil-case-page">
      {!demo && (
        <>
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "CreativeWork",
              name: project.title,
              description: project.summary,
              url: `${siteUrl}/work/${project.slug}`,
              creator: {
                "@type": "Organization",
                name: "WebImpact Lab",
                url: siteUrl,
              },
              ...(project.cover_image_url
                ? { image: project.cover_image_url }
                : {}),
            }}
          />

          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: siteUrl,
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Our Work",
                  item: `${siteUrl}/work`,
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: project.title,
                  item: `${siteUrl}/work/${project.slug}`,
                },
              ],
            }}
          />
        </>
      )}

      <div className="wil-site-container wil-case-container">
        <nav className="wil-case-breadcrumb" aria-label="Breadcrumb">
          <Link href="/work">Our Work</Link>
          <span aria-hidden="true">›</span>
          <span aria-current="page">{project.title}</span>
        </nav>

        <section className="wil-case-hero">
          <div className="wil-case-intro">
            <span className="wil-case-accent" aria-hidden="true" />

            <p className="wil-case-label">
              {demo ? "Demo case study" : "Case study"}
            </p>

            <h1>{project.title}</h1>
            <p className="wil-case-summary">{project.summary}</p>

            {demo && (
              <p className="wil-case-demo-note">
                Fictional project created for design demonstration.
              </p>
            )}

            {demo && project.cover_image_url ? (
              <a
                className="wil-case-button"
                href={project.cover_image_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                View demo preview
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            ) : liveUrl ? (
              <a
                className="wil-case-button"
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit website
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            ) : null}
          </div>

          {project.cover_image_url && (
            <div className="wil-case-image">
              <img
                src={project.cover_image_url}
                alt={project.title + " project interface"}
                width={1200}
                height={800}
                fetchPriority="high"
              />
            </div>
          )}
        </section>

        <ProjectCaseSections
          problem={project.problem}
          solution={project.solution}
          result={project.result}
        />
      </div>

      <section className="wil-site-cta">
        <div className="wil-site-container">
          <h2>Let's talk about your business.</h2>
          <Link href="/contact" className="wil-site-button">
            Let's talk →
          </Link>
        </div>
      </section>
    </main>
  );
}
