import { PwaRegistration } from "@/components/providers/pwa-registration";
import type { Metadata } from "next";
import { Manrope, Mulish } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";
import "./wil-website.css";
import "./wil-public-pages.css";
import "./wil04.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const mulish = Mulish({
  subsets: ["latin"],
  variable: "--font-mulish",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Software Development Company in Rwanda | WebImpact Lab",
    template: "%s | WebImpact Lab",
  },
  description:
    "WebImpact Lab is a software development company in Rwanda building websites, business systems, SaaS platforms, dashboards, e-commerce systems, and automation tools for companies in Rwanda, East Africa, and Africa.",
  manifest: "/manifest.webmanifest",
  applicationName: "WebImpact Lab",
  icons: {
    icon: [
      {
        url: "/icons/favicon.ico",
        sizes: "any",
      },
      {
        url: "/icons/favicon-light.svg",
        type: "image/svg+xml",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icons/favicon-dark.svg",
        type: "image/svg+xml",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: [
      {
        url: "/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
    shortcut: "/icons/favicon.ico",
  },
  keywords: [
    "software development company in Rwanda",
    "web development company in Rwanda",
    "custom software Rwanda",
    "website development Kigali",
    "SaaS development Africa",
    "business automation Rwanda",
    "dashboard development services",
    "business systems Rwanda",
  ],
  metadataBase: new URL("https://webimpact-peach.vercel.app"),
  openGraph: {
    title: "Software Development Company in Rwanda | WebImpact Lab",
    description:
      "WebImpact Lab builds websites, business systems, SaaS platforms, dashboards, and automation tools for serious businesses.",
    url: "https://webimpact-peach.vercel.app",
    siteName: "WebImpact Lab",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Software Development Company in Rwanda | WebImpact Lab",
    description:
      "Websites, systems, SaaS platforms, dashboards, and automation for businesses in Rwanda and East Africa.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${manrope.variable} ${mulish.variable}`}>
      <body>
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
        <PwaRegistration />
      </body>
    </html>
  );
}