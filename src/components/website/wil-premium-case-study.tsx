import Link from "next/link";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Layers,
} from "lucide-react";

import { JsonLd } from "@/components/seo/json-ld";
import { demoProjects } from "@/lib/website/demo-projects";

import type { CaseStudyContent } from "@/lib/website/case-study-content";
import { serviceContent } from "@/lib/website/service-content";

import {
  WilCaseStudySections,
  WilPreviewLink,
} from "@/components/website/wil-case-study-sections";

type DemoProject = ReturnType<typeof demoProjects>[number];

export function WilPremiumCaseStudy({
  project,
  study,
}: {
  project: DemoProject;
  study: CaseStudyContent;
}) {
  const image = project.cover_image_url;

  const allProjects = demoProjects();

  const related = study.relatedProjects
    .map(slug => allProjects.find(item => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const services = serviceContent.filter(item =>
    study.serviceSlugs.includes(item.slug)
  );

  return (
    <main className="wil-site wil-service-premium wil-case-study">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: study.title,
          description: study.introduction,
          genre: "Demonstration concept",
          creator: {
            "@type": "Organization",
            name: "WebImpact Lab",
          },
          url: `https://www.webimpactlab.com/work/${study.slug}`,
        }}
      />

      <section className="wil-sp-hero wil-cs-hero">
        <div className="wil-sp-container">
          <nav
            className="wil-sp-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/work">Our work</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{study.title}</span>
          </nav>

          <div className="wil-cs-hero-grid">
            <div className="wil-cs-hero-copy">
              <div className="wil-cs-labels">
                <span className="wil-sp-eyebrow">Case study</span>
                <span className="wil-cs-demo">Demo concept</span>
              </div>

              <h1>{study.title}</h1>

              <p className="wil-cs-introduction">
                {study.introduction}
              </p>

              <div className="wil-cs-actions">
                {image && <WilPreviewLink src={image} />}

                <Link
                  href="/contact"
                  className="wil-sp-button wil-sp-secondary"
                >
                  Discuss a similar project
                </Link>
              </div>
            </div>

            {image && (
              <figure className="wil-cs-hero-image">
                <img
                  src={image}
                  alt={`${study.title} demonstration interface`}
                  width={1280}
                  height={800}
                  fetchPriority="high"
                />
              </figure>
            )}
          </div>

          <dl className="wil-cs-facts">
            <div>
              <dt>Project type</dt>
              <dd>{study.category}</dd>
            </div>

            <div>
              <dt>Industry</dt>
              <dd>{study.industry}</dd>
            </div>

            <div>
              <dt>Project status</dt>
              <dd>Demonstration concept</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="wil-sp-container wil-sp-section wil-cs-analysis">
        <WilCaseStudySections
          challenge={study.challenge}
          solution={study.solution}
          outcome={study.outcome}
        />
      </section>

      <section className="wil-sp-container wil-sp-section wil-cs-capabilities">
        <h2>Key capabilities</h2>

        <div className="wil-sp-capabilities">
          {study.capabilities.map(capability => (
            <article
              className="wil-sp-capability"
              key={capability.title}
            >
              <span className="wil-sp-icon" aria-hidden="true">
                <CheckCircle2 />
              </span>

              <div>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wil-sp-related">
        <div className="wil-sp-container wil-sp-section">
          <div className="wil-sp-section-heading">
            <h2>Relevant technology services</h2>

            <Link href="/services" className="wil-sp-text-link">
              All solutions
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="wil-cs-services">
            {services.map(service => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
              >
                <Layers size={22} aria-hidden="true" />

                <span>{service.title}</span>

                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="wil-sp-container wil-sp-section">
          <div className="wil-sp-section-heading">
            <h2>Related projects</h2>

            <Link href="/work" className="wil-sp-text-link">
              View all work
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="wil-sp-projects">
            {related.map(item => (
              <Link
                href={`/work/${item.slug}`}
                key={item.id}
                className="wil-sp-project"
              >
                {item.cover_image_url && (
                  <img
                    src={item.cover_image_url}
                    alt={`${item.title} demonstration interface`}
                    width={960}
                    height={600}
                    loading="lazy"
                  />
                )}

                <div className="wil-sp-project-copy">
                  <div>
                    <h3>
                      {item.title}
                      <small>Demo</small>
                    </h3>
                    <p>{item.project_type}</p>
                  </div>

                  <ArrowRight size={19} aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>

          <Link className="wil-cs-back" href="/work">
            <ArrowLeft size={17} aria-hidden="true" />
            Back to all projects
          </Link>
        </section>
      )}

      <section className="wil-sp-cta">
        <div className="wil-sp-container wil-sp-cta-layout">
          <div>
            <h2>Have a similar project in mind?</h2>

            <p>
              Let&apos;s discuss your business goals and the right
              approach for your project.
            </p>
          </div>

          <Link
            href="/contact"
            className="wil-sp-button wil-sp-primary"
          >
            Discuss your project
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
