import type { Metadata } from "next";
import { locations } from "@/lib/website/landing-pages";
import { LandingDirectory } from "@/components/website/landing-directory";

export const metadata: Metadata = {
  title: "Digital Solutions Near You",
  description: "Explore WebImpact Lab technology and software development services for businesses in Rwanda and Kigali.",
  alternates: {
    canonical: "/locations",
  },
};

export default function Page() {
  return (
    <LandingDirectory
      title="Digital Solutions Near You"
      description="Explore WebImpact Lab technology and software development services for businesses in Rwanda and Kigali."
      pages={locations}
      group="locations"
    />
  );
}
