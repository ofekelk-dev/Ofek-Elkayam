/**
 * Site-wide settings used at build time (SEO tags, sitemap, robots.txt).
 * Page-level titles/descriptions live in src/content/.
 */
export const siteConfig = {
  /** Public URL of the production site, without a trailing slash. */
  url: "https://www.ofekelkayam.com",
  /** Default <title> and Open Graph title. */
  title: "Ofek Elkayam",
  /** Default meta description (copied from the original Figma Make site settings). */
  description:
    "Showcases a professional UX portfolio with a clean, minimal design, highlighting projects, personal insights, and user-centered design principles.",
  language: "en",
  /**
   * The original Figma Make site was published with "noindex, nofollow".
   * Set to `false` to keep it hidden from search engines.
   */
  allowIndexing: true,
} as const;
