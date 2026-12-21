import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { industries } from "@/lib/website/landing-pages";
import { WebsiteLandingPage } from "@/components/website/landing-page";

type Props = {
  params: Promise<{ industry: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((page) => ({
    industry: page.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry } = await params;
  const page = industries.find((item) => item.slug === industry);

  if (!page) notFound();

  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: `/industries/${page.slug}`,
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: `/industries/${page.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary",
      title: page.title,
      description: page.description,
    },
  };
}

export default async function Page({ params }: Props) {
  const { industry } = await params;
  const page = industries.find((item) => item.slug === industry);

  if (!page) notFound();

  return (
    <WebsiteLandingPage
      page={page}
      group="industries"
      related={industries.filter((item) => item.slug !== page.slug)}
    />
  );
}
