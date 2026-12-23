import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import type { LandingPage } from "@/lib/website/landing-pages";

type Props = {
  page: LandingPage;
  group: "industries" | "locations";
  related: LandingPage[];
};

export function WebsiteLandingPage({
  page,
  group,
  related,
}: Props) {
  const base = "https://webimpact-peach.vercel.app";
  const url = `${base}/${group}/${page.slug}`;
  const label = group === "industries" ? "Industries" : "Locations";

  return (
    <main className="wil-site wil-final-landing">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: page.title,
          description: page.description,
          url,
          provider: {
            "@type": "Organization",
            name: "WebImpact Lab",
            url: base,
          },
          areaServed: {
            "@type": "Country",
            name: "Rwanda",
          },
        }}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: base,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: label,
              item: `${base}/${group}`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: page.title,
              item: url,
            },
          ],
        }}
      />

      <section className="wil-site-hero wil-final-detail-hero">
        <div className="wil-site-container">
          <nav aria-label="Breadcrumb" className="wil-site-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/${group}`}>{label}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{page.title}</span>
          </nav>

          <div className="wil-site-hero-grid">
            <div>
              <h1>{group === "locations"
      ? (page.slug === "kigali" ? "Kigali" : "Rwanda")
      : page.title.replace(/ Technology Solutions$/, "")}</h1>
              <p>{page.introduction}</p>
              {group === "industries" && (
                <ul className="wil-final-benefits">
                  {page.benefits.map(item => (
                    <li key={item.title}>{item.title}</li>
                  ))}
                </ul>
              )}
              <Link href="/contact" className="wil-site-button">
                Let's talk <span aria-hidden="true">→</span>
              </Link>
            </div>

            <img
              src={
                group === "locations"
                  ? "/hero-africa-team.webp"
                  : page.slug === "retail-wholesale" ||
                    page.slug === "distribution"
                    ? "/blog/business-systems.webp"
                    : page.slug === "media-publishing"
                      ? "/blog/software-development-rwanda.webp"
                      : "/process-workshop.webp"
              }
              className="wil-final-detail-photo"
              alt="Illustrative business technology photograph"
              width={1000}
              height={600}
            />
          </div>
        </div>
      </section>

      <section className="wil-site-container wil-site-section">
        <h2>How technology can help your business</h2>

        <div className="wil-site-grid">
          {page.benefits.map((item) => (
            <article className="wil-site-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wil-site-band">
        <div className="wil-site-container wil-site-section">
          <h2>Explore our solutions</h2>
          <div className="wil-site-grid">
            {page.services.map((service) => (
              <Link
                className="wil-site-card wil-site-link-card"
                href={service.href}
                key={service.href}
              >
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="wil-site-container wil-site-section">
          <h2>
            {group === "industries"
              ? "Other industries"
              : "Explore other locations"}
          </h2>

          <div className="wil-site-related">
            {related.map((item) => (
              <Link key={item.slug} href={`/${group}/${item.slug}`}>
                {item.title} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="wil-site-cta">
        <div className="wil-site-container">
          <h2>Let's talk about your business.</h2>
          <Link href="/contact" className="wil-site-button">
            Let's talk <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
