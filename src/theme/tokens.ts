/**
 * Design tokens — the single place for the portfolio's shared colors, type,
 * layout and motion values. The same values are mirrored as CSS variables in
 * src/styles/index.css (`--color-*`) so they can also be used from Tailwind
 * classes, e.g. `text-ink` or `bg-surface-warm`.
 *
 * Case-study accent colors live with each project in src/content/projects.ts.
 */

export const colors = {
  /** Primary text / logo */
  ink: "#131416",
  /** Display headlines */
  inkStrong: "#0D0D0D",
  /** Section headings */
  heading: "#111",
  body: "#444",
  bodySoft: "#555",
  muted: "#666",
  subtle: "#777",
  faint: "#888",
  quiet: "#999",
  /** Section numbers / eyebrow labels */
  label: "#aaa",
  white: "#FFFFFF",
  /** Warm off-white used for alternating sections */
  surfaceWarm: "#F8F7F4",
  hairline: "rgba(0,0,0,0.07)",
  border: "#EBEBEB",
} as const;

export const fonts = {
  sans: "'Google Sans', sans-serif",
  /** Root shell stack (Inter is only a fallback name; it is not loaded). */
  shell: "'Google Sans', 'Inter', sans-serif",
} as const;

export const layout = {
  /** Max content width for page sections */
  content: "1160px",
  /** Max width of the navigation bar */
  nav: "1200px",
  navHeight: "68px",
  /** Responsive breakpoints used by useBreakpoint() */
  mobileMax: 767,
  tabletMax: 1023,
} as const;

export const motion = {
  /** Standard easing curve used across the site */
  ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
} as const;

/** Section heading style shared by the homepage sections (02–06). */
export const sectionHeading = {
  fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
  fontWeight: 400,
  color: colors.heading,
  letterSpacing: "0",
  fontFamily: fonts.sans,
} as const;

/** Small numbered eyebrow ("01", "02", …) next to homepage headings. */
export const sectionNumber = {
  fontSize: "0.7rem",
  color: colors.label,
  letterSpacing: "0.12em",
  fontWeight: 500,
} as const;
