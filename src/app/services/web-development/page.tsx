import { ServicePage } from "@/components/website/service-page";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Layout,
  MousePointerClick,
  Rocket,
  Search,
  ShieldCheck,
} from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { RelatedSeoLinks } from "@/components/seo/related-seo-links";

export const metadata: Metadata = {
  title: "Web Development Company in Rwanda",
  description:
    "WebImpact Lab builds business websites that explain your offer, build trust, rank on Google, and turn visitors into real customers in Rwanda and East Africa.",
  alternates: {
    canonical: "/services/web-development",
  },
  openGraph: {
    title: "Web Development Company in Rwanda | WebImpact Lab",
    description:
      "Websites built to explain, rank, and convert. Not just design, but real business results.",
    url: "https://www.webimpactlab.com/services/web-development",
    type: "website",
  },
};

const problems = [
  "Your website looks okay, but it does not bring serious customers.",
  "Visitors land on your site and leave without taking action.",
  "Your offer is unclear, so people do not quickly understand why they should trust you.",
  "Your website does not show up when people search for your service on Google.",
];

const builds = [
  {
    icon: Layout,
    title: "Business websites",
    text: "Websites that clearly explain what you do, who it is for, and why people should choose your business.",
  },
  {
    icon: Search,
    title: "SEO-ready pages",
    text: "Pages structured around the words your customers search for, so your business can build long-term visibility.",
  },
  {
    icon: MousePointerClick,
    title: "Conversion-focused layouts",
    text: "Page sections designed to guide visitors toward calling, messaging, booking, buying, or requesting a quote.",
  },
  {
    icon: ShieldCheck,
    title: "Trust-building structure",
    text: "Clear messaging, proof, services, case studies, FAQs, and calls-to-action that make your business look serious.",
  },
];

const outcomes = [
  "More serious leads",
  "Clearer business positioning",
  "Better trust from visitors",
  "Higher inquiry rates",
  "Stronger Google visibility",
  "A website that supports sales",
];

const process = [
  [
    "01",
    "Clarify the offer",
    "We understand what you sell, who you serve, and why customers should choose you.",
  ],
  [
    "02",
    "Structure the pages",
    "We define the pages, sections, message, proof, and calls-to-action your website needs.",
  ],
  [
    "03",
    "Design for trust",
    "We create a clean, modern experience that feels serious on phone, tablet, and desktop.",
  ],
  [
    "04",
    "Build for speed and SEO",
    "We develop a fast, responsive website with strong page structure and search-friendly content.",
  ],
  [
    "05",
    "Improve after launch",
    "We refine the website based on goals, user behavior, search performance, and customer feedback.",
  ],
];

const relatedSeoPages = [
  {
    title: "Web Development Company in Kigali",
    href: "/web-development-company-kigali",
    description:
      "A focused page for businesses in Kigali that need a professional website built for trust and action.",
  },
  {
    title: "E-Commerce Website Development in Rwanda",
    href: "/ecommerce-website-development-rwanda",
    description:
      "For businesses that need clean product presentation, clear categories, and better online buying confidence.",
  },
];

export default function Page() {
 return <ServicePage title='Websites & e-commerce' heading='Make it easier for customers to find and trust your business.' description={String(metadata.description)} slug='web-development' image='/blog/software-development-rwanda.webp' problems={problems} builds={builds} outcomes={outcomes} process={process} related={relatedSeoPages} />;
}
