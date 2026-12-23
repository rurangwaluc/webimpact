import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedWorkProjects } from "@/lib/cms/work";
import { isLocalCmsPreview } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { demoProjects } from "@/lib/website/demo-projects";
import { WilPortfolio } from "@/components/home/wil-portfolio";
export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Explore WebImpact Lab case studies, websites, SaaS platforms, dashboards, and business systems built for real growth.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Work & Case Studies | WebImpact Lab",
    description:
      "Real websites, SaaS platforms, dashboards, and business systems built for serious businesses.",
    url: "https://webimpact-peach.vercel.app/work",
    type: "website",
  },
};

export default async function WorkPage(){
 const preview=isLocalCmsPreview();
 const projects=preview?demoProjects():await getPublishedWorkProjects();
 let admin=false;
 if(!preview){const client=await createSupabaseServerClient();const {data:{user}}=await client.auth.getUser();const email=process.env.ADMIN_EMAIL?.trim().toLowerCase();admin=Boolean(email&&user?.email?.toLowerCase()===email);}

  return (
    <main className="wil-site w4-page wil-premium-work">

      <section className="wil-premium-work-hero">
        <div className="wil-site-container wil-premium-work-hero-inner">
          <div className="wil-premium-work-intro">
            <span className="wil-premium-work-accent" aria-hidden="true" />

            <h1>Our work.</h1>

            <p>
              Explore practical digital solutions designed around
              everyday business needs.
            </p>

            {admin && (
              <Link href="/admin/work/new" className="wil-site-button">
                Add project →
              </Link>
            )}
          </div>

          <div className="wil-premium-work-art" aria-hidden="true">
            <div className="wil-premium-work-art-bars">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </section>

      <WilPortfolio projects={
          process.env.NODE_ENV === "development" && preview
            ? Array.from({ length: 4 }, (_, batch) =>
                projects.map(project => ({
                  ...project,
                  id: batch === 0
                    ? project.id
                    : `${project.id}-preview-${batch}`,
                  title: batch === 0
                    ? project.title
                    : `${project.title} — Concept ${batch + 1}`,
                }))
              ).flat()
            : projects
        }
        home={false}
        preview={preview} />

      <section className="wil-site-cta wil-premium-work-cta">
        <div className="wil-site-container">
          <div className="wil-premium-cta-content">
            <span className="wil-premium-cta-accent" aria-hidden="true"/>
            <h2>Let's talk about your business.</h2>
          </div>

          <Link className="wil-site-button" href="/contact">
            Let's talk →
          </Link>
        </div>
      </section>

    </main>
  );
}
