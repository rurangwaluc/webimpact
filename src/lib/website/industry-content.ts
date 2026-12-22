export type IndustryContent = {
  slug: string;
  title: string;
  directoryDescription: string;
  heading: string;
  description: string;
  seoDescription: string;
  icon: string;
  capabilities: {
    icon: string;
    title: string;
    description: string;
  }[];
  goals: {
    title: string;
    description: string;
  }[];
  projects: string[];
  services: string[];
  cta: string;
};

export const industries: IndustryContent[] = [
  {
    slug: "retail-wholesale",
    title: "Retail & wholesale",
    directoryDescription:
      "Connect sales, inventory, purchases and customer operations in one reliable business system.",
    heading: "Run your retail and wholesale business with greater control.",
    description:
      "Manage products, stock, sales and purchasing with connected digital systems that help your team serve customers efficiently and understand how your business is performing.",
    seoDescription:
      "Retail and wholesale software solutions in Rwanda, including inventory management, point of sale, purchasing, e-commerce and business reporting.",
    icon: "store",
    capabilities: [
      {
        icon: "package",
        title: "Inventory management",
        description:
          "Track available stock, incoming purchases, outgoing stock and movements across locations."
      },
      {
        icon: "payment",
        title: "Sales and point of sale",
        description:
          "Record sales, manage transactions and connect sales activity with inventory records."
      },
      {
        icon: "shopping",
        title: "Purchases and suppliers",
        description:
          "Organize supplier records, purchase orders, receiving and outstanding obligations."
      },
      {
        icon: "users",
        title: "Customer management",
        description:
          "Maintain customer records, sales history and agreed credit arrangements."
      },
      {
        icon: "globe",
        title: "E-commerce and digital catalogs",
        description:
          "Present products online and create convenient ordering experiences for customers."
      },
      {
        icon: "chart",
        title: "Business reporting",
        description:
          "Review sales, stock, operating costs and relevant business performance information."
      }
    ],
    goals: [
      {
        title: "Know what is in stock",
        description:
          "Improve visibility across products, variations and business locations."
      },
      {
        title: "Reduce stock discrepancies",
        description:
          "Maintain structured records of purchases, sales and stock movements."
      },
      {
        title: "Serve customers efficiently",
        description:
          "Simplify everyday sales processes and reduce unnecessary manual work."
      },
      {
        title: "Understand business performance",
        description:
          "Use reliable operational information to support purchasing and management decisions."
      }
    ],
    projects: ["demo-meridian", "demo-forma"],
    services: ["business-systems", "software-development", "web-development"],
    cta: "Ready to improve your retail or wholesale operations?"
  },
  {
    slug: "distribution",
    title: "Distribution",
    directoryDescription:
      "Improve warehouse visibility, stock movement, delivery coordination and operational reporting.",
    heading: "Keep your distribution operations connected and under control.",
    description:
      "Build a clearer view of inventory, warehouse activities, orders and deliveries with digital systems that support coordinated distribution operations from receiving to handover.",
    seoDescription:
      "Distribution and warehouse management software in Rwanda, including inventory tracking, internal stock transfers, delivery management and operational reporting.",
    icon: "truck",
    capabilities: [
      {
        icon: "warehouse",
        title: "Warehouse management",
        description:
          "Organize products, storage locations, receiving and stock availability."
      },
      {
        icon: "workflow",
        title: "Stock transfers",
        description:
          "Track inventory movements between warehouses, stores and other business locations."
      },
      {
        icon: "clipboard",
        title: "Order management",
        description:
          "Coordinate order preparation, allocation, fulfillment and status updates."
      },
      {
        icon: "truck",
        title: "Delivery coordination",
        description:
          "Manage dispatch information, delivery destinations and handover records."
      },
      {
        icon: "shield",
        title: "Approvals and accountability",
        description:
          "Establish clear responsibilities and approval workflows for sensitive operations."
      },
      {
        icon: "chart",
        title: "Distribution reporting",
        description:
          "Monitor stock movements, outstanding orders and operational performance."
      }
    ],
    goals: [
      {
        title: "Improve warehouse visibility",
        description:
          "Maintain a clearer picture of inventory across your distribution network."
      },
      {
        title: "Track stock movements",
        description:
          "Keep reliable records of what moved, where it went and its current status."
      },
      {
        title: "Coordinate delivery operations",
        description:
          "Give relevant teams consistent information about dispatch and handover."
      },
      {
        title: "Strengthen accountability",
        description:
          "Create clearer records and responsibilities throughout distribution workflows."
      }
    ],
    projects: ["demo-atlas", "demo-meridian"],
    services: ["business-systems", "software-development", "ai-automation"],
    cta: "Ready to improve your distribution operations?"
  },
  {
    slug: "professional-services",
    title: "Professional services",
    directoryDescription:
      "Improve client management, service delivery, collaboration and your professional online presence.",
    heading: "Spend less time managing work and more time delivering value.",
    description:
      "Digital solutions for consultancies, agencies and service-based businesses that need better client experiences, organized operations and a professional online presence.",
    seoDescription:
      "Digital solutions for professional service businesses in Rwanda, including client portals, workflow management, business websites and automation.",
    icon: "briefcase",
    capabilities: [
      {
        icon: "users",
        title: "Client management",
        description:
          "Organize client information, enquiries, engagements and service history."
      },
      {
        icon: "clipboard",
        title: "Project and task management",
        description:
          "Coordinate project responsibilities, milestones, deliverables and progress."
      },
      {
        icon: "file",
        title: "Document workflows",
        description:
          "Organize documents, submissions and appropriate review processes."
      },
      {
        icon: "layout",
        title: "Client portals",
        description:
          "Give clients a convenient way to access relevant information and services."
      },
      {
        icon: "globe",
        title: "Professional websites",
        description:
          "Present expertise, explain services and make contacting your business straightforward."
      },
      {
        icon: "workflow",
        title: "Workflow automation",
        description:
          "Reduce repetitive administrative tasks and support consistent service delivery."
      }
    ],
    goals: [
      {
        title: "Build stronger client relationships",
        description:
          "Create clear, convenient experiences throughout client engagements."
      },
      {
        title: "Reduce administrative work",
        description:
          "Organize information and automate appropriate repeatable tasks."
      },
      {
        title: "Improve service delivery",
        description:
          "Give your team visibility into responsibilities, deadlines and project progress."
      },
      {
        title: "Present your expertise clearly",
        description:
          "Build an online presence that helps potential clients understand your services."
      }
    ],
    projects: ["demo-northline"],
    services: ["web-development", "software-development", "ai-automation"],
    cta: "Ready to improve how you serve your clients?"
  },
  {
    slug: "media-publishing",
    title: "Media & publishing",
    directoryDescription:
      "Deliver better digital publishing experiences, editorial workflows and audience engagement.",
    heading: "Build a digital publishing experience that serves your audience.",
    description:
      "Digital platforms for publishers, media organizations and content businesses that need reliable editorial tools, accessible content experiences and opportunities to develop their digital audience.",
    seoDescription:
      "Media and digital publishing platforms in Rwanda, including editorial content management, news websites, subscription platforms and publishing workflows.",
    icon: "newspaper",
    capabilities: [
      {
        icon: "file",
        title: "Content management",
        description:
          "Create, organize, edit and publish articles and other digital content."
      },
      {
        icon: "workflow",
        title: "Editorial workflows",
        description:
          "Coordinate submissions, assignments, reviews and publication approvals."
      },
      {
        icon: "globe",
        title: "Digital publishing websites",
        description:
          "Build fast, accessible content experiences for desktop and mobile readers."
      },
      {
        icon: "payment",
        title: "Subscriptions and memberships",
        description:
          "Support appropriate audience membership and digital subscription workflows."
      },
      {
        icon: "search",
        title: "Content discovery",
        description:
          "Improve content organization, internal navigation and technical search foundations."
      },
      {
        icon: "chart",
        title: "Audience reporting",
        description:
          "Connect suitable analytics tools to understand content engagement."
      }
    ],
    goals: [
      {
        title: "Simplify editorial operations",
        description:
          "Provide organized workflows for creating, reviewing and publishing content."
      },
      {
        title: "Improve reader experiences",
        description:
          "Make relevant content accessible across desktop and mobile devices."
      },
      {
        title: "Support sustainable publishing",
        description:
          "Create foundations for suitable subscriptions, memberships and advertising integrations."
      },
      {
        title: "Understand audience engagement",
        description:
          "Use relevant analytics to support editorial and business decisions."
      }
    ],
    projects: ["demo-perspective"],
    services: ["web-development", "saas-development", "ai-automation"],
    cta: "Ready to improve your digital publishing platform?"
  }
];
