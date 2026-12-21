export type LandingPage = {
  slug: string;
  title: string;
  heading: string;
  description: string;
  introduction: string;
  benefits: {
    title: string;
    description: string;
  }[];
  services: {
    title: string;
    href: string;
    description: string;
  }[];
};

export const industries: LandingPage[] = [
  {
    slug: "retail-wholesale",
    title: "Retail & Wholesale Technology Solutions",
    heading: "Take control of your retail and wholesale business.",
    description:
      "Business management systems, inventory software and e-commerce solutions for retail and wholesale businesses in Rwanda.",
    introduction:
      "Manage products, sales, stock and customer relationships with digital tools designed around your daily business operations.",
    benefits: [
      {
        title: "Inventory visibility",
        description:
          "Keep track of products, stock movements and availability across business locations.",
      },
      {
        title: "Simpler sales operations",
        description:
          "Manage sales, receipts and customer transactions through connected workflows.",
      },
      {
        title: "Business reporting",
        description:
          "Understand sales performance and inventory activity without relying on separate notebooks.",
      },
    ],
    services: [
      {
        title: "Business management systems",
        href: "/services/business-systems",
        description: "Connect inventory, sales and everyday operations.",
      },
      {
        title: "E-commerce websites",
        href: "/services/web-development",
        description: "Make products accessible to customers online.",
      },
      {
        title: "Business automation",
        href: "/services/ai-automation",
        description: "Reduce repetitive administrative work.",
      },
    ],
  },
  {
    slug: "distribution",
    title: "Distribution & Warehouse Technology Solutions",
    heading: "Connect your stock, warehouses and distribution operations.",
    description:
      "Custom software for warehouse management, stock movements, distribution and operational reporting in Rwanda.",
    introduction:
      "Gain greater visibility over goods moving between warehouses, shops, suppliers and customers.",
    benefits: [
      {
        title: "Warehouse management",
        description:
          "Organize products and monitor stock across storage locations.",
      },
      {
        title: "Stock movement tracking",
        description:
          "Record transfers, deliveries and stock adjustments in a connected workflow.",
      },
      {
        title: "Operational accountability",
        description:
          "Maintain clear records of responsibilities, approvals and activities.",
      },
    ],
    services: [
      {
        title: "Business systems",
        href: "/services/business-systems",
        description: "Manage stock and distribution operations.",
      },
      {
        title: "Custom software",
        href: "/services/software-development",
        description: "Build workflows around your distribution model.",
      },
      {
        title: "Process automation",
        href: "/services/ai-automation",
        description: "Simplify recurring operational tasks.",
      },
    ],
  },
  {
    slug: "professional-services",
    title: "Technology Solutions for Professional Services",
    heading: "Spend less time managing work and more time serving clients.",
    description:
      "Professional websites, client management systems and workflow automation for service businesses in Rwanda.",
    introduction:
      "Bring client enquiries, service delivery and internal business processes into a more organized digital environment.",
    benefits: [
      {
        title: "Client management",
        description:
          "Keep client information, enquiries and service history organized.",
      },
      {
        title: "Professional online presence",
        description:
          "Help prospective clients understand your expertise and contact your business.",
      },
      {
        title: "Workflow efficiency",
        description:
          "Reduce repetitive coordination and administrative tasks.",
      },
    ],
    services: [
      {
        title: "Professional websites",
        href: "/services/web-development",
        description: "Present your services clearly and professionally.",
      },
      {
        title: "Custom software",
        href: "/services/software-development",
        description: "Build tools around your client-service operations.",
      },
      {
        title: "Automation & AI",
        href: "/services/ai-automation",
        description: "Simplify business workflows.",
      },
    ],
  },
  {
    slug: "media-publishing",
    title: "Media & Publishing Technology Solutions",
    heading: "Build a better digital experience for your audience.",
    description:
      "Digital publishing platforms, media websites and content management solutions for publishers and media businesses.",
    introduction:
      "Build digital publishing experiences that make content easier to manage, discover and navigate.",
    benefits: [
      {
        title: "Content management",
        description:
          "Organize articles, editorial workflows and digital assets.",
      },
      {
        title: "Content discoverability",
        description:
          "Create structured pages that support search visibility and navigation.",
      },
      {
        title: "Audience experience",
        description:
          "Deliver accessible, responsive reading experiences across devices.",
      },
    ],
    services: [
      {
        title: "Website development",
        href: "/services/web-development",
        description: "Build professional publishing websites.",
      },
      {
        title: "Digital platforms",
        href: "/services/software-development",
        description: "Create tailored editorial and publishing tools.",
      },
      {
        title: "Automation",
        href: "/services/ai-automation",
        description: "Support repetitive content workflows.",
      },
    ],
  },
];

export const locations: LandingPage[] = [
  {
    slug: "rwanda",
    title: "Digital Business Solutions in Rwanda",
    heading: "Technology designed for businesses in Rwanda.",
    description:
      "WebImpact Lab develops business systems, professional websites, e-commerce platforms and automation solutions for businesses in Rwanda.",
    introduction:
      "We help businesses in Rwanda replace disconnected manual processes with digital tools tailored to how their operations work.",
    benefits: [
      {
        title: "Business operations",
        description:
          "Connect sales, stock, customer information and reporting.",
      },
      {
        title: "Digital commerce",
        description:
          "Build websites and online stores that help customers discover your business.",
      },
      {
        title: "Custom technology",
        description:
          "Develop software around your business requirements.",
      },
    ],
    services: [
      {
        title: "Business systems",
        href: "/services/business-systems",
        description: "Digitize and organize business operations.",
      },
      {
        title: "Website development",
        href: "/services/web-development",
        description: "Create a professional online presence.",
      },
      {
        title: "Automation & AI",
        href: "/services/ai-automation",
        description: "Reduce repetitive work.",
      },
    ],
  },
  {
    slug: "kigali",
    title: "Software & Website Development in Kigali",
    heading: "Digital solutions for businesses in Kigali.",
    description:
      "Custom software, business management systems and professional website development for businesses in Kigali, Rwanda.",
    introduction:
      "WebImpact Lab works with businesses in Kigali to improve everyday operations, customer experiences and digital capabilities.",
    benefits: [
      {
        title: "Management systems",
        description:
          "Organize your business activities in connected digital workspaces.",
      },
      {
        title: "Professional websites",
        description:
          "Make your services and products easier for customers to discover.",
      },
      {
        title: "Business process improvement",
        description:
          "Identify repetitive workflows that can benefit from automation.",
      },
    ],
    services: [
      {
        title: "Custom software",
        href: "/services/software-development",
        description: "Develop software tailored to your needs.",
      },
      {
        title: "Business systems",
        href: "/services/business-systems",
        description: "Connect everyday business processes.",
      },
      {
        title: "Website development",
        href: "/services/web-development",
        description: "Build websites around customer needs.",
      },
    ],
  },
];
