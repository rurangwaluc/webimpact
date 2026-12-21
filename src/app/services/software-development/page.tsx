import { ServicePage } from "@/components/website/service-page";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Database,
  Layers3,
  Rocket,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { RelatedSeoLinks } from "@/components/seo/related-seo-links";

export const metadata: Metadata = {
  title: "Custom Software Development in Rwanda",
  description:
    "WebImpact Lab builds custom software, internal systems, dashboards, portals, and business tools for companies in Rwanda and East Africa.",
  alternates: {
    canonical: "/services/software-development",
  },
  openGraph: {
    title: "Custom Software Development in Rwanda | WebImpact Lab",
    description:
      "Custom software for businesses that need better control, clearer reporting, less manual work, and stronger operations.",
    url: "https://www.webimpactlab.com/services/software-development",
    type: "website",
  },
};

const problems = [
  "Your business depends on Excel, WhatsApp, notebooks, or memory.",
  "Your team repeats work that software should already handle.",
  "You cannot clearly see daily work, customers, staff activity, or performance.",
  "Your tools do not connect, so mistakes and losses stay hidden.",
];

const builds = [
  {
    icon: Workflow,
    title: "Internal business systems",
    text: "Tools that organize daily work, approvals, tasks, records, and team activity in one place.",
  },
  {
    icon: Layers3,
    title: "Operations platforms",
    text: "Systems that connect branches, teams, customers, managers, and business activity into one clear workflow.",
  },
  {
    icon: Database,
    title: "Reporting tools",
    text: "Clear reports and dashboards that help owners see what is happening before small problems become expensive.",
  },
  {
    icon: ShieldCheck,
    title: "Control and accountability",
    text: "User roles, approvals, activity records, and clear evidence for important business actions.",
  },
];

const outcomes = [
  "Less manual work",
  "Cleaner daily operations",
  "Better owner visibility",
  "Fewer hidden losses",
  "Faster reporting",
  "Workflows that scale",
];

const process = [
  ["01", "Audit", "Find where the business is losing time, money, or control."],
  [
    "02",
    "Scope",
    "Define what the system must do, who will use it, and what success looks like.",
  ],
  [
    "03",
    "Design",
    "Map the screens and workflow so the system is clear before development starts.",
  ],
  [
    "04",
    "Build",
    "Build in focused phases, review progress, test properly, and avoid feature chaos.",
  ],
  [
    "05",
    "Improve",
    "Launch, watch real usage, fix friction, and prepare the system to grow.",
  ],
];

const relatedSeoPages = [
  {
    title: "Software Development Company in Rwanda",
    href: "/software-development-company-rwanda",
    description:
      "A focused page for companies searching for serious software development support in Rwanda.",
  },
  {
    title: "Custom Business Software in Rwanda",
    href: "/custom-business-software-rwanda",
    description:
      "For businesses that need internal tools, dashboards, workflows, and systems built around real operations.",
  },
];

export default function Page() {
 return <ServicePage title='Custom software' heading='Software built around the way your business works.' description={String(metadata.description)} slug='software-development' image='/process-workshop.webp' problems={problems} builds={builds} outcomes={outcomes} process={process} related={relatedSeoPages} />;
}
