import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locations } from "@/lib/website/landing-pages";
import { WebsiteLandingPage } from "@/components/website/landing-page";

type Props = {
  params: Promise<{ location: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locations.map((page) => ({
    location: page.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { location } = await params;
  const page = locations.find((item) => item.slug === location);

  if (!page) notFound();

  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: `/locations/${page.slug}`,
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: `/locations/${page.slug}`,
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
  const { location } = await params;
  const page = locations.find((item) => item.slug === location);

  if (!page) notFound();

  return (
    <WebsiteLandingPage
      page={page}
      group="locations"
      related={locations.filter((item) => item.slug !== page.slug)}
    />
  );
}
