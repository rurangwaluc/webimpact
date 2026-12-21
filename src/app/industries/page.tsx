import type { Metadata } from "next";
import { industries } from "@/lib/website/landing-pages";
import { LandingDirectory } from "@/components/website/landing-directory";

export const metadata: Metadata = {
  title: "Technology Solutions by Industry",
  description: "Explore digital solutions designed around the requirements of different businesses and industries.",
  alternates: {
    canonical: "/industries",
  },
};

export default function Page() {
  return (
    <LandingDirectory
      title="Technology Solutions by Industry"
      description="Explore digital solutions designed around the requirements of different businesses and industries."
      pages={industries}
      group="industries"
    />
  );
}
