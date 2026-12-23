import { demoArticles } from "@/lib/website/demo-articles";
import { isLocalCmsPreview } from "@/lib/supabase/admin";
import type { Metadata } from "next";
import { getPublishedBlogPosts } from "@/lib/cms/blog";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { JsonLd } from "@/components/seo/json-ld";
import { BlogPageClient } from "@/components/blog/blog-page-client";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical software, web development, business systems, dashboards, automation, and SaaS insights for businesses in Rwanda and East Africa.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Insights | WebImpact Lab",
    description:
      "Practical articles about software, websites, dashboards, business systems, automation, and SaaS development.",
    url: "https://webimpact-peach.vercel.app/blog",
    type: "website",
  },
};

export default async function BlogPage() {
  const posts = isLocalCmsPreview() ? demoArticles() : await getPublishedBlogPosts();
  let isAdmin = false;

  if (!isLocalCmsPreview()) {
    const supabase = await createSupabaseServerClient();
    const { data: { user } } = await supabase.auth.getUser();
    const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

    isAdmin = Boolean(
      adminEmail &&
      user?.email?.toLowerCase() === adminEmail
    );
  }

  return (
    <main className="wil-public-page w-full max-w-full overflow-x-hidden">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "WebImpact Lab Insights",
          url: "https://webimpact-peach.vercel.app/blog",
          description:
            "Software, web development, business systems, automation, dashboards, and SaaS insights for businesses.",
        }}
      />

      <BlogPageClient posts={posts} isAdmin={Boolean(isAdmin)} />
    </main>
  );
}