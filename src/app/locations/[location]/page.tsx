import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  MapPin,
  Layers3,
  Globe,
  Workflow,
  ChevronDown,
} from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import {
  locationContent,
  locationServices,
  isLocationSlug,
} from "@/lib/website/location-content";

type Props = {
  params: Promise<{ location: string }>;
};

const siteUrl = "https://webimpact-peach.vercel.app";

export function generateStaticParams() {
  return Object.keys(locationContent).map(location => ({ location }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { location } = await params;

  if (!isLocationSlug(location)) {
    return {
      title: "Location not found",
      robots: { index: false, follow: false },
    };
  }

  const item = locationContent[location];

  return {
    title: item.title,
    description: item.description,
    alternates: {
      canonical: `/locations/${location}`,
    },
    openGraph: {
      title: `${item.title} | WebImpact Lab`,
      description: item.description,
      url: `${siteUrl}/locations/${location}`,
      type: "website",
    },
  };
}

export default async function LocationPage({ params }: Props) {
  const { location } = await params;

  if (!isLocationSlug(location)) notFound();

  const item = locationContent[location];
  const icons = [Layers3, Globe, Workflow];
  const other = locationContent[item.other];

  return (
    <main className="wil-site wil-location-premium">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: item.title,
        description: item.description,
        url: `${siteUrl}/locations/${location}`,
        about: {
          "@type": "Service",
          name: "Business technology solutions",
          provider: {
            "@type": "Organization",
            name: "WebImpact Lab",
            url: siteUrl,
          },
          areaServed: {
            "@type": location === "kigali" ? "City" : "Country",
            name: item.name,
          },
        },
      }} />

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Locations",
            item: `${siteUrl}/locations`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: item.name,
            item: `${siteUrl}/locations/${location}`,
          },
        ],
      }} />

      <section className="wil-g-hero">
        <div className="wil-site-container">
          <nav className="wil-g-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/locations">Locations</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{item.name}</span>
          </nav>

          <div className="wil-g-hero-grid">
            <div>
              <span className="wil-g-location-label">
                <MapPin size={16} aria-hidden="true" />
                {location === "kigali" ? "Kigali, Rwanda" : "Rwanda"}
              </span>

              <h1>{item.heading}</h1>
              <p>{item.description}</p>

              <div className="wil-g-actions">
                <Link href="/contact" className="wil-g-primary">
                  Discuss your business
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>

                <Link href="/work" className="wil-g-secondary">
                  Explore our work
                </Link>
              </div>
            </div>

            <img
              src="/hero-africa-team.webp"
              alt="Technology professionals collaborating"
              width={1200}
              height={900}
              fetchPriority="high"
              className="wil-g-hero-image"
            />
          </div>
        </div>
      </section>

      <section className="wil-g-section">
        <div className="wil-site-container">
          <div className="wil-g-section-heading">
            <h2>Technology built around your business.</h2>
            <p>{item.context}</p>
          </div>

          <div className="wil-g-grid">
            {item.needs.map((need, index) => {
              const Icon = icons[index];

              return (
                <article className="wil-g-card" key={need.title}>
                  <Icon size={24} aria-hidden="true" />
                  <div>
                    <h3>{need.title}</h3>
                    <p>{need.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="wil-g-section wil-g-soft">
        <div className="wil-site-container">
          <div className="wil-g-heading-row">
            <h2>Explore our technology solutions</h2>
            <Link href="/services">
              All solutions <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="wil-g-grid">
            {locationServices.map(service => (
              <Link
                href={`/services/${service.slug}`}
                className="wil-g-service"
                key={service.slug}
              >
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>

                <ArrowRight size={20} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wil-g-section">
        <div className="wil-site-container wil-g-faq-grid">
          <div>
            <h2>Working with WebImpact Lab</h2>
            <p>Answers to common questions about working together.</p>
          </div>

          <div className="wil-g-faq-list">
            {item.questions.map(question => (
              <details key={question.question}>
                <summary>
                  {question.question}
                  <ChevronDown size={18} aria-hidden="true" />
                </summary>
                <p>{question.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="wil-g-section wil-g-soft">
        <div className="wil-site-container">
          <div className="wil-g-heading-row">
            <h2>Our service locations</h2>
            <Link href="/locations">
              All locations <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <Link
            href={`/locations/${item.other}`}
            className="wil-g-other-location"
          >
            <MapPin size={25} aria-hidden="true" />
            <div>
              <h3>{other.name}</h3>
              <p>{other.title}</p>
            </div>
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="wil-g-cta">
        <div className="wil-site-container">
          <div>
            <h2>Let's discuss your business needs.</h2>
            <p>Find a practical technology approach for your business.</p>
          </div>
          <Link href="/contact" className="wil-g-primary">
            Let's talk <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
