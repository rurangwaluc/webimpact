import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { locationContent } from "@/lib/website/location-content";

export const metadata: Metadata = {
  title: "Technology solutions in Kigali and Rwanda",
  description:
    "Explore WebImpact Lab's technology services for businesses in Kigali and across Rwanda, including software, websites, digital platforms and business systems.",
  alternates: {
    canonical: "/locations",
  },
  openGraph: {
    title: "Locations | WebImpact Lab",
    description:
      "Based in Kigali, working with businesses across Rwanda.",
    url: "https://webimpact-peach.vercel.app/locations",
    type: "website",
  },
};

export default function LocationsPage() {
  return (
    <main className="wil-site wil-location-premium">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "WebImpact Lab service locations",
        url: "https://webimpact-peach.vercel.app/locations",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: Object.entries(locationContent).map(
            ([slug, location], index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: location.name,
              url: `https://webimpact-peach.vercel.app/locations/${slug}`,
            })
          ),
        },
      }} />

      <section className="wil-g-hero">
        <div className="wil-site-container">
          <nav className="wil-g-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Locations</span>
          </nav>

          <div className="wil-g-directory-hero">
            <h1>Based in Kigali. Working across Rwanda.</h1>
            <p>
              We help businesses find practical technology solutions
              that fit their operations, customers and goals.
            </p>
          </div>
        </div>
      </section>

      <section className="wil-g-section">
        <div className="wil-site-container">
          <h2>Where we work</h2>

          <div className="wil-g-directory-grid">
            {Object.entries(locationContent).map(([slug, location]) => (
              <Link
                href={`/locations/${slug}`}
                key={slug}
                className="wil-g-directory-card"
              >
                <MapPin size={28} aria-hidden="true" />

                <div>
                  <h2>{location.name}</h2>
                  <p>{location.description}</p>

                  <span>
                    Explore solutions
                    <ArrowRight size={17} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wil-g-cta">
        <div className="wil-site-container">
          <div>
            <h2>Technology around your business.</h2>
            <p>Tell us where you work and what you want to achieve.</p>
          </div>

          <Link href="/contact" className="wil-g-primary">
            Discuss your project <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
