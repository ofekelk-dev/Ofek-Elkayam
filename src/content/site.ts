/**
 * Global site content: name, contact details and navigation.
 * Edit these values to update the header, footer and contact actions everywhere.
 */

export const site = {
  name: "Ofek Elkayam",
  email: "ofekelk@gmail.com",
  linkedInUrl: "https://www.linkedin.com/in/ofekelkayam",
  /**
   * CV / résumé PDF. The file lives in /public, so replacing
   * public/Ofek-Elkayam-Resume-2026.pdf (or changing this path) updates the link.
   */
  cvUrl: `${import.meta.env.BASE_URL}Ofek-Elkayam-Resume-2026.pdf`,
  copyright: "© 2026 Ofek Elkayam",
} as const;

/** In-page anchors shown in the navigation (they scroll on the homepage). */
export const navAnchors = [
  { label: "Speaking", anchor: "teaching" },
  { label: "About", anchor: "about" },
  { label: "Experience", anchor: "experience" },
  { label: "Contact", anchor: "contact" },
] as const;

export const footer = {
  eyebrow: "07 — CONTACT",
  heading: "Let's work together.",
  ctaLabel: "Get in touch",
  ctaCopiedLabel: "Email copied!",
  linkedInLabel: "LinkedIn",
  cvLabel: "View my CV",
} as const;
