import { demoProjects } from "@/lib/website/demo-projects";
import { getPublishedWorkProjects } from "@/lib/cms/work";
import { isLocalCmsPreview } from "@/lib/supabase/admin";
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";

import { WilPortfolio } from "@/components/home/wil-portfolio";
import "./wil02-home.css";

export const metadata: Metadata = {
  title: {
    absolute: "Digital Business Solutions in Rwanda | WebImpact Lab",
  },
  description:
    "WebImpact Lab develops business management systems, websites, e-commerce platforms and automation solutions for businesses in Rwanda.",
  alternates: {
    canonical: "/",
  },
};

const solutions = [
  {
    name: "Business systems",
    description:
      "Custom business applications that digitize your operations, improve efficiency and give you more control.",
    href: "/services/business-systems",
    symbol: "systems",
  },
  {
    name: "Websites & e-commerce",
    description:
      "High-performing websites and e-commerce solutions that build your brand, reach more customers and drive sales.",
    href: "/services/web-development",
    symbol: "web",
  },
  {
    name: "Automation & AI",
    description:
      "Practical automation and AI solutions that save time, reduce manual work and help your team do more.",
    href: "/services/ai-automation",
    symbol: "automation",
  },
];

const industries = [
  {
    name: "Retail & wholesale",
    href: "/industries/retail-wholesale",
  },
  {
    name: "Distribution",
    href: "/industries/distribution",
  },
  {
    name: "Professional services",
    href: "/industries/professional-services",
  },
  {
    name: "Media & publishing",
    href: "/industries/media-publishing",
  },
];

export default async function HomePage() {
 const preview = isLocalCmsPreview();
 const projects = preview ? demoProjects() : await getPublishedWorkProjects();
  return (
    <main className="wil-home">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "WebImpact Lab",
          description:
            "Digital business solutions, websites, software development and automation.",
          areaServed: {
            "@type": "Country",
            name: "Rwanda",
          },
        }}
      />

      <section className="wil-hero">
        <div className="wil-container wil-hero-layout">
          <div className="wil-hero-copy">
            <h1>
              Technology built<br />around your<br />
              <span>business.</span>
            </h1>

            <p>
              A Rwanda-based technology consultancy that designs, builds
              and implements digital solutions that help your business
              work smarter, serve customers better and grow with confidence.
            </p>

            <div className="wil-actions">
              <Link
                href="/services"
                className="wil-button wil-primary"
              >
                Explore solutions <span aria-hidden="true">→</span>
              </Link>

              <Link
                href="/contact"
                className="wil-button wil-secondary"
              >
                Let&apos;s talk
              </Link>
            </div>
          </div>

          <div className="wil-art" aria-hidden="true">
            <span className="wil-shape wil-shape-one" />
            <span className="wil-shape wil-shape-two" />
            <span className="wil-shape wil-shape-three" />
            <span className="wil-pixel wil-pixel-one" />
            <span className="wil-pixel wil-pixel-two" />
            <span className="wil-pixel wil-pixel-three" />
          </div>
        </div>
      </section>

      <section
        className="wil-container wil-solutions"
        aria-labelledby="wil-solutions-heading"
      >
        <div className="wil-heading">
          <h2 id="wil-solutions-heading">
            Find the right solution
          </h2>
          <Link href="/services" className="wil-text-link">
            All solutions
          </Link>
        </div>

        <div className="wil-solutions-grid">
          {solutions.map((solution) => (
            <Link
              key={solution.name}
              href={solution.href}
              className="wil-solution-card"
            >
              <span
                className="wil-card-accent"
                aria-hidden="true"
              />
              <div>
                <h3>{solution.name} <span aria-hidden="true">→</span></h3>
                <p>{solution.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section
        className="wil-industries"
        aria-labelledby="wil-industries-heading"
      >
        <div className="wil-container wil-industries-layout">
          <h2 id="wil-industries-heading">
            Built for your industry.
          </h2>

          <div className="wil-industries-grid">
            {industries.map((industry) => (
              <Link
                key={industry.name}
                href={industry.href}
              >
                {industry.name} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WilPortfolio projects={projects.slice(0,6)} preview={preview} />

      <section className="wil-location">
        <div className="wil-container wil-location-layout">
          <h2>Find solutions near you.</h2>
          <p>
            We&apos;re based in <Link href="/locations/rwanda">Rwanda</Link> and work closely with businesses in <Link href="/locations/kigali">Kigali</Link>.
          </p>
        </div>
      </section>

      <section className="wil-contact">
        <div className="wil-container wil-contact-layout">
          <h2>Let&apos;s talk about your business.</h2>
          <Link href="/contact" className="wil-button wil-primary">
            Let&apos;s talk <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
