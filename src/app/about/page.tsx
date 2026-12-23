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
    "WebImpact Lab is a technology consultancy in Kigali, Rwanda, helping businesses improve operations, customer experiences and digital capabilities through practical technology solutions.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | WebImpact Lab",
    description:
      "Learn how WebImpact Lab helps businesses plan, build and improve technology around their operational needs and growth goals.",
    url: "https://webimpact-peach.vercel.app/about",
    type: "website",
  },
};


import { getPublishedWorkProjects } from "@/lib/cms/work";
import { demoProjects } from "@/lib/website/demo-projects";
import { isLocalCmsPreview } from "@/lib/supabase/admin";

const expertise = [
  {
    title: "Digital solutions",
    description: "Build websites, digital platforms and custom software around the way your business works.",
    icon: Globe,
  },
  {
    title: "Systems & integration",
    description: "Connect business tools, organize information and reduce repetitive operational work.",
    icon: Layers3,
  },
  {
    title: "Technology consulting",
    description: "Make informed technology decisions with practical guidance on priorities, architecture and implementation.",
    icon: Target,
  },
];

const process = [
  ["Understand", "Learn how your business works, identify challenges and define the outcomes that matter."],
  ["Plan", "Agree on a practical approach, priorities and a clear delivery scope."],
  ["Build", "Design, develop and test the solution with feedback from your team."],
  ["Improve", "Support adoption, review performance and refine the solution as your business evolves."],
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
        url: "https://webimpact-peach.vercel.app/about",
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
            <h1>Technology with a clear business purpose.</h1>
            <p>
              We help businesses and organizations in Rwanda and beyond
              use technology to improve everyday operations,
              serve customers better and build for sustainable growth.
            </p>

            <div className="wil-e-actions">
              <Link href="/contact" className="wil-e-primary">
                Discuss your business <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/services" className="wil-e-secondary">
                Explore our solutions
              </Link>
            </div>
          </div>

          <img
            src="/hero-africa-team.webp"
            alt="Technology professionals collaborating around laptops"
            className="wil-about-photo"
            width={1200}
            height={900}
            fetchPriority="high"
          />
        </section>

        <section className="wil-e-values" aria-labelledby="wil-about-principles">
          <h2 id="wil-about-principles">Built around your business.</h2>
          <div className="wil-e-value-grid">
            <article>
              <Target size={22} aria-hidden="true" />
              <div>
                <h3>Business value first</h3>
                <p>Start with the problem to solve, not the technology to sell.</p>
              </div>
            </article>
            <article>
              <Layers3 size={22} aria-hidden="true" />
              <div>
                <h3>Practical solutions</h3>
                <p>Choose an approach that fits your operations, people and priorities.</p>
              </div>
            </article>
            <article>
              <ShieldCheck size={22} aria-hidden="true" />
              <div>
                <h3>Long-term thinking</h3>
                <p>Design for maintainability, reliability and changing business needs.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="wil-about-section">
          <div className="wil-about-intro">
            <h2>Our expertise</h2>
            <p>
              Focused capabilities that connect technology to meaningful business needs.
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
              A collaborative delivery process with clear priorities and practical decisions at every stage.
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
              <p>Explore selected examples of our technology capabilities.</p>
            </div>
            <Link href="/work">View all work →</Link>
          </div>

          {projects.length === 0 && (
            <p className="wil-e-empty">
              Explore our solutions to learn how we can support your business.
              <Link href="/services"> View solutions</Link>
            </p>
          )}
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

        <section className="wil-e-about-location">
          <div>
            <h2>Based in Kigali. Built for your business.</h2>
            <p>Working with organizations in Rwanda and beyond.</p>
          </div>
          <Link href="/locations/kigali">
            Technology solutions in Kigali <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </section>
      </div>
      <section className="wil-e-consultation">
        <div className="wil-site-container">
          <div>
            <h2>Let's discuss what your business needs.</h2>
            <p>Start with your goals. We'll explore the right technology approach together.</p>
          </div>
          <Link href="/contact" className="wil-e-primary">
            Let's talk <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
