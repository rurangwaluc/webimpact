import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  ChartNoAxesColumnIncreasing,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  FileText,
  Globe2,
  LayoutDashboard,
  Newspaper,
  Package,
  Search,
  ShieldCheck,
  ShoppingBag,
  Store,
  Truck,
  Users,
  Warehouse,
  Workflow,
} from "lucide-react";

import { JsonLd } from "@/components/seo/json-ld";
import { demoProjects } from "@/lib/website/demo-projects";
import { getPublishedWorkProjects } from "@/lib/cms/work";
import { isLocalCmsPreview } from "@/lib/supabase/admin";
import { serviceContent } from "@/lib/website/service-content";

import {
  industries,
  type IndustryContent,
} from "@/lib/website/industry-content";

const relatedServiceDescriptions: Record<string, string> = {
  "software-development":
    "Custom applications that connect your operations and simplify everyday work.",
  "saas-development":
    "Digital platforms that help you deliver services and reach more customers.",
  "business-systems":
    "Connect your business systems, workflows and operational data.",
  "technology-consulting":
    "Practical guidance for making informed technology decisions.",
  "maintenance-support":
    "Ongoing support to keep your digital systems reliable and useful.",
  "web-development":
    "Professional websites and online stores built around customer needs.",
  "ai-automation":
    "Reduce repetitive tasks with practical automation and AI-assisted workflows.",
};

const icons: Record<string, ReactNode> = {
  store: <Store />,
  truck: <Truck />,
  warehouse: <Warehouse />,
  briefcase: <BriefcaseBusiness />,
  newspaper: <Newspaper />,
  package: <Package />,
  payment: <CreditCard />,
  shopping: <ShoppingBag />,
  users: <Users />,
  globe: <Globe2 />,
  chart: <ChartNoAxesColumnIncreasing />,
  workflow: <Workflow />,
  clipboard: <ClipboardList />,
  shield: <ShieldCheck />,
  file: <FileText />,
  layout: <LayoutDashboard />,
  search: <Search />,
};

export function IndustryIcon({ name }: { name: string }) {
  return (
    <span className="wil-sp-icon" aria-hidden="true">
      {icons[name] ?? <LayoutDashboard />}
    </span>
  );
}

export async function WilPremiumIndustry({
  industry,
}: {
  industry: IndustryContent;
}) {
  const preview = isLocalCmsPreview();

  const available = preview
    ? demoProjects()
    : await getPublishedWorkProjects();

  const projects = industry.projects
    .map(slug => available.find(project => project.slug === slug))
    .filter((project): project is NonNullable<typeof project> =>
      Boolean(project)
    )
    .slice(0, 2);


  const services = serviceContent.filter(service =>
    industry.services.includes(service.slug)
  );

  const relatedIndustries = industries.filter(item =>
    item.slug !== industry.slug
  );

  return (
    <main className="wil-site wil-service-premium wil-industry-premium">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `${industry.title} technology solutions`,
          description: industry.description,
          serviceType: `${industry.title} digital solutions`,
          url: `https://webimpact-peach.vercel.app/industries/${industry.slug}`,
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
            <Link href="/industries">Industries</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{industry.title}</span>
          </nav>

          <div className="wil-sp-hero-grid">
            <div className="wil-sp-hero-copy">
              <span className="wil-sp-eyebrow">
                {industry.title}
              </span>

              <h1>{industry.heading}</h1>

              <p>{industry.description}</p>

              <div className="wil-sp-actions">
                <Link
                  href="/contact"
                  className="wil-sp-button wil-sp-primary"
                >
                  Discuss your business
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
        <h2>Solutions for your business</h2>

        <div className="wil-sp-capabilities">
          {industry.capabilities.map(capability => (
            <article
              key={capability.title}
              className="wil-sp-capability"
            >
              <IndustryIcon name={capability.icon} />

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
          <h2>What technology can improve</h2>

          <div className="wil-sp-goals-grid">
            {industry.goals.map(goal => (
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
        <div className="wil-sp-section-heading">
          <h2>Relevant technology services</h2>

          <Link href="/services" className="wil-sp-text-link">
            All solutions
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <div className="wil-industry-services">
          {services.map(service => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="wil-industry-service-link"
            >
              <h3>{service.title}</h3>
              <p>
                {relatedServiceDescriptions[service.slug] ?? service.description}
              </p>
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
          ))}
        </div>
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

      <section className="wil-sp-container wil-sp-section wil-industry-process">
        <h2>How we work with your business</h2>

        <ol className="wil-sp-process">
          <li>
            <span className="wil-sp-step">01</span>
            <h3>Understand</h3>
            <p>
              Learn about your operations, people, challenges and business goals.
            </p>
          </li>

          <li>
            <span className="wil-sp-step">02</span>
            <h3>Design</h3>
            <p>
              Recommend a practical solution that fits your business requirements.
            </p>
          </li>

          <li>
            <span className="wil-sp-step">03</span>
            <h3>Implement</h3>
            <p>
              Build, configure and test the agreed solution with your team.
            </p>
          </li>

          <li>
            <span className="wil-sp-step">04</span>
            <h3>Improve</h3>
            <p>
              Support adoption and refine the solution as your business evolves.
            </p>
          </li>
        </ol>
      </section>

      <section className="wil-sp-related">
        <div className="wil-sp-container wil-sp-section">
          <div className="wil-sp-section-heading">
            <h2>Other industries</h2>

            <Link href="/industries" className="wil-sp-text-link">
              All industries
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div className="wil-sp-related-grid">
            {relatedIndustries.map(item => (
              <Link
                key={item.slug}
                href={`/industries/${item.slug}`}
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
            <h2>{industry.cta}</h2>

            <p>
              Let&apos;s discuss your operations and identify the right
              technology approach for your business.
            </p>
          </div>

          <Link
            href="/contact"
            className="wil-sp-button wil-sp-primary"
          >
            Discuss your business
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
