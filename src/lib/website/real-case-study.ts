import type { WorkProject } from "@/lib/cms/work";
import type { CaseStudyContent } from "@/lib/website/case-study-content";

function getProjectName(title: string): string {
  const separator = title.indexOf(":");

  return separator > 0
    ? title.slice(0, separator).trim()
    : title.trim();
}

function getServiceSlugs(category: string): string[] {
  const type = category.toLowerCase();

  if (type.includes("commerce")) {
    return [
      "web-development",
      "business-systems",
      "maintenance-support",
    ];
  }

  if (type.includes("website")) {
    return [
      "web-development",
      "technology-consulting",
      "maintenance-support",
    ];
  }

  if (type.includes("automation") || type.includes("ai")) {
    return [
      "ai-automation",
      "business-systems",
      "technology-consulting",
    ];
  }

  if (type.includes("saas") || type.includes("platform")) {
    return [
      "saas-development",
      "software-development",
      "maintenance-support",
    ];
  }

  return [
    "software-development",
    "business-systems",
    "technology-consulting",
  ];
}

export function createRealCaseStudy(
  project: WorkProject,
  publishedProjects: WorkProject[],
): CaseStudyContent {
  const category = project.project_type || "Digital solutions";

  const related = publishedProjects
    .filter(item => item.slug !== project.slug)
    .sort((a, b) =>
      Number(b.project_type === project.project_type) -
      Number(a.project_type === project.project_type)
    )
    .slice(0, 2);

  return {
    slug: project.slug,
    title: getProjectName(project.title),
    category,

    // No industry is inferred when none has been recorded.
    industry: "",

    // Preserve original published case study content.
    introduction: project.summary || "",
    challenge: project.problem || "",
    solution: project.solution || "",
    outcome: project.result || "",

    // Do not invent capabilities absent from the stored case study.
    // Explicit feature lists remain in the original solution content.
    capabilities: [],

    serviceSlugs: getServiceSlugs(category),
    relatedProjects: related.map(item => item.slug),
  };
}
