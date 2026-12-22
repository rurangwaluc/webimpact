export type ServiceCapability = {
  icon: string;
  title: string;
  description: string;
};

export type ServiceContent = {
  slug: string;
  title: string;
  heading: string;
  description: string;
  seoDescription: string;
  image: string;
  capabilities: ServiceCapability[];
  goals: { title: string; description: string }[];
  process: { title: string; description: string }[];
  projects: string[];
  cta: string;
};

export const serviceContent: ServiceContent[] = [
  {
    slug: "software-development",
    title: "Custom Software Development",
    heading: "Software built around the way your business works.",
    description:
      "Transform disconnected tools and manual processes into reliable business applications designed around your operations, people and goals.",
    seoDescription:
      "Custom software development in Rwanda, including business applications, inventory systems, customer portals, reporting and workflow automation.",
    image: "/demo/meridian.png",
    capabilities: [
      {
        icon: "layout",
        title: "Business applications",
        description: "Bring core business operations into a connected, purpose-built system."
      },
      {
        icon: "package",
        title: "Inventory management",
        description: "Track stock, movements, purchases and availability across your operations."
      },
      {
        icon: "users",
        title: "Customer management",
        description: "Organize customer records, interactions and service history."
      },
      {
        icon: "chart",
        title: "Reporting dashboards",
        description: "Bring operational information together to support informed decisions."
      },
      {
        icon: "workflow",
        title: "Workflow management",
        description: "Digitize approvals, assignments and everyday business processes."
      },
      {
        icon: "shield",
        title: "Access and permissions",
        description: "Give team members appropriate access based on their responsibilities."
      }
    ],
    goals: [
      {
        title: "Reduce manual work",
        description: "Replace repetitive tasks and disconnected spreadsheets with structured workflows."
      },
      {
        title: "Improve operational visibility",
        description: "Help managers understand what is happening across the business."
      },
      {
        title: "Strengthen accountability",
        description: "Establish clear responsibilities, records and approval processes."
      },
      {
        title: "Support business growth",
        description: "Develop systems that can evolve as your operations change."
      }
    ],
    process: [
      { title: "Discover", description: "Understand your operations, users and priorities." },
      { title: "Design", description: "Define workflows, system architecture and user experience." },
      { title: "Develop", description: "Build and test the application in agreed stages." },
      { title: "Launch & improve", description: "Introduce the system, support users and refine performance." }
    ],
    projects: ["demo-meridian", "demo-atlas"],
    cta: "Ready to improve the way your business operates?"
  },
  {
    slug: "saas-development",
    title: "Digital Platform Development",
    heading: "Build a digital platform that grows with your business.",
    description:
      "We design and develop scalable SaaS products, marketplaces and customer platforms that help businesses launch new services, reach more customers and automate operations.",
    seoDescription:
      "Digital platform and SaaS development in Rwanda. Build marketplaces, subscription software, customer portals and integrated payment workflows.",
    image: "/demo/meridian.png",
    capabilities: [
      {
        icon: "layers",
        title: "SaaS products",
        description: "Subscription-based software built around your business model."
      },
      {
        icon: "shopping",
        title: "Digital marketplaces",
        description: "Connect buyers, sellers, products and transactions."
      },
      {
        icon: "users",
        title: "Customer portals",
        description: "Give customers convenient self-service access."
      },
      {
        icon: "payment",
        title: "Payments and subscriptions",
        description: "Integrate billing and payment workflows with suitable providers."
      },
      {
        icon: "shield",
        title: "Multi-user platforms",
        description: "Manage accounts, permissions and access across different user groups."
      },
      {
        icon: "workflow",
        title: "Platform integrations",
        description: "Connect existing tools, services and business data."
      }
    ],
    goals: [
      {
        title: "Reach more customers",
        description: "Make your services accessible through digital channels."
      },
      {
        title: "Reduce manual work",
        description: "Automate repetitive operations and customer workflows."
      },
      {
        title: "Create new revenue opportunities",
        description: "Support subscriptions, transactions and digital services."
      },
      {
        title: "Prepare for growth",
        description: "Build a foundation that can accommodate changing business needs."
      }
    ],
    process: [
      { title: "Discover", description: "Understand your business, customers and product goals." },
      { title: "Design", description: "Define the product architecture and user experience." },
      { title: "Develop", description: "Build, integrate and test the platform." },
      { title: "Launch & improve", description: "Release, monitor, maintain and improve the platform." }
    ],
    projects: ["demo-meridian", "demo-perspective"],
    cta: "Have a platform in mind?"
  },
  {
    slug: "business-systems",
    title: "Data & Systems Integration",
    heading: "Connect your operations. Make better business decisions.",
    description:
      "Bring business data, applications and workflows together so your team can work with consistent information instead of maintaining disconnected systems.",
    seoDescription:
      "Business systems integration and data management in Rwanda, including API integrations, reporting, inventory workflows and connected business applications.",
    image: "/demo/atlas.png",
    capabilities: [
      {
        icon: "workflow",
        title: "System integration",
        description: "Connect existing applications through appropriate interfaces and APIs."
      },
      {
        icon: "database",
        title: "Data synchronization",
        description: "Keep information consistent across connected business systems."
      },
      {
        icon: "chart",
        title: "Management reporting",
        description: "Combine operational information into useful reports and dashboards."
      },
      {
        icon: "package",
        title: "Stock and purchase workflows",
        description: "Connect inventory, procurement and transaction records."
      },
      {
        icon: "payment",
        title: "Payment integrations",
        description: "Connect supported payment services and transaction workflows."
      },
      {
        icon: "shield",
        title: "Data governance",
        description: "Establish clear data ownership, validation and access controls."
      }
    ],
    goals: [
      {
        title: "Establish consistent information",
        description: "Reduce discrepancies caused by maintaining the same records in multiple tools."
      },
      {
        title: "Reduce duplicate data entry",
        description: "Connect workflows so information can move between systems."
      },
      {
        title: "Improve decision-making",
        description: "Give decision-makers timely and relevant operational information."
      },
      {
        title: "Strengthen traceability",
        description: "Keep clearer records of important business transactions and changes."
      }
    ],
    process: [
      { title: "Assess", description: "Map existing systems, information flows and integration needs." },
      { title: "Design", description: "Define interfaces, validation rules and data ownership." },
      { title: "Connect", description: "Implement and test reliable integrations." },
      { title: "Monitor & improve", description: "Review synchronization, exceptions and operational performance." }
    ],
    projects: ["demo-atlas", "demo-meridian"],
    cta: "Ready to connect your business systems?"
  },
  {
    slug: "technology-consulting",
    title: "Technology Consulting",
    heading: "Make the right technology decisions for your business.",
    description:
      "Get practical, independent guidance on digital transformation, software architecture and technology investments before committing time and resources to implementation.",
    seoDescription:
      "Technology consulting in Rwanda and Kigali, including digital transformation planning, architecture assessments, software strategy and implementation roadmaps.",
    image: "/demo/northline.png",
    capabilities: [
      {
        icon: "target",
        title: "Digital strategy",
        description: "Identify technology priorities that support your business objectives."
      },
      {
        icon: "search",
        title: "Technology assessment",
        description: "Review existing systems and identify practical improvement opportunities."
      },
      {
        icon: "layers",
        title: "Solution architecture",
        description: "Determine how applications, infrastructure and data should work together."
      },
      {
        icon: "workflow",
        title: "Process improvement",
        description: "Identify unnecessary complexity and opportunities to streamline operations."
      },
      {
        icon: "shield",
        title: "Technology risk assessment",
        description: "Identify potential delivery, reliability and security concerns."
      },
      {
        icon: "chart",
        title: "Implementation roadmaps",
        description: "Plan realistic delivery stages, priorities and dependencies."
      }
    ],
    goals: [
      {
        title: "Make informed investments",
        description: "Evaluate technology choices against business needs and available resources."
      },
      {
        title: "Reduce avoidable risks",
        description: "Identify implementation challenges before committing to a solution."
      },
      {
        title: "Clarify priorities",
        description: "Focus resources on improvements that address meaningful business problems."
      },
      {
        title: "Build a practical roadmap",
        description: "Translate strategic objectives into achievable implementation stages."
      }
    ],
    process: [
      { title: "Understand", description: "Discuss your business objectives and current environment." },
      { title: "Assess", description: "Evaluate existing tools, processes and potential approaches." },
      { title: "Recommend", description: "Present practical options and clear trade-offs." },
      { title: "Guide", description: "Support an agreed roadmap and implementation decisions." }
    ],
    projects: [],
    cta: "Not sure which technology solution your business needs?"
  },
  {
    slug: "maintenance-support",
    title: "Maintenance & Ongoing Support",
    heading: "Keep your technology reliable as your business evolves.",
    description:
      "Ongoing technical support, application maintenance and practical improvements to help businesses keep their websites, software and digital platforms working effectively.",
    seoDescription:
      "Software maintenance and technical support in Rwanda, including application updates, issue resolution, reliability and performance improvements.",
    image: "/demo/meridian.png",
    capabilities: [
      {
        icon: "settings",
        title: "Application maintenance",
        description: "Maintain existing software, websites and business applications."
      },
      {
        icon: "shield",
        title: "Security updates",
        description: "Review dependencies and address identified vulnerabilities."
      },
      {
        icon: "activity",
        title: "Performance monitoring",
        description: "Identify responsiveness and reliability problems."
      },
      {
        icon: "support",
        title: "Technical support",
        description: "Diagnose issues and resolve agreed technical problems."
      },
      {
        icon: "database",
        title: "Backup and recovery planning",
        description: "Help establish suitable backup and recovery procedures."
      },
      {
        icon: "workflow",
        title: "Continuous improvements",
        description: "Implement prioritized enhancements as business needs change."
      }
    ],
    goals: [
      {
        title: "Reduce avoidable downtime",
        description: "Identify and address reliability issues before they disrupt important operations."
      },
      {
        title: "Maintain application performance",
        description: "Keep existing systems responsive and useful."
      },
      {
        title: "Support operational continuity",
        description: "Establish clearer processes for maintenance and issue resolution."
      },
      {
        title: "Extend useful system life",
        description: "Improve existing applications where appropriate rather than replacing them unnecessarily."
      }
    ],
    process: [
      { title: "Assess", description: "Review existing systems and support requirements." },
      { title: "Prioritize", description: "Agree on issues, maintenance priorities and responsibilities." },
      { title: "Maintain", description: "Implement agreed fixes, updates and improvements." },
      { title: "Review", description: "Evaluate recurring issues and upcoming requirements." }
    ],
    projects: [],
    cta: "Need reliable support for your existing technology?"
  },
  {
    slug: "web-development",
    title: "Websites & E-commerce",
    heading: "Build an online presence that works for your business.",
    description:
      "Professional websites and e-commerce experiences that communicate your value, help customers find what they need and support meaningful business enquiries and sales.",
    seoDescription:
      "Website design and e-commerce development in Rwanda, including business websites, online stores, digital catalogs, mobile experiences and technical SEO.",
    image: "/demo/forma.png",
    capabilities: [
      {
        icon: "globe",
        title: "Business websites",
        description: "Present your company, services and expertise clearly."
      },
      {
        icon: "shopping",
        title: "Online stores",
        description: "Create useful product discovery, shopping and checkout experiences."
      },
      {
        icon: "search",
        title: "Search-ready websites",
        description: "Build sound technical foundations for search visibility."
      },
      {
        icon: "layout",
        title: "Landing pages",
        description: "Support targeted campaigns with focused customer journeys."
      },
      {
        icon: "database",
        title: "Content management",
        description: "Enable your team to manage appropriate website content."
      },
      {
        icon: "smartphone",
        title: "Responsive experiences",
        description: "Make your website usable across desktop and mobile devices."
      }
    ],
    goals: [
      {
        title: "Build customer confidence",
        description: "Clearly communicate your services, products and business identity."
      },
      {
        title: "Improve customer discovery",
        description: "Help visitors find relevant information and products."
      },
      {
        title: "Support enquiries and sales",
        description: "Create clear paths for customers to contact or buy from your business."
      },
      {
        title: "Improve accessibility",
        description: "Design mobile-friendly experiences with clear navigation."
      }
    ],
    process: [
      { title: "Discover", description: "Understand your audience, business and website objectives." },
      { title: "Design", description: "Develop the content structure, visual direction and customer journeys." },
      { title: "Develop", description: "Build responsive pages and integrate agreed functionality." },
      { title: "Launch & improve", description: "Test the experience, prepare for launch and support improvements." }
    ],
    projects: ["demo-forma", "demo-studio", "demo-northline"],
    cta: "Ready to improve how customers discover your business?"
  },
  {
    slug: "ai-automation",
    title: "Automation & AI",
    heading: "Give your team more time for work that matters.",
    description:
      "Practical automation and AI solutions that help businesses reduce repetitive tasks, organize information and improve everyday workflows while maintaining appropriate human oversight.",
    seoDescription:
      "Business automation and AI development in Rwanda, including workflow automation, document processing, intelligent notifications and AI-assisted business tools.",
    image: "/demo/atlas.png",
    capabilities: [
      {
        icon: "workflow",
        title: "Workflow automation",
        description: "Automate repeatable business tasks and structured approval processes."
      },
      {
        icon: "bot",
        title: "AI-assisted tools",
        description: "Develop useful AI assistance for appropriate business tasks."
      },
      {
        icon: "file",
        title: "Document processing",
        description: "Help organize and extract information from business documents."
      },
      {
        icon: "message",
        title: "Customer support workflows",
        description: "Streamline common enquiries and route cases for human attention."
      },
      {
        icon: "activity",
        title: "Alerts and notifications",
        description: "Notify relevant team members when defined conditions are met."
      },
      {
        icon: "chart",
        title: "Reporting automation",
        description: "Reduce repetitive preparation of routine business reports."
      }
    ],
    goals: [
      {
        title: "Save time",
        description: "Reduce repetitive tasks that consume valuable team capacity."
      },
      {
        title: "Improve consistency",
        description: "Apply defined workflows and validation rules across routine operations."
      },
      {
        title: "Support your team",
        description: "Use appropriate automation to assist people rather than add unnecessary complexity."
      },
      {
        title: "Maintain human oversight",
        description: "Keep important business decisions subject to suitable review and approval."
      }
    ],
    process: [
      { title: "Identify", description: "Find repeatable tasks and evaluate automation suitability." },
      { title: "Design", description: "Define triggers, rules, integrations and review points." },
      { title: "Implement", description: "Build and test workflows against representative scenarios." },
      { title: "Measure & improve", description: "Evaluate usefulness, exceptions and ongoing performance." }
    ],
    projects: [],
    cta: "Which repetitive tasks are slowing your team down?"
  }
];
