import { createRealCaseStudy } from "@/lib/website/real-case-study";
import { caseStudies } from "@/lib/website/case-study-content";
import { WilPremiumCaseStudy } from "@/components/website/wil-premium-case-study";
import { isLocalCmsPreview } from "@/lib/supabase/admin";

import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { demoProjects } from "@/lib/website/demo-projects";
import {
  getPublishedWorkProjectBySlug,
  getPublishedWorkProjects,
} from "@/lib/cms/work";

import { JsonLd } from "@/components/seo/json-ld";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://webimpact-peach.vercel.app"
).replace(/\/+$/, "");

export async function generateStaticParams() {
  const projects = await getPublishedWorkProjects();

  return projects.map(project => ({
    slug: project.slug,
  }));
}

async function existingGenerateMetadata({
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

async function existingProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getPublishedWorkProjectBySlug(slug);

  if (!project) notFound();

  const publishedProjects = await getPublishedWorkProjects();
  const study = createRealCaseStudy(project, publishedProjects);

  return (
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

      <WilPremiumCaseStudy
        project={project}
        study={study}
        publishedProjects={publishedProjects}
        isDemo={false}
      />
    </>
  );
}


export async function generateMetadata(
  props: Parameters<typeof existingGenerateMetadata>[0]
) {
  const { slug } = await props.params;

  const study = caseStudies.find(item => item.slug === slug);

  if (study && isLocalCmsPreview()) {
    return {
      title: `${study.title} — Demo Case Study`,
      description: study.introduction,
      robots: {
        index: false,
        follow: true,
      },
      alternates: {
        canonical: `/work/${study.slug}`,
      },
      openGraph: {
        title: `${study.title} | WebImpact Lab`,
        description: study.introduction,
        url: `https://webimpact-peach.vercel.app/work/${study.slug}`,
        type: "website" as const,
      },
    };
  }

  if (study && !isLocalCmsPreview()) {
    return {
      title: "Project not found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return existingGenerateMetadata(props);
}

export default async function Page(
  props: Parameters<typeof existingProjectPage>[0]
) {
  const { slug } = await props.params;

  const study = caseStudies.find(item => item.slug === slug);

  if (study) {
    if (!isLocalCmsPreview()) notFound();

    const project = demoProjects().find(item => item.slug === study.slug);

    if (!project) notFound();

    return <WilPremiumCaseStudy project={project} study={study} />;
  }

  return existingProjectPage(props);
}
