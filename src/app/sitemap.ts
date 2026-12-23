import { industries, locations } from "@/lib/website/landing-pages";
import type { MetadataRoute } from "next";

export const revalidate = 3600;

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://webimpact-peach.vercel.app"
).replace(/\/+$/, "");

function absoluteUrl(path: string): string {
  return new URL(path, `${siteUrl}/`).toString();
}

function validDate(value: string | null | undefined): Date | undefined {
  if (!value) return undefined;

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

function hasSelfCanonical(canonical: string | null, path: string): boolean {
  if (!canonical?.trim()) return true;

  try {
    const actual = new URL(canonical.trim(), `${siteUrl}/`);
    const expected = new URL(path, `${siteUrl}/`);

    const normalizePath = (value: string) => value.replace(/\/+$/, "") || "/";

    return (
      actual.origin === expected.origin &&
      normalizePath(actual.pathname) === normalizePath(expected.pathname) &&
      !actual.search
    );
  } catch {
    return false;
  }
}

async function existingSitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = [
    "/",
    "/about",
    "/services",
    "/services/software-development",
    "/industries/retail-wholesale",
    "/industries/distribution",
    "/industries/professional-services",
    "/industries/media-publishing",

    "/services/technology-consulting",
    "/services/maintenance-support",

    "/services/web-development",
    "/services/business-systems",
    "/services/saas-development",
    "/services/ai-automation",
    "/work",
    "/blog",
    "/contact",
  ];

  const staticRoutes: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: absoluteUrl(path),
  }));

  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );

  if (!configured) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "Production sitemap requires valid Supabase configuration."
      );
    }

    return staticRoutes;
  }

  // Load CMS modules only when database configuration is available.
  const [workModule, blogModule, seoModule] = await Promise.all([
    import("@/lib/cms/work"),
    import("@/lib/cms/blog"),
    import("@/lib/cms/seo-pages-service"),
  ]);

  const [projects, posts, seoPages] = await Promise.all([
    workModule.getPublishedWorkProjects(),
    blogModule.getPublishedBlogPosts(),
    seoModule.getAllPublishedSeoPages(),
  ]);

  const workRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: absoluteUrl(`/work/${project.slug}`),
    lastModified: validDate(
      project.updated_at || project.published_at || project.created_at,
    ),
  }));

  const blogRoutes: MetadataRoute.Sitemap = posts
    .filter(
      (post) =>
        !post.noindex &&
        hasSelfCanonical(post.canonical_url, `/blog/${post.slug}`),
    )
    .map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: validDate(
        post.updated_at || post.published_at || post.created_at,
      ),
    }));

  const seoRoutes: MetadataRoute.Sitemap = seoPages.filter(page => Boolean(page.section_content?.trim())).map((page) => ({
    url: absoluteUrl(`/${page.slug}`),
    lastModified: validDate(page.updated_at),
  }));

  const allRoutes = [
    ...staticRoutes,
    ...workRoutes,
    ...blogRoutes,
    ...seoRoutes,
  ];

  const uniqueRoutes = new Map(allRoutes.map((route) => [route.url, route]));

  return Array.from(uniqueRoutes.values());
}


export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl;

  const landingPages: MetadataRoute.Sitemap = [
    { url: `${base}/industries` },
    { url: `${base}/locations` },
    ...industries.map((page) => ({
      url: `${base}/industries/${page.slug}`,
    })),
    ...locations.map((page) => ({
      url: `${base}/locations/${page.slug}`,
    })),
  ];

  const current = await existingSitemap();

  return Array.from(
    new Map(
      [...current, ...landingPages].map((entry) => [entry.url, entry])
    ).values()
  );
}
