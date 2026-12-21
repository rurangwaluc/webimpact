import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wil-site">
      <section className="wil-site-hero">
        <div
          className="wil-site-container wil-site-section"
          style={{ minHeight: "55vh" }}
        >
          <p
            style={{
              color: "#d94f00",
              fontWeight: 800,
              marginBottom: 16,
            }}
          >
            404 — Page not found
          </p>

          <h1>We couldn't find that page.</h1>

          <p className="wil-site-intro">
            The page may have moved or is no longer available.
            Explore our solutions or return to the homepage.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <Link href="/" className="wil-site-button">
              Back to homepage
            </Link>

            <Link href="/services" className="wil-site-button">
              Explore solutions
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
