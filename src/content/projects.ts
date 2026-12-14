/**
 * Case-study metadata and the copy used on the homepage and /work listing.
 *
 * This file is plain data (no image imports) so the build can also read it to
 * generate per-page SEO tags and the sitemap. Images are mapped in
 * src/content/projectImages.ts.
 *
 * The long-form copy for each case study lives in its page file under
 * src/case-studies/<slug>/.
 */

export interface Project {
  id: number;
  slug: string;
  index: string;
  title: string;
  headline: string;
  subtitle: string;
  impact: string;
  roleLabel: string;
  audience: string;
  challenge: string;
  impactDetail: string;
  demoCallout?: string;
  /** Tags shown on the homepage cards */
  tags: string[];
  /** Tags shown on the /work listing */
  workTags: string[];
  /** Homepage card description */
  homepageDescription: string;
  /** "Audience · Challenge · Impact" summary on the /work listing */
  summary: string;
  /** Meta description for search engines and link previews */
  seoDescription: string;
  accent: string;
  accentLight: string;
  bg: string;
  visualBg: string;
}

export const PROJECTS: Project[] = [
  {
    id: 0,
    slug: "unified-filters-pattern",
    index: "01",
    title: "Unified Filters Pattern",
    headline: "Turning Fragmented Filtering into One Consistent Experience",
    subtitle: "A unified filtering framework for complex investigation tables.",
    impact: "A unified filtering framework for complex investigation tables.",
    roleLabel: "UX Designer · Google SecOps",
    audience: "Security analysts and detection engineers working across dense investigation workflows.",
    challenge:
      "Filtering patterns across SecOps had become fragmented, inconsistent, and hard to scale — with more than 20 different implementations across the product.",
    impactDetail:
      "Created a reusable filtering language that brought search, active filters, chips, and table actions into one connected area close to the data.",
    demoCallout: "Try typing a field to build a filter.",
    tags: ["Google SecOps", "UX Patterns", "User Research"],
    workTags: ["User Research", "UX Pattern Design", "Complex Systems"],
    homepageDescription:
      "To address 20+ inconsistent filtering methods across the product, I conducted user interviews and designed a unified, advanced filtering UX pattern that could scale across the platform.",
    summary:
      "For security analysts and detection engineers, I unified 20+ fragmented filtering patterns into one reusable system connecting search, filters, chips, and table actions.",
    seoDescription:
      "Case study: unifying 20+ fragmented filtering patterns in Google SecOps into one reusable, advanced filtering UX pattern.",
    accent: "#7C3AED",
    accentLight: "#B9BAFD",
    bg: "#EDE9F6",
    visualBg: "#DDD6EE",
  },
  {
    id: 1,
    slug: "feature-discovery-management-platform",
    index: "02",
    title: "Feature Discovery Management Platform",
    headline: "From Internal Chaos to an Automated Framework for Feature Adoption",
    subtitle: "Turned scattered announcement requests into a scalable feature discovery ecosystem.",
    impact: "Turned scattered announcement requests into a scalable feature discovery ecosystem.",
    roleLabel: "UX Designer · Google SecOps",
    audience: "PMs, designers, and product teams launching new capabilities inside complex enterprise workflows.",
    challenge:
      "Teams were shipping important features, but users weren't always discovering or adopting them. Announcement requests arrived as separate badges, banners, pop-ups, tours, and What's New flows.",
    impactDetail:
      "Created a shared framework and management flow for choosing, configuring, and launching in-product discovery patterns with clearer governance.",
    demoCallout: "Place a badge and preview the tooltip.",
    tags: ["Internal Platform", "UX Strategy", "Feature Adoption"],
    workTags: ["UX Strategy", "Feature Adoption", "Internal Platform"],
    homepageDescription:
      "Initiated and led a cross-functional initiative that streamlined internal workflows and improved how users discover new features.",
    summary:
      "For product teams launching complex features, I turned scattered announcement requests into a governed framework for creating consistent in-product discovery campaigns.",
    seoDescription:
      "Case study: turning scattered feature-announcement requests in Google SecOps into a governed, self-service feature discovery platform.",
    accent: "#FF8B00",
    accentLight: "#FFD89B",
    bg: "#FDF0E8",
    visualBg: "#F9DEC8",
  },
  {
    id: 2,
    slug: "playbook-loops",
    index: "03",
    title: "Playbook Loops",
    headline: "Unlocking More Powerful Security Automation",
    subtitle: "Designing repeated-action logic for automated response workflows in Google SecOps.",
    impact:
      "A new Playbooks capability that helps security teams repeat actions across multiple entities without duplicating flow steps.",
    roleLabel: "UX Designer · Google SecOps",
    audience: "Security teams building and validating automation and response workflows.",
    challenge:
      "Users needed to perform the same action repeatedly across multiple entities, events, or values — without duplicating steps or overloading the playbook canvas.",
    impactDetail:
      "Designed a new loop model for Playbooks, introducing repeated-action logic, clearer loop boundaries, and simulator support for hierarchical execution results.",
    tags: ["Playbooks", "Workflow Design", "Security UX"],
    workTags: ["Feature UX Design", "Automation Workflows", "Complex Systems"],
    homepageDescription:
      "Introduced repeatable automation workflows, enabling security teams to handle more complex processes with less manual effort.",
    summary:
      "For security teams building automation, I introduced a clear loop model with boundaries and simulator support—enabling repeated actions without duplicating canvas steps.",
    seoDescription:
      "Case study: designing Playbook Loops, a Google SecOps capability for repeating automation actions across multiple entities.",
    accent: "#9F4E73",
    accentLight: "#F5E0EA",
    bg: "#FDF0F4",
    visualBg: "#F0D6E3",
  },
];

export const workPage = {
  eyebrow: "SELECTED WORK",
  heading: "Projects I've shaped, from research to pattern.",
  seoTitle: "Work — Ofek Elkayam",
  seoDescription:
    "Selected product design work by Ofek Elkayam: Unified Filters Pattern, Feature Discovery Management Platform, and Playbook Loops for Google SecOps.",
} as const;

export function getProject(slug: string) {
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
}
