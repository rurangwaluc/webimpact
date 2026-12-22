import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Target,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";

import type { WorkProject } from "@/lib/cms/work";
import type { CaseStudyContent } from "@/lib/website/case-study-content";
import { demoProjects } from "@/lib/website/demo-projects";

const serviceNames: Record<string, string> = {
  "software-development": "Custom Software Development",
  "saas-development": "Digital Platform Development",
  "business-systems": "Business Systems",
  "technology-consulting": "Technology Consulting",
  "maintenance-support": "Maintenance & Support",
  "web-development": "Websites & E-commerce",
  "ai-automation": "Automation & AI",
};

function safeExternalUrl(value?: string | null) {
  if (!value) return null;

  try {
    const url = new URL(value);

    return ["http:", "https:"].includes(url.protocol)
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function projectName(title: string) {
  const separator = title.indexOf(":");

  return separator > 0
    ? title.slice(0, separator).trim()
    : title;
}


function extractCapabilities(content: string) {
  const lines = content.split(/\r?\n/);
  const heading = lines.findIndex(line =>
    /^\s*(?:key features|key capabilities|features|core features)\s*:\s*$/i.test(line)
  );

  if (heading < 0) {
    return { content, capabilities: [] as string[] };
  }

  const capabilities: string[] = [];
  let end = heading + 1;

  while (end < lines.length) {
    const line = lines[end].trim();

    if (!line) {
      end++;
      continue;
    }

    const item = line.match(/^(?:[-*•]|\d+[.)])\s+(.+)$/);

    if (!item) break;

    capabilities.push(item[1].trim());
    end++;
  }

  if (!capabilities.length) {
    return { content, capabilities };
  }

  return {
    content: [
      ...lines.slice(0, heading),
      ...lines.slice(end),
    ].join("\n").trim(),
    capabilities,
  };
}

function CaseText({ content }: { content: string }) {
  return (
    <div className="wil08-case-prose">
      {content.trim().split(/\n\s*\n/).filter(Boolean).map((block, index) => (
        <p key={index}>{block}</p>
      ))}
    </div>
  );
}

export function WilPremiumCaseStudy({
  project,
  study,
  publishedProjects = [],
  isDemo = project.slug.startsWith("demo-"),
}: {
  project: WorkProject;
  study: CaseStudyContent;
  publishedProjects?: WorkProject[];
  isDemo?: boolean;
}) {
  const collection = isDemo ? demoProjects() : publishedProjects;

  const related = study.relatedProjects
    .map(slug => collection.find(item => item.slug === slug))
    .filter((item): item is WorkProject => Boolean(item))
    .filter(item => item.slug !== project.slug)
    .slice(0, 2);

  const liveUrl = safeExternalUrl(project.live_url);
  const imageUrl = project.cover_image_url;


  const extracted = extractCapabilities(study.solution || "");

  const capabilities = [
    ...study.capabilities,
    ...extracted.capabilities
      .filter(title => !study.capabilities.some(
        item => item.title.trim().toLowerCase() === title.toLowerCase()
      ))
      .map(title => ({ title, description: "" })),
  ];

  const sections = [
    {
      title: "The problem",
      icon: Target,
      content: study.challenge,
    },
    {
      title: "The solution",
      icon: Layers,
      content: extracted.content,
    },
    {
      title: isDemo ? "Intended outcomes" : "The outcome",
      icon: ChartNoAxesColumnIncreasing,
      content: study.outcome,
    },
  ].filter(section => section.content?.trim());

  return (
    <main className="wil-site wil08-case">
      <section className="wil08-hero">
        <div className="wil-site-container">
          <nav className="wil08-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/work">Our work</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{study.title}</span>
          </nav>

          <div className={`wil08-hero-grid ${imageUrl ? "" : "wil08-no-image"}`}>
            <div className="wil08-intro">
              <div className="wil08-eyebrow">
                Case study
                {isDemo && <span className="wil08-demo">Demo concept</span>}
              </div>

              <h1>{study.title}</h1>

              {study.introduction && (
                <p className="wil08-introduction">{study.introduction}</p>
              )}

              <div className="wil08-actions">
                {liveUrl && !isDemo && (
                  <a
                    className="wil08-primary"
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit website <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                )}

                {isDemo && imageUrl && (
                  <a
                    className="wil08-primary"
                    href={imageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View design preview
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                )}

                <Link className="wil08-secondary" href="/contact">
                  Discuss a similar project
                </Link>
              </div>
            </div>

            {imageUrl && (
              <figure className="wil08-figure">
                <a
                  href={imageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wil08-image-frame"
                  aria-label={`View full screenshot of ${study.title}`}
                >
                  <img
                    src={imageUrl}
                    alt={`${study.title} project interface`}
                    width={1200}
                    height={750}
                    fetchPriority="high"
                  />
                </a>

                <figcaption>
                  <a
                    href={imageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View full screenshot
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </figcaption>
              </figure>
            )}
          </div>

          <dl className="wil08-project-info">
            <div>
              <dt>Project type</dt>
              <dd>{study.category}</dd>
            </div>

            {study.industry && (
              <div>
                <dt>Industry</dt>
                <dd>{study.industry}</dd>
              </div>
            )}

            {isDemo && (
              <div>
                <dt>Project status</dt>
                <dd>Demonstration concept</dd>
              </div>
            )}

            {!isDemo && liveUrl && (
              <div>
                <dt>Website</dt>
                <dd>
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {new URL(liveUrl).hostname}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </section>

      {sections.length > 0 && (
        <section className="wil-site-container wil08-section">
          <h2>Project overview</h2>


          <div className="wil08b-editorial">
            {sections.map(({ title, content, icon: Icon }) => (
              <article className="wil08b-editorial-row" key={title}>
                <header className="wil08b-editorial-heading">
                  <span className="wil08b-editorial-icon">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3>{title}</h3>
                </header>

                <div className="wil08b-editorial-content">
                  <CaseText content={content} />
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {capabilities.length > 0 && (
        <section className="wil-site-container wil08-section">
          <h2>Key capabilities</h2>

          <div className="wil08-capabilities">
            {capabilities.map((item, index) => (
              <article className="wil08-panel wil08-capability" key={`${item.title}-${index}`}>
                <CheckCircle2 size={20} aria-hidden="true" />
                <div>
                  <h3>{item.title}</h3>
                  {item.description && <p>{item.description}</p>}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {study.serviceSlugs.length > 0 && (
        <section className="wil08-related-services">
          <div className="wil-site-container wil08-section">
            <div className="wil08-heading">
              <h2>Relevant technology services</h2>
              <Link href="/services">All solutions <ArrowRight size={16} /></Link>
            </div>

            <div className="wil08-service-grid">
              {study.serviceSlugs.map(slug => (
                <Link className="wil08-service-link" href={`/services/${slug}`} key={slug}>
                  <Layers size={19} aria-hidden="true" />
                  <span>{serviceNames[slug] || slug.replaceAll("-", " ")}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="wil-site-container wil08-section">
        {related.length > 0 && (
          <>
            <div className="wil08-heading">
              <h2>Related projects</h2>
              <Link href="/work">View all work <ArrowRight size={16} /></Link>
            </div>

            <div className="wil08-related-grid">
              {related.map(item => (
                <Link
                  key={item.slug}
                  href={`/work/${encodeURIComponent(item.slug)}`}
                  className="wil08-related-card"
                >
                  {item.cover_image_url && (
                    <div className="wil08-related-image">
                      <img
                        src={item.cover_image_url}
                        alt={`${projectName(item.title)} project preview`}
                        width={640}
                        height={400}
                        loading="lazy"
                      />
                    </div>
                  )}

                  <div className="wil08-related-copy wil08b-related-copy">
                    <div>
                      <h3>
                        {projectName(item.title)}
                        {isDemo && <small className="wil08-demo">Demo</small>}
                      </h3>
                      <p>{item.project_type}</p>
                    </div>
                    <ArrowRight size={18} aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}

        <Link href="/work" className="wil08-back">
          <ArrowLeft size={17} aria-hidden="true" />
          Back to all projects
        </Link>
      </section>

      <section className="wil08-cta">
        <div className="wil-site-container wil08-cta-layout">
          <div>
            <h2>Have a similar project in mind?</h2>
            <p>Let's discuss your business goals and the right approach for your project.</p>
          </div>

          <Link href="/contact" className="wil08-primary">
            Discuss your project <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
