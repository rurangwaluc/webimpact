import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { industries } from "@/lib/website/industry-content";
import { WilPremiumIndustry } from "@/components/website/wil-premium-industry";

type Props = {
  params: Promise<{ industry: string }>;
};

export function generateStaticParams() {
  return industries.map(industry => ({
    industry: industry.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { industry: slug } = await params;

  const industry = industries.find(item => item.slug === slug);

  if (!industry) {
    return {
      title: "Industry not found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${industry.title} Technology Solutions in Rwanda`,
    description: industry.seoDescription,
    alternates: {
      canonical: `/industries/${industry.slug}`,
    },
    openGraph: {
      title: `${industry.title} Solutions | WebImpact Lab`,
      description: industry.seoDescription,
      url: `https://webimpact-peach.vercel.app/industries/${industry.slug}`,
      type: "website",
    },
  };
}

export default async function Page({ params }: Props) {
  const { industry: slug } = await params;

  const industry = industries.find(item => item.slug === slug);

  if (!industry) notFound();

  return <WilPremiumIndustry industry={industry} />;
}
