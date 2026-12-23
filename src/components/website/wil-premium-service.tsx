import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Activity,
  Bot,
  ChartNoAxesColumnIncreasing,
  CheckCircle2,
  Cloud,
  CreditCard,
  Database,
  FileText,
  Globe2,
  Headphones,
  Layers,
  LayoutDashboard,
  MessageSquare,
  Package,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Target,
  Users,
  Workflow,
} from "lucide-react";

import { JsonLd } from "@/components/seo/json-ld";
import { demoProjects } from "@/lib/website/demo-projects";
import { getPublishedWorkProjects } from "@/lib/cms/work";
import { isLocalCmsPreview } from "@/lib/supabase/admin";

import {
  serviceContent,
  type ServiceContent,
} from "@/lib/website/service-content";

const icons: Record<string, ReactNode> = {
  activity: <Activity />,
  bot: <Bot />,
  chart: <ChartNoAxesColumnIncreasing />,
  payment: <CreditCard />,
  database: <Database />,
  file: <FileText />,
  globe: <Globe2 />,
  support: <Headphones />,
  layers: <Layers />,
  layout: <LayoutDashboard />,
  message: <MessageSquare />,
  package: <Package />,
  search: <Search />,
  settings: <Settings />,
  shield: <ShieldCheck />,
  shopping: <ShoppingBag />,
  smartphone: <Smartphone />,
  target: <Target />,
  users: <Users />,
  workflow: <Workflow />,
};

export async function WilPremiumService({
  service,
}: {
  service: ServiceContent;
}) {
  const preview = isLocalCmsPreview();

  const availableProjects = preview
    ? demoProjects()
    : await getPublishedWorkProjects();

  const projects = availableProjects.filter(project =>
    service.projects.includes(project.slug)
  ).slice(0, 2);

  // Keep project evidence in the portfolio section rather than
  // repeating identical screenshots in the hero.
  // Branded artwork remains independent of demonstration content.

  const related = serviceContent
    .filter(item => item.slug !== service.slug)
    .slice(0, 3);

  return (
    <main className="wil-site wil-service-premium">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.description,
          url: "https://webimpact-peach.vercel.app/services/" + service.slug,
          areaServed: {
            "@type": "Country",
            name: "Rwanda",
          },
          provider: {
            "@type": "Organization",
            name: "WebImpact Lab",
          },
        }}
      />

      <section className="wil-sp-hero">
        <div className="wil-sp-container">
          <nav
            className="wil-sp-breadcrumb"
            aria-label="Breadcrumb"
          >
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/services">Solutions</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{service.title}</span>
          </nav>

          <div className="wil-sp-hero-grid">
            <div className="wil-sp-hero-copy">
              <span className="wil-sp-eyebrow">
                {service.title}
              </span>

              <h1>{service.heading}</h1>

              <p>{service.description}</p>

              <div className="wil-sp-actions">
                <Link
                  href="/contact"
                  className="wil-sp-button wil-sp-primary"
                >
                  Discuss your project
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>

                <Link
                  href="/work"
                  className="wil-sp-button wil-sp-secondary"
                >
                  Explore our work
                </Link>
              </div>
            </div>

            <div className="wil-sp-brand-art" aria-hidden="true">
              <i />
              <i />
              <i />
              <b />
              <b />
              <b />
            </div>
          </div>
        </div>
      </section>

      <section className="wil-sp-container wil-sp-section">
        <h2>What we build</h2>

        <div className="wil-sp-capabilities">
          {service.capabilities.map(capability => (
            <article
              key={capability.title}
              className="wil-sp-capability"
            >
              <span
                className="wil-sp-icon"
                aria-hidden="true"
              >
                {icons[capability.icon] ?? <Cloud />}
              </span>

              <div>
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wil-sp-goals">
        <div className="wil-sp-container wil-sp-section">
          <h2>Built around your business goals.</h2>

          <div className="wil-sp-goals-grid">
            {service.goals.map(goal => (
              <article key={goal.title} className="wil-sp-goal">
                <CheckCircle2
                  size={23}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />

                <div>
                  <h3>{goal.title}</h3>
                  <p>{goal.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wil-sp-container wil-sp-section">
        <h2>How we work</h2>

        <ol className="wil-sp-process">
          {service.process.map((step, index) => (
            <li key={step.title}>
              <span className="wil-sp-step">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      {projects.length > 0 && (
        <section className="wil-sp-container wil-sp-section wil-sp-work">
          <div className="wil-sp-section-heading">
            <h2>Explore our work</h2>

            <Link href="/work" className="wil-sp-text-link">
              View all work
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div
            className={`wil-sp-projects${
              projects.length === 1 ? " wil-sp-projects-single" : ""
            }`}
          >
            {projects.map(project => (
              <Link
                key={project.id}
                href={`/work/${project.slug}`}
                className="wil-sp-project"
              >
                {project.cover_image_url && (
                  <img
                    src={project.cover_image_url}
                    alt={`${project.title} interface preview`}
                    width={960}
                    height={600}
                    loading="lazy"
                  />
                )}

                <div className="wil-sp-project-copy">
                  <div>
                    <h3>
                      {project.title}
                      {preview && <small>Demo</small>}
                    </h3>

                    <p>{project.project_type}</p>
                  </div>

                  <ArrowRight size={19} aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="wil-sp-related">
        <div className="wil-sp-container wil-sp-section">
          <div className="wil-sp-section-heading">
            <h2>Related solutions</h2>

            <Link href="/services" className="wil-sp-text-link">
              All solutions
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="wil-sp-related-grid">
            {related.map(item => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
              >
                <span>{item.title}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wil-sp-cta">
        <div className="wil-sp-container wil-sp-cta-layout">
          <div>
            <h2>{service.cta}</h2>

            <p>
              Let&apos;s discuss your goals and identify the right approach
              for your business.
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
