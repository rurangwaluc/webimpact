import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Contact WebImpact Lab",
  description:
    "Contact WebImpact Lab for websites, custom software, business systems, SaaS platforms, dashboards, and automation services in Rwanda and East Africa.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact WebImpact Lab | Software Development Company in Rwanda",
    description:
      "Start with a free audit for your website, software idea, dashboard, SaaS platform, or automation project.",
    url: "https://www.webimpactlab.com/contact",
    type: "website",
  },
};

const reasons = [
  "You need a website that brings serious leads.",
  "You need custom software or a business system.",
  "You need dashboards to see sales, cash, stock, or operations.",
  "You need automation to remove repetitive work.",
];

const contactOptions = [
  {
    icon: Mail,
    title: "Email",
    text: "hello@webimpactlab.com",
    href: "mailto:hello@webimpactlab.com",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    text: "Chat about your project",
    href:"https://wa.me/250785587830",
  },
  {
    icon: MapPin,
    title: "Location",
    text: "Kigali, Rwanda",
    href: "#",
  },
];


export default function ContactPage() {
  return (
    <main className="wil-contact-page">
      <div className="wil-contact-layout">
        <div className="wil-contact-intro">
          <span className="wil-contact-eyebrow">Contact</span>
          <h1>Let's build what's next together.</h1>
          <p>
            Have a project, question or idea? Get in touch with
            our team.
          </p>
        </div>

        <div className="wil-contact-panel">
          <ContactForm />
        </div>

        <aside className="wil-contact-location">
          <MapPin size={24} strokeWidth={1.8} className="wil-contact-pin" aria-hidden="true" />
          <div>
            <h2>Kigali, Rwanda</h2>
            <p>
              We're based in Kigali and work with organizations
              across Rwanda and beyond.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
