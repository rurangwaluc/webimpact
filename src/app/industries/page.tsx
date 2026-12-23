import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { IndustryIcon } from "@/components/website/wil-premium-industry";
import { industries } from "@/lib/website/industry-content";

export const metadata: Metadata = {
  title: "Technology Solutions by Industry in Rwanda",
  description:
    "Business technology solutions for retail, wholesale, distribution, professional services, media and publishing businesses in Rwanda.",
  alternates: {
    canonical: "/industries",
  },
  openGraph: {
    title: "Industries We Serve | WebImpact Lab",
    description:
      "Technology solutions built around the operations and challenges of your industry.",
    url: "https://webimpact-peach.vercel.app/industries",
    type: "website",
  },
};

export default function Page() {
  return (
    <main className="wil-site wil-service-premium wil-industries-directory">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Industries we serve",
          itemListElement: industries.map((industry, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: industry.title,
            url: `https://webimpact-peach.vercel.app/industries/${industry.slug}`,
          })),
        }}
      />

      <section className="wil-sp-container wil-ind-directory-section">
        <header className="wil-ind-directory-heading">
          <h1>Industries we serve</h1>

          <p>
            Technology built around the realities of your industry,
            helping your business improve operations, serve customers
            and grow with confidence.
          </p>
        </header>

        <div className="wil-ind-directory-grid">
          {industries.map(industry => (
            <Link
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              className="wil-ind-directory-card"
            >
              <IndustryIcon name={industry.icon} />

              <div>
                <h2>{industry.title}</h2>
                <p>{industry.directoryDescription}</p>
              </div>

              <ul aria-label={`${industry.title} capabilities`}>
                {industry.capabilities.slice(0, 3).map(item => (
                  <li key={item.title}>{item.title}</li>
                ))}
              </ul>

              <ArrowRight
                className="wil-ind-directory-arrow"
                size={20}
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>

      <section className="wil-sp-cta">
        <div className="wil-sp-container wil-sp-cta-layout">
          <div>
            <h2>Let&apos;s talk about your business.</h2>
            <p>
              Find a technology solution that fits your operations and goals.
            </p>
          </div>

          <Link href="/contact" className="wil-sp-button wil-sp-primary">
            Let&apos;s talk
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
