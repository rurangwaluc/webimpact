import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Mail,
  MapPin,
  MessageCircle,
  MessagesSquare,
  ClipboardList,
  Compass,
} from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Contact WebImpact Lab",
  description:
    "Discuss your technology needs with WebImpact Lab in Kigali, Rwanda. Contact us about custom software, business systems, digital platforms, websites, automation and technology consulting.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact WebImpact Lab | Technology Consultancy in Rwanda",
    description:
      "Tell us about your business needs and explore the right technology approach with WebImpact Lab.",
    url: "https://webimpact-peach.vercel.app/contact",
    type: "website",
  },
};

const contactOptions = [
  {
    icon: Mail,
    title: "Email",
    text: "webimpactlab@gmail.com",
    href: "mailto:webimpactlab@gmail.com",
    external: false,
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    text: "Start a conversation",
    href: "https://wa.me/250785587830",
    external: true,
  },
  {
    icon: MapPin,
    title: "Location",
    text: "Kigali, Rwanda",
    href: "/locations/kigali",
    external: false,
  },
];

const nextSteps = [
  {
    icon: MessagesSquare,
    title: "Understand your needs",
    description:
      "We learn about your business, current challenges and goals.",
  },
  {
    icon: Compass,
    title: "Explore the right approach",
    description:
      "We discuss suitable solutions and practical possibilities.",
  },
  {
    icon: ClipboardList,
    title: "Agree on the next steps",
    description:
      "We clarify the priorities, scope and proposed way forward.",
  },
];

export default function ContactPage() {
  return (
    <main className="wil-site wil-contact-premium">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact WebImpact Lab",
          url: "https://webimpact-peach.vercel.app/contact",
          mainEntity: {
            "@type": "Organization",
            name: "WebImpact Lab",
            url: "https://webimpact-peach.vercel.app",
            email: "webimpactlab@gmail.com",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Kigali",
              addressCountry: "RW",
            },
            areaServed: "Rwanda",
          },
        }}
      />

      <section className="wil-e-contact-hero">
        <div className="wil-site-container">
          <nav className="wil-e-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Contact</span>
          </nav>

          <div className="wil-e-contact-hero-inner">
            <div>
              <span className="wil-e-eyebrow">Contact WebImpact Lab</span>
              <h1>Let's talk about your business.</h1>
              <p>
                Whether you have a specific project in mind or need help
                identifying the right technology solution, we're ready
                to have a conversation.
              </p>
            </div>

            <div className="wil-e-contact-mark" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </section>

      <section className="wil-e-contact-content">
        <div className="wil-site-container wil-e-contact-grid">
          <section className="wil-e-form-panel" aria-labelledby="wil-contact-heading">
            <header className="wil-e-form-heading">
              <h2 id="wil-contact-heading">Tell us what you need</h2>
              <p>
                Share a few details about your business and what you'd like
                to achieve. Fields marked * are required.
              </p>
            </header>

            <ContactForm />
          </section>

          <aside className="wil-e-contact-aside" aria-labelledby="wil-direct-contact">
            <div>
              <h2 id="wil-direct-contact">Get in touch</h2>
              <p>Choose the contact method that works best for you.</p>
            </div>

            <div className="wil-e-contact-methods">
              {contactOptions.map(({ icon: Icon, ...item }) => (
                <a
                  key={item.title}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="wil-e-contact-method"
                >
                  <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  <span>
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                  </span>
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              ))}
            </div>

            <section className="wil-e-contact-context">
              <h3>Not sure where to start?</h3>
              <p>
                You don't need to have a complete project brief.
                Tell us about the problem you want to solve.
              </p>
              <Link href="/services">
                Explore our solutions
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </section>
          </aside>
        </div>
      </section>

      <section className="wil-e-next-steps">
        <div className="wil-site-container">
          <h2>What happens next?</h2>
          <div className="wil-e-next-grid">
            {nextSteps.map(({ icon: Icon, ...step }) => (
              <article key={step.title}>
                <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
