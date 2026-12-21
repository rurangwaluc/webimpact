import { ServicePage } from "@/components/website/service-page";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Layers3,
  Rocket,
  ShieldCheck,
  Users,
} from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { RelatedSeoLinks } from "@/components/seo/related-seo-links";

export const metadata: Metadata = {
  title: "SaaS Development in Rwanda",
  description:
    "WebImpact Lab builds SaaS platforms, marketplaces, subscription systems, and online products for businesses and founders in Rwanda and East Africa.",
  alternates: {
    canonical: "/services/saas-development",
  },
  openGraph: {
    title: "SaaS Development in Rwanda | WebImpact Lab",
    description:
      "SaaS platforms, marketplaces, portals, and subscription systems built to scale.",
    url: "https://www.webimpactlab.com/services/saas-development",
    type: "website",
  },
};

const problems = [
  "You have an idea, but no clear system to turn it into a real product.",
  "Your process works manually, but it cannot scale to more users.",
  "You want recurring revenue, but you do not have a proper platform.",
  "You are using tools that were not built for your business model.",
];

const builds = [
  {
    icon: Layers3,
    title: "SaaS platforms",
    text: "Platforms where users can sign up, use your product, manage their account, and come back again.",
  },
  {
    icon: Users,
    title: "Marketplaces",
    text: "Systems that connect buyers, sellers, listings, requests, payments, and activity in one place.",
  },
  {
    icon: CreditCard,
    title: "Subscriptions and payments",
    text: "Plans, recurring payments, billing flows, and clear control over how your product makes money.",
  },
  {
    icon: ShieldCheck,
    title: "User roles and control",
    text: "Clear access levels for owners, admins, staff, sellers, customers, and other user groups.",
  },
];

const outcomes = [
  "Recurring revenue",
  "Scalable product",
  "Clear user management",
  "Automated workflows",
  "Better data visibility",
  "Stronger business control",
];

const process = [
  ["01", "Clarify", "Turn your idea into a clear product with real users and use cases."],
  ["02", "Structure", "Define features, user roles, payments, and how the platform should work."],
  ["03", "Design", "Plan the product so it feels simple and clear for users."],
  ["04", "Build", "Develop in phases with testing, feedback, and clean delivery."],
  ["05", "Grow", "Launch, track usage, improve, and prepare the platform to scale."],
];

const relatedSeoPages = [
  {
    title: "SaaS Development Company in Rwanda",
    href: "/saas-development-company-rwanda",
    description:
      "A focused page for founders and businesses building SaaS platforms, portals, marketplaces, and user systems.",
  },
  {
    title: "Custom Business Software in Rwanda",
    href: "/custom-business-software-rwanda",
    description:
      "For businesses that need structured software before growing into a larger platform.",
  },
];

export default function Page() {
 return <ServicePage title='SaaS development' heading='Turn your product idea into a digital platform.' description={String(metadata.description)} slug='saas-development' image='/blog/business-dashboards.webp' problems={problems} builds={builds} outcomes={outcomes} process={process} related={relatedSeoPages} />;
}
