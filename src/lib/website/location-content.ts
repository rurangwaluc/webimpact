export const locationContent = {
  kigali: {
    name: "Kigali",
    title: "Software and website development in Kigali",
    heading: "Technology solutions for businesses in Kigali.",
    description:
      "Based in Kigali, WebImpact Lab helps businesses improve operations, reach customers and develop practical digital solutions around their everyday needs.",
    context:
      "From retail and distribution to professional services and digital businesses, we help organizations identify technology that supports their operations and growth.",
    needs: [
      {
        title: "Connect your business operations",
        description:
          "Bring stock, sales, purchasing and business information into organized digital systems.",
      },
      {
        title: "Reach more customers",
        description:
          "Create professional websites and online stores that make your products and services easier to discover.",
      },
      {
        title: "Simplify everyday work",
        description:
          "Reduce repetitive administrative tasks and improve the flow of information between teams.",
      },
    ],
    questions: [
      {
        question: "Can we discuss our project in Kigali?",
        answer:
          "Yes. WebImpact Lab is based in Kigali. Contact us to arrange a conversation about your business needs and the right approach.",
      },
      {
        question: "Can you improve an existing business system?",
        answer:
          "We can assess your existing website, software or workflows and recommend practical improvements based on your requirements.",
      },
    ],
    other: "rwanda",
  },
  rwanda: {
    name: "Rwanda",
    title: "Digital business solutions in Rwanda",
    heading: "Practical technology for businesses across Rwanda.",
    description:
      "WebImpact Lab supports organizations across Rwanda with custom software, websites, digital platforms and connected business systems designed around their operations.",
    context:
      "We help businesses choose approaches that fit their teams, operational requirements and plans for growth, whether they are improving existing systems or introducing new digital services.",
    needs: [
      {
        title: "Improve operational visibility",
        description:
          "Organize business information and give teams a clearer view of everyday activities.",
      },
      {
        title: "Build your digital presence",
        description:
          "Make it easier for customers to discover your business, understand your services and get in touch.",
      },
      {
        title: "Support business growth",
        description:
          "Plan maintainable software and connected digital tools that can accommodate evolving business needs.",
      },
    ],
    questions: [
      {
        question: "Do you work with businesses outside Kigali?",
        answer:
          "Yes. We work with organizations across Rwanda. Contact us to discuss your location, project requirements and suitable collaboration arrangements.",
      },
      {
        question: "Do we need an existing technology team?",
        answer:
          "No. You can start by explaining your business challenges. We can discuss suitable technology options and agree on an appropriate delivery approach.",
      },
    ],
    other: "kigali",
  },
} as const;

export type LocationSlug = keyof typeof locationContent;

export function isLocationSlug(value: string): value is LocationSlug {
  return Object.prototype.hasOwnProperty.call(locationContent, value);
}

export const locationServices = [
  {
    slug: "software-development",
    title: "Custom software development",
    description: "Build applications around your business requirements.",
  },
  {
    slug: "business-systems",
    title: "Data and systems integration",
    description: "Connect everyday operations, tools and business information.",
  },
  {
    slug: "web-development",
    title: "Websites and e-commerce",
    description: "Help customers discover and engage with your business.",
  },
  {
    slug: "saas-development",
    title: "Digital platform development",
    description: "Create useful online services and customer platforms.",
  },
  {
    slug: "ai-automation",
    title: "Automation and AI",
    description: "Simplify repetitive tasks and connected workflows.",
  },
  {
    slug: "technology-consulting",
    title: "Technology consulting",
    description: "Make informed technology decisions for your business.",
  },
] as const;
