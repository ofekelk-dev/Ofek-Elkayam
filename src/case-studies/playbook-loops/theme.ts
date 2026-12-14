/** Playbook Loops case-study palette ("Uno Lipstick"). */
export const ACCENT = "#9F4E73";
export const ACCENT_LIGHT = "#F5E0EA";
export const ACCENT_MID = "#C98BAA";

/**
 * Google SecOps "new dark" product theme, used by the coded mock-ups on this
 * page (interactive demo + diagrams): near-black neutrals instead of navy,
 * softer category colors.
 */
export const SECOPS_DARK = {
  canvas: "#141416",
  panel: "#1C1C1F",
  surface: "#26262A",
  surfaceHover: "#2E2E33",
  border: "rgba(255,255,255,0.10)",
  hairline: "rgba(255,255,255,0.06)",
  text: "#E8E8EA",
  textMuted: "#A0A0A8",
  textFaint: "#6E6E76",
  primary: "#A8C7FA",
  onPrimary: "#0B1D3A",
  success: "#81C995",
  cardBody: "#F2EFF0",
  cardText: "#3C3C40",
} as const;

/** Step Selection category colors in the new dark theme. */
export const STEP_COLORS = {
  Triggers: "#FDD663",
  Actions: "#A8C7FA",
  Flow: "#C58AF9",
  Blocks: "#6FD3C2",
  Loops: "#C25A8C", // same pink as LOOP_NODE
  "AI Agents": "#E3E3E3",
} as const;

/** Loop node color on the canvas (softer than the old neon pink). */
export const LOOP_NODE = "#C25A8C";
