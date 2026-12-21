import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Globe,
  Layers3,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "About WebImpact Lab",
  description:
    "WebImpact Lab builds high-performance websites, business systems, dashboards, and SaaS platforms for serious businesses in Rwanda and East Africa.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | WebImpact Lab",
    description:
      "We build systems that help businesses grow with clarity, control, and confidence.",
    url: "https://www.webimpactlab.com/about",
    type: "website",
  },
};


import { getPublishedWorkProjects } from "@/lib/cms/work";
import { demoProjects } from "@/lib/website/demo-projects";
import { isLocalCmsPreview } from "@/lib/supabase/admin";

const expertise = [
  {
    title: "Digital Solutions",
    description: "Plan, design and build web and cloud solutions.",
    icon: Globe,
  },
  {
    title: "Systems & Integration",
    description: "Connect tools and data for smoother operations.",
    icon: Layers3,
  },
  {
    title: "Technology Advisory",
    description: "Practical guidance on technology, architecture and delivery.",
    icon: Target,
  },
];

const process = [
  ["Discover", "Understand your goals, users and constraints."],
  ["Plan", "Outline the right approach and prioritize work."],
  ["Build", "Design, develop and test with your team."],
  ["Improve", "Measure, learn and make practical enhancements."],
];

export default async function Page() {
  const preview = isLocalCmsPreview();
  const projects = (
    preview ? demoProjects() : await getPublishedWorkProjects()
  ).slice(0, 3);

  return (
    <main className="wil-site wil-about">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "About WebImpact Lab",
        url: "https://www.webimpactlab.com/about",
        mainEntity: {
          "@type": "Organization",
          name: "WebImpact Lab",
          areaServed: "Rwanda"
        }
      }} />

      <div className="wil-site-container">

        <section className="wil-about-hero">
          <div>
            <span className="wil-about-label">About WebImpact Lab</span>
            <h1>A technology consultancy for practical business impact</h1>
            <p>
              We partner with organizations in Rwanda and beyond
              to plan, build and improve digital solutions that
              solve real business challenges.
            </p>

            <Link href="/contact" className="wil-site-button">
              Let's talk
            </Link>
          </div>

          <img
            src="/hero-africa-team.webp"
            alt="Illustration of technology professionals collaborating"
            className="wil-about-photo"
            width={1200}
            height={900}
            fetchPriority="high"
          />
        </section>

        <section className="wil-about-section">
          <div className="wil-about-intro">
            <h2>Our expertise</h2>
            <p>
              A focused set of capabilities to help you turn
              ideas into reliable, useful solutions.
            </p>
          </div>

          <div className="wil-about-expertise">
            {expertise.map(item => (
              <article className="wil-about-card" key={item.title}>
                <item.icon size={26} strokeWidth={1.8} aria-hidden="true" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="wil-about-section">
          <div className="wil-about-intro">
            <h2>Our process</h2>
            <p>
              A simple, collaborative process that keeps work
              focused and transparent.
            </p>
          </div>

          <ol className="wil-about-process">
            {process.map(([title, description], index) => (
              <li className="wil-about-card" key={title}>
                <span className="wil-about-step">{index + 1}</span>
                {index < process.length - 1 && (
                  <span
                    className="wil-about-process-arrow"
                    aria-hidden="true"
                  >
                    <ArrowRight size={18} strokeWidth={1.8} />
                  </span>
                )}
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="wil-about-work">
          <div className="wil-about-work-heading">
            <div>
              <h2>Selected work</h2>
              <p>Explore examples of the solutions we build.</p>
            </div>
            <Link href="/work">View all work →</Link>
          </div>

          <div className="wil-about-projects">
            {projects.map(project => (
              <Link
                href={"/work/" + encodeURIComponent(project.slug)}
                key={project.id}
                className="wil-about-project"
              >
                {project.cover_image_url && (
                  <div className="wil-about-project-image">
                    <img
                      src={project.cover_image_url}
                      alt={project.title}
                      loading="lazy"
                      width={640}
                      height={400}
                    />
                    {preview && <span>Demo</span>}
                  </div>
                )}

                <div className="wil-about-project-copy">
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
