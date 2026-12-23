import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Layers,
  Cloud,
  ChartNoAxesColumnIncreasing,
  ShieldCheck,
} from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Software Development Services in Rwanda",
  description:
    "WebImpact Lab provides software development, web development, business systems, dashboards, SaaS platforms, and automation services for companies in Rwanda and East Africa.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Software Development Services in Rwanda | WebImpact Lab",
    description:
      "Websites, custom software, dashboards, SaaS platforms, and automation for businesses that need trust, control, visibility, and growth.",
    url: "https://webimpact-peach.vercel.app/services",
    type: "website",
  },
};

const approvedSolutions = [
  {
    icon: Code2,
    title: "Custom Software Development",
    description: "Tailored applications that fit your processes and objectives.",
    outcome: "Higher productivity and lower operational costs.",
    href: "/services/software-development",
  },
  {
    icon: Layers,
    title: "Digital Platform Development",
    description: "Web and mobile platforms that deliver great user experiences at scale.",
    outcome: "More customers, stronger engagement and higher revenue.",
    href: "/services/saas-development",
  },
  {
    icon: Cloud,
    title: "Data & Systems Integration",
    description: "Connect your tools, data and operations into one reliable workflow.",
    outcome: "Faster decisions and a single source of truth.",
    href: "/services/business-systems",
  },
  {
    icon: ChartNoAxesColumnIncreasing,
    title: "Technology Consulting",
    description: "Practical, business-focused guidance from strategy to delivery.",
    outcome: "Clearer direction, reduced risk and faster results.",
    href: "/services/technology-consulting",
  },
  {
    icon: ShieldCheck,
    title: "Maintenance & Ongoing Support",
    description: "Keep your systems secure, reliable and performing at their best.",
    outcome: "Minimal downtime and long-term business continuity.",
    href: "/services/maintenance-support",
  },
];

export default function Page() {
  return (
    <main className="wil-site wil-final-solutions">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Our solutions",
          itemListElement: approvedSolutions.map((solution, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: solution.title,
            url: "https://webimpact-peach.vercel.app" + solution.href,
          })),
        }}
      />

      <section
        className="wil-site-container wil-final-section"
        aria-labelledby="solutions-heading"
      >
        <header className="wil-final-heading">
          <h1 id="solutions-heading">Our solutions</h1>
          <p>
            A focused set of technology services that help your business
            operate better, serve customers and grow with confidence.
          </p>
        </header>

        <div className="wil-final-solution-grid">
          {approvedSolutions.map(solution => (
            <Link
              href={solution.href}
              key={solution.href}
              className="wil-final-solution-card"
            >
              <solution.icon
                size={28}
                strokeWidth={1.8}
                aria-hidden="true"
              />

              <h2>{solution.title}</h2>

              <p className="wil-solution-description">
                {solution.description}
              </p>

              <div className="wil-final-outcome">
                <span>Business outcome</span>
                <p>{solution.outcome}</p>
              </div>

              <ArrowRight
                size={19}
                strokeWidth={1.8}
                className="wil-final-card-arrow"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>

      <section className="wil-site-cta">
        <div className="wil-site-container">
          <h2>Let&apos;s talk about your business.</h2>
          <Link href="/contact" className="wil-site-button">
            Let&apos;s talk →
          </Link>
        </div>
      </section>
    </main>
  );
}
