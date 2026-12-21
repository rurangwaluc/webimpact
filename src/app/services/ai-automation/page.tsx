import { ServicePage } from "@/components/website/service-page";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  Rocket,
  Workflow,
} from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "AI & Business Automation Services in Rwanda",
  description:
    "WebImpact Lab builds AI assistants, workflow automation, reporting tools, alerts, and business automation systems for companies in Rwanda and East Africa.",
  alternates: {
    canonical: "/services/ai-automation",
  },
  openGraph: {
    title: "AI & Business Automation Services in Rwanda | WebImpact Lab",
    description:
      "Automation systems that reduce repetitive work, speed up teams, and help businesses operate with fewer bottlenecks.",
    url: "https://www.webimpactlab.com/services/ai-automation",
    type: "website",
  },
};

const problems = [
  "Your team repeats the same tasks every day.",
  "Important follow-ups are delayed or forgotten.",
  "Reports take too long because information is scattered.",
  "Simple daily work slows growth because everything depends on people doing it manually.",
];

const builds = [
  {
    icon: Workflow,
    title: "Workflow automation",
    text: "Simple automations that move tasks, reminders, updates, approvals, and follow-ups without your team doing everything by hand.",
  },
  {
    icon: Bot,
    title: "AI assistants",
    text: "Helpful assistants that can answer common questions, prepare replies, summarize information, or support your team’s daily work.",
  },
  {
    icon: BellRing,
    title: "Smart alerts",
    text: "Alerts that notify the right person when something important happens, gets delayed, or needs attention.",
  },
  {
    icon: ClipboardCheck,
    title: "Automated reports",
    text: "Reports that bring useful information together so owners and managers do not waste time chasing updates.",
  },
];

const outcomes = [
  "Less repeated work",
  "Faster follow-up",
  "Fewer forgotten tasks",
  "Cleaner reporting",
  "Better customer response",
  "More focused staff time",
];

const process = [
  [
    "01",
    "Find the repeated work",
    "We identify the tasks, delays, follow-ups, and reports that waste time every week.",
  ],
  [
    "02",
    "Choose what should happen automatically",
    "We focus on simple automation that saves time, reduces mistakes, or helps the team move faster.",
  ],
  [
    "03",
    "Map the workflow",
    "We define what should happen, who should be notified, and where the information should go.",
  ],
  [
    "04",
    "Build and test",
    "We build the automation, test it with real examples, and make sure it is easy for your team to understand.",
  ],
  [
    "05",
    "Improve",
    "We watch how it works, fix friction, and improve the automation as the business grows.",
  ],
];

export default function Page() {
 return <ServicePage title='Automation & AI' heading='Spend less time on repetitive work.' description={String(metadata.description)} slug='ai-automation' image='/blog/business-automation.webp' problems={problems} builds={builds} outcomes={outcomes} process={process} />;
}
