import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Code2,
  LayoutDashboard,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Software Development Services in Rwanda",
  description:
    "WebImpact Lab provides software development, web development, business systems, dashboards, SaaS platforms, and automation services for companies in Rwanda and East Africa.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Software Development Services in Rwanda | WebImpact Lab",
    description:
      "Websites, custom software, dashboards, SaaS platforms, and automation for businesses that need trust, control, visibility, and growth.",
    url: "https://www.webimpactlab.com/services",
    type: "website",
  },
};

const services = [
  {
    icon: Code2,
    title: "Software Development",
    href: "/services/software-development",
    keyword: "custom software development in Rwanda",
    description:
      "For businesses that are done running serious operations through Excel, WhatsApp, notebooks, and disconnected tools.",
    outcomes: ["Internal systems", "Customer portals", "Operations tools"],
  },
  {
    icon: Search,
    title: "Web Development",
    href: "/services/web-development",
    keyword: "web development company in Rwanda",
    description:
      "For companies whose website does not explain the offer, build trust, rank on Google, or turn visitors into leads.",
    outcomes: ["Business websites", "Landing pages", "SEO-ready pages"],
  },
  {
    icon: LayoutDashboard,
    title: "Dashboards & Systems",
    href: "/services/business-systems",
    keyword: "dashboard development services Rwanda",
    description:
      "For owners who cannot clearly see sales, cash, stock, customers, staff activity, or business performance.",
    outcomes: ["Sales dashboards", "Inventory tracking", "Cash reports"],
  },
  {
    icon: ShoppingBag,
    title: "SaaS Platforms",
    href: "/services/saas-development",
    keyword: "SaaS development Rwanda",
    description:
      "For founders and businesses turning repeatable workflows into scalable products, marketplaces, portals, or platforms.",
    outcomes: ["Marketplaces", "Subscriptions", "Payment workflows"],
  },
  {
    icon: Bot,
    title: "AI & Automation",
    href: "/services/ai-automation",
    keyword: "business automation Rwanda",
    description:
      "For teams wasting hours on repetitive work that software, AI workflows, and automation should already handle.",
    outcomes: ["AI assistants", "Smart alerts", "Workflow automation"],
  },
];

const leaks = [
  "Your website gets visitors, but does not create enough trust or leads.",
  "Your team wastes time repeating work software should handle.",
  "You cannot see sales, cash, stock, customers, or staff activity clearly.",
  "Your tools do not connect, so the business leaks money quietly.",
];

const seoClusters = [
  {
    title: "By service",
    items: [
      "software development company in Rwanda",
      "web development company in Rwanda",
      "dashboard development services Rwanda",
      "business automation Rwanda",
    ],
  },
  {
    title: "By location",
    items: [
      "software development company in Kigali",
      "web development company in Kigali",
      "custom software Rwanda",
      "SaaS development East Africa",
    ],
  },
  {
    title: "By industry",
    items: [
      "retail software Rwanda",
      "real estate platform Rwanda",
      "e-commerce website Rwanda",
      "business systems for SMEs",
    ],
  },
];


const approvedSolutions = [
  {
    icon: Code2,
    title: "Custom Software Development",
    description: "Tailored applications that fit your processes and objectives.",
    outcome: "Higher productivity and lower operational costs.",
    href: "/services/software-development"
  },
  {
    icon: LayoutDashboard,
    title: "Digital Platform Development",
    description: "Web and mobile platforms that deliver useful experiences at scale.",
    outcome: "More customers, stronger engagement and higher revenue.",
    href: "/services/saas-development"
  },
  {
    icon: ShoppingBag,
    title: "Data & Systems Integration",
    description: "Connect your tools, automate data flow and create reliable workflows.",
    outcome: "Faster decisions and connected business information.",
    href: "/services/business-systems"
  },
  {
    icon: Bot,
    title: "Automation & Technology Consulting",
    description: "Practical, business-focused guidance and workflow automation.",
    outcome: "Less repetitive work, reduced risk and faster results.",
    href: "/services/ai-automation"
  },
  {
    icon: Search,
    title: "Websites & E-commerce",
    description: "Professional websites and online commerce experiences.",
    outcome: "Better customer experiences and stronger online visibility.",
    href: "/services/web-development"
  }
];

export default function Page() {
  return (
    <main className="wil-site wil-final-solutions">
      <section className="wil-site-container wil-final-section">
        <header className="wil-final-heading">
          <h1>Our solutions</h1>
          <p>A focused set of technology services that help your business operate better, serve customers and grow with confidence.</p>
        </header>

        <div className="wil-final-solution-grid">
          {approvedSolutions.map(solution => (
            <Link
              href={solution.href}
              key={solution.href}
              className="wil-final-solution-card"
            >
              <solution.icon size={29} />
              <h2>{solution.title}</h2>
              <p>{solution.description}</p>
              <div className="wil-final-outcome">
                <span>Business outcome</span>
                <p>{solution.outcome}</p>
              </div>
              <ArrowRight size={20} className="wil-final-card-arrow" />
            </Link>
          ))}
        </div>
      </section>

      <section className="wil-site-cta">
        <div className="wil-site-container">
          <h2>Let's talk about your business.</h2>
          <Link href="/contact" className="wil-site-button">
            Let's talk →
          </Link>
        </div>
      </section>
    </main>
  );
}
