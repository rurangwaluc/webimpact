import type { Metadata } from "next";
import { WilPremiumService } from "@/components/website/wil-premium-service";
import { serviceContent } from "@/lib/website/service-content";

const service = serviceContent.find(
  item => item.slug === "technology-consulting"
)!;

export const metadata: Metadata = {
  title: `${service.title} in Rwanda`,
  description: service.seoDescription,
  alternates: {
    canonical: `/services/${service.slug}`,
  },
  openGraph: {
    title: `${service.title} | WebImpact Lab`,
    description: service.seoDescription,
    url: `https://webimpact-peach.vercel.app/services/${service.slug}`,
    type: "website",
  },
};

export default function Page() {
  return <WilPremiumService service={service} />;
}
