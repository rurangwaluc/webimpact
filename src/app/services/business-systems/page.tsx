import { ServicePage } from "@/components/website/service-page";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  CreditCard,
  PackageSearch,
  Rocket,
  UsersRound,
} from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { RelatedSeoLinks } from "@/components/seo/related-seo-links";

export const metadata: Metadata = {
  title: "Business Systems & Dashboard Development in Rwanda",
  description:
    "WebImpact Lab builds business systems, dashboards, inventory tools, cash tracking systems, and operational software for companies in Rwanda and East Africa.",
  alternates: {
    canonical: "/services/business-systems",
  },
  openGraph: {
    title: "Business Systems & Dashboard Development in Rwanda | WebImpact Lab",
    description:
      "Business systems and dashboards for owners who need visibility, control, reporting, and better daily operations.",
    url: "https://www.webimpactlab.com/services/business-systems",
    type: "website",
  },
};

const problems = [
  "You cannot clearly see sales, cash, stock, customers, or staff activity.",
  "Your team uses Excel, notebooks, WhatsApp, and scattered reports to run the business.",
  "Small mistakes become expensive because nobody sees them early enough.",
  "You depend on people’s memory instead of a system that records what happened.",
];

const builds = [
  {
    icon: BarChart3,
    title: "Owner dashboards",
    text: "Clear dashboards that help owners see sales, stock, cash, customers, staff activity, and business performance faster.",
  },
  {
    icon: PackageSearch,
    title: "Inventory systems",
    text: "Stock tracking tools that make product movement, adjustments, purchases, and availability easier to control.",
  },
  {
    icon: CreditCard,
    title: "Cash and payment tracking",
    text: "Systems that help track money in, money out, deposits, expenses, refunds, and payment movement.",
  },
  {
    icon: UsersRound,
    title: "Staff activity control",
    text: "Role-based workflows that help owners understand who did what, when, and why.",
  },
];

const outcomes = [
  "Clearer owner visibility",
  "Better stock control",
  "Cleaner cash tracking",
  "Fewer hidden mistakes",
  "Faster daily reporting",
  "Stronger staff accountability",
];

const process = [
  [
    "01",
    "Audit",
    "Find where the business is losing control, visibility, time, or money.",
  ],
  [
    "02",
    "Map",
    "Understand how sales, stock, cash, staff, customers, and reports currently move.",
  ],
  [
    "03",
    "Design",
    "Create a clear system flow that staff can use and owners can trust.",
  ],
  [
    "04",
    "Build",
    "Build the dashboard, workflows, records, and reports in focused phases.",
  ],
  [
    "05",
    "Improve",
    "Launch, watch usage, fix friction, and improve the system around real operations.",
  ],
];

const relatedSeoPages = [
  {
    title: "Business Management System in Rwanda",
    href: "/business-management-system-rwanda",
    description:
      "A focused page for owners who need better sales, stock, staff, customer, payment, and report control.",
  },
  {
    title: "Custom Business Software in Rwanda",
    href: "/custom-business-software-rwanda",
    description:
      "For companies that have outgrown spreadsheets, WhatsApp records, notebooks, and disconnected tools.",
  },
];

export default function Page() {
 return <ServicePage title='Business systems' heading='Take control of your daily operations.' description={String(metadata.description)} slug='business-systems' image='/images/hero-business-systems.webp' problems={problems} builds={builds} outcomes={outcomes} process={process} related={relatedSeoPages} />;
}
