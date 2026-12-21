import Link from "next/link";
import type { LandingPage } from "@/lib/website/landing-pages";

export function LandingDirectory({
  title,
  description,
  group,
  pages,
}: {
  title: string;
  description: string;
  group: "industries" | "locations";
  pages: LandingPage[];
}) {
  return (
    <main className="wil-site wil-final-directory">
      <section className="wil-site-hero">
        <div className="wil-site-container wil-site-section">
          <nav aria-label="Breadcrumb" className="wil-site-breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">
              {group === "industries" ? "Industries" : "Locations"}
            </span>
          </nav>

          <h1>{title}</h1>
          <p className="wil-site-intro">{description}</p>
        </div>
      </section>

      <section className="wil-site-container wil-site-section">
        <h2>
          {group === "industries"
            ? "Find your industry"
            : "Find your location"}
        </h2>

        <div className="wil-final-directory-grid">
          {pages.map((page) => (
            <Link
              href={`/${group}/${page.slug}`}
              key={page.slug}
              className="wil-site-card wil-site-link-card"
            >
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
                alt=""
                width={640}
                height={360}
                loading="lazy"
              />
              <div className="wil-final-directory-copy">
                <h3>{page.title}</h3>
              <p>{page.description}</p>
              <span aria-hidden="true">→</span></div>
            </Link>
          ))}
        </div>
      </section>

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
