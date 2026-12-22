export type CaseStudyContent = {
  slug: string;
  title: string;
  category: string;
  industry: string;
  introduction: string;
  challenge: string;
  solution: string;
  outcome: string;
  capabilities: {
    title: string;
    description: string;
  }[];
  serviceSlugs: string[];
  relatedProjects: string[];
};

export const caseStudies: CaseStudyContent[] = [
  {
    slug: "demo-meridian",
    title: "Meridian Business Suite",
    category: "Business systems",
    industry: "Retail & wholesale",
    introduction:
      "A unified business management system designed to bring sales, purchasing, inventory and reporting together in one connected workspace.",
    challenge:
      "Businesses managing stock, sales and purchasing through separate spreadsheets and applications can struggle to maintain consistent information, understand performance and coordinate everyday operations.",
    solution:
      "Meridian demonstrates a connected management workspace with structured inventory records, sales information, purchasing workflows and business dashboards. The concept prioritizes operational clarity and straightforward navigation.",
    outcome:
      "The system is designed to reduce duplicate recordkeeping, improve visibility into stock and sales, and support more informed operational decisions. These are intended benefits, not measured client results.",
    capabilities: [
      {
        title: "Management dashboard",
        description: "An organized overview of key sales, stock and operational information."
      },
      {
        title: "Inventory management",
        description: "Product records, stock availability and movement tracking."
      },
      {
        title: "Sales management",
        description: "Structured sales records and transaction visibility."
      },
      {
        title: "Purchases and suppliers",
        description: "Connected purchasing activities and supplier information."
      },
      {
        title: "Business reporting",
        description: "Useful operational reports for management review."
      },
      {
        title: "User access",
        description: "A concept for managing business responsibilities and appropriate system access."
      }
    ],
    serviceSlugs: ["software-development", "business-systems", "saas-development"],
    relatedProjects: ["demo-atlas", "demo-forma"]
  },
  {
    slug: "demo-forma",
    title: "Forma Living",
    category: "E-commerce",
    industry: "Retail & wholesale",
    introduction:
      "An e-commerce storefront concept that makes discovering furniture, comparing products and exploring collections straightforward.",
    challenge:
      "Furniture retailers need to communicate product quality, dimensions and collections clearly while helping customers navigate a large visual catalog without feeling overwhelmed.",
    solution:
      "Forma Living demonstrates a product-focused storefront with organized collections, strong photography, clear product information and a customer journey designed around product discovery.",
    outcome:
      "The concept aims to make product exploration more convenient, communicate a consistent brand identity and support a clearer path toward purchase. No sales or conversion results have been measured.",
    capabilities: [
      {
        title: "Product catalog",
        description: "Organized product information and visual presentation."
      },
      {
        title: "Collection navigation",
        description: "Clear browsing pathways for different furniture categories."
      },
      {
        title: "Product discovery",
        description: "Structured product layouts that support customer comparison."
      },
      {
        title: "Shopping experience",
        description: "A storefront concept designed around customer purchasing journeys."
      },
      {
        title: "Responsive layouts",
        description: "Product browsing designed to adapt across screen sizes."
      },
      {
        title: "Brand presentation",
        description: "Consistent typography, imagery and presentation throughout the storefront."
      }
    ],
    serviceSlugs: ["web-development", "saas-development"],
    relatedProjects: ["demo-studio", "demo-meridian"]
  },
  {
    slug: "demo-northline",
    title: "Northline Advisory",
    category: "Corporate website",
    industry: "Professional services",
    introduction:
      "A professional consultancy website concept that communicates expertise, explains service offerings and gives prospective clients a clear way to initiate contact.",
    challenge:
      "Professional service businesses need a credible online presence that explains complex offerings clearly, distinguishes their expertise and helps prospective clients understand whether the business can address their needs.",
    solution:
      "Northline Advisory demonstrates an editorial corporate website with clear messaging, organized service information, confident typography and straightforward consultation pathways.",
    outcome:
      "The concept is designed to support a stronger professional presentation, clearer service discovery and more convenient customer enquiries. No client acquisition or lead-generation results are claimed.",
    capabilities: [
      {
        title: "Corporate identity",
        description: "A consistent digital presentation for a professional consultancy."
      },
      {
        title: "Service discovery",
        description: "Clear content organization around customer needs and service offerings."
      },
      {
        title: "Consultation pathways",
        description: "Prominent contact opportunities throughout the proposed experience."
      },
      {
        title: "Editorial presentation",
        description: "A focused balance of business information, typography and imagery."
      },
      {
        title: "Responsive website design",
        description: "Layouts designed for desktop and mobile access."
      },
      {
        title: "Content organization",
        description: "A structured foundation for company and service information."
      }
    ],
    serviceSlugs: ["web-development", "technology-consulting"],
    relatedProjects: ["demo-studio", "demo-perspective"]
  },
  {
    slug: "demo-atlas",
    title: "Atlas Distribution",
    category: "Business systems",
    industry: "Distribution",
    introduction:
      "A distribution management system concept designed to improve warehouse visibility, inventory tracking and coordination across business operations.",
    challenge:
      "Distribution businesses need accurate information about available stock, incoming products, outgoing stock and operational activity across locations. Disconnected records can make it difficult to understand current inventory and responsibilities.",
    solution:
      "Atlas Distribution demonstrates a centralized warehouse workspace with inventory summaries, operational tables, stock movement information and reporting views intended to support coordinated distribution activities.",
    outcome:
      "The concept aims to improve warehouse visibility, strengthen stock movement traceability and support more consistent operational recordkeeping. These benefits have not been measured in a live client deployment.",
    capabilities: [
      {
        title: "Warehouse overview",
        description: "A management view of inventory and warehouse activity."
      },
      {
        title: "Stock availability",
        description: "Structured inventory information across business locations."
      },
      {
        title: "Stock movements",
        description: "Visibility into incoming and outgoing inventory activities."
      },
      {
        title: "Operational coordination",
        description: "An organized foundation for managing distribution activities."
      },
      {
        title: "Activity monitoring",
        description: "Clear summaries of important operational events and records."
      },
      {
        title: "Distribution reports",
        description: "Reporting views designed to support operational review."
      }
    ],
    serviceSlugs: ["business-systems", "software-development", "ai-automation"],
    relatedProjects: ["demo-meridian", "demo-forma"]
  },
  {
    slug: "demo-perspective",
    title: "The Daily Perspective",
    category: "Digital platforms",
    industry: "Media & publishing",
    introduction:
      "A digital publishing platform concept that organizes editorial content, improves article discovery and presents news through a structured reader experience.",
    challenge:
      "Digital publishers must present a large volume of changing content while helping readers discover relevant stories across different topics, devices and editorial sections.",
    solution:
      "The Daily Perspective demonstrates a structured editorial website with prominent stories, topic navigation, article collections and a layout designed around content discovery.",
    outcome:
      "The concept is intended to support clearer editorial presentation and more convenient content discovery. Audience growth, engagement and subscription results have not been measured.",
    capabilities: [
      {
        title: "Editorial homepage",
        description: "A structured overview of prominent and recent stories."
      },
      {
        title: "Topic navigation",
        description: "Organized pathways through editorial categories."
      },
      {
        title: "Article discovery",
        description: "Consistent story presentation with useful visual hierarchy."
      },
      {
        title: "Publishing structure",
        description: "A content model designed around articles, sections and editorial collections."
      },
      {
        title: "Mobile reader experience",
        description: "Content layouts intended to remain readable across devices."
      },
      {
        title: "Platform extensibility",
        description: "A foundation for future editorial tools and suitable audience services."
      }
    ],
    serviceSlugs: ["saas-development", "web-development", "ai-automation"],
    relatedProjects: ["demo-northline", "demo-meridian"]
  },
  {
    slug: "demo-studio",
    title: "Studio Vale",
    category: "E-commerce",
    industry: "Retail & wholesale",
    introduction:
      "A fashion storefront concept that combines editorial brand presentation with a focused online product discovery experience.",
    challenge:
      "Fashion businesses need to present collections attractively while helping shoppers navigate products, understand available choices and explore a brand without unnecessary complexity.",
    solution:
      "Studio Vale demonstrates a modern fashion storefront with collection-led navigation, consistent visual styling, curated product displays and a design intended to support convenient browsing.",
    outcome:
      "The concept aims to strengthen digital brand presentation and make product discovery more intuitive. No commercial performance or conversion improvement is claimed.",
    capabilities: [
      {
        title: "Collection presentation",
        description: "Editorial product collections organized around the brand experience."
      },
      {
        title: "Product discovery",
        description: "Clearly presented products and visual browsing pathways."
      },
      {
        title: "Fashion catalog",
        description: "An organized foundation for product and collection information."
      },
      {
        title: "Brand experience",
        description: "Consistent visual direction, imagery and typography."
      },
      {
        title: "Responsive commerce",
        description: "Storefront layouts intended to adapt across device sizes."
      },
      {
        title: "Customer journey",
        description: "A shopping experience concept focused on clear navigation."
      }
    ],
    serviceSlugs: ["web-development", "saas-development", "technology-consulting"],
    relatedProjects: ["demo-forma", "demo-northline"]
  }
];
