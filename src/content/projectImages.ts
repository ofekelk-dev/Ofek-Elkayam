/**
 * Images used for each project on the homepage and the /work listing.
 * Keyed by project slug (see src/content/projects.ts).
 */
import ufCover from "@/assets/unified-filters/cover.webp";
import ufUdmAfter from "@/assets/unified-filters/udm-after.webp";
import fdDashboard from "@/assets/feature-discovery/dashboard.webp";
import fdCampaignOverview from "@/assets/feature-discovery/campaign-overview.webp";
import plCover from "@/assets/playbook-loops/cover.webp";
import plBranchingLoop from "@/assets/playbook-loops/branching-loop.webp";

export interface ProjectImageSet {
  src: string;
  alt: string;
  secondarySrc: string;
  secondaryAlt: string;
}

export const PROJECT_IMAGES: Record<string, ProjectImageSet> = {
  "unified-filters-pattern": {
    src: ufCover,
    alt: "Unified Filters Pattern in the Google SecOps UDM Query interface",
    secondarySrc: ufUdmAfter,
    secondaryAlt: "Unified Filters applied to a Google SecOps investigation table",
  },
  "feature-discovery-management-platform": {
    src: fdDashboard,
    alt: "Feature Discovery Management Platform dashboard",
    secondarySrc: fdCampaignOverview,
    secondaryAlt: "Feature Discovery Create Campaign configuration screen",
  },
  "playbook-loops": {
    src: plCover,
    alt: "Google SecOps Playbook Designer with the Loops category selected",
    secondarySrc: plBranchingLoop,
    secondaryAlt: "Google SecOps Playbook Designer showing a branching loop workflow",
  },
};
