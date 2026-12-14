/**
 * Homepage copy. Each export maps to one section on the homepage.
 * Edit the text here; layout and styling live in src/components/home/.
 */

export const hero = {
  /** Each array item is rendered on its own line. */
  headlineLines: ["I'm Ofek, a", "product designer", "at Google SecOps."],
  intro:
    "I design clarity into complex product workflows — shaping design systems, reusable patterns, and enterprise flows that help teams make sense of complexity.",
} as const;

export const selectedWork = {
  number: "01",
  heading: "Selected work",
  viewAllLabel: "View all work",
} as const;

export const teaching = {
  number: "02",
  heading: "Sharing my experience and knowledge",
  lead:
    "I've given UX lectures at Product Experts, speaking with people from the industry about product design, UX/UI decision-making, and how product managers and product designers can work better together.",
  secondary:
    "I also mentor high-school students through Yemin Orde, helping make the design field feel more accessible and human.",
  photoAlt: "Ofek giving a UX lecture at Product Experts",
} as const;

export const about = {
  number: "03",
  heading: "I do my best work with people I can think with.",
  lead:
    "I like being part of a team where ideas move back and forth — where collaboration makes the work sharper, more thoughtful, and more human.",
  secondary:
    "At the same time, I'm comfortable owning a process end to end: turning ambiguity into structure, moving independently, and bringing others in when the work can benefit from more perspectives.",
} as const;

export const peerFeedback = {
  number: "04",
  heading: "Colleague feedback",
  intro: "A few fragments from past collaborations and annual feedback.",
  quotes: [
    { text: "Turns complexity into clear, practical design decisions.", label: "Annual review · Product Manager", accent: "#B9BAFD", rotate: "-1.2deg" },
    { text: "Brings structure to ambiguous product problems.", label: "Annual review · UX Lead Manager", accent: "#FF8B00", rotate: "1deg" },
    { text: "Balances strong visual craft with systems-level thinking.", label: "Annual review · Senior Product Designer", accent: "#FEB2F0", rotate: "-0.6deg" },
    { text: "Creates clarity across teams, not just screens.", label: "Annual review · Cross-functional Partner", accent: "#F8F880", rotate: "1.4deg" },
    { text: "Notices the small details that make complex workflows feel easier.", label: "Annual review · Engineering Partner", accent: "#B9BAFD", rotate: "-0.8deg" },
  ],
} as const;

export const outsideOfWork = {
  number: "05",
  heading: "Outside of work",
  lead:
    "Outside of product design, I'm drawn to slow, tactile practices — yoga, pottery, jewelry design, drawing, and more.",
  secondary:
    "They all ask for the same kind of attention I bring to design: noticing the small things, understanding how systems hold together, and caring about how something feels.",
} as const;

export const experience = {
  number: "06",
  heading: "Experience, in short",
  items: [
    {
      role: "Product Designer",
      org: "Google SecOps",
      detail:
        "Enterprise security tools, filtering frameworks, feature adoption platforms, automation workflows, design systems, and complex product flows.",
    },
    {
      role: "Creative Designer",
      org: "Moveo Creative · 2022–2024",
      detail:
        "Led projects from concept to handoff across UX research, web design, motion graphics, and client-facing creative work.",
    },
    {
      role: "UX/UI Designer",
      org: "Fine Line · 2021–2022",
      detail: "Designed web and UX projects from research to live sites for business and non-profit clients.",
    },
    {
      role: "Visual Communication",
      org: "Educational Background",
      detail: "Formal training in typography, composition, storytelling, and visual systems thinking.",
    },
    {
      role: "Focus areas",
      org: "",
      detail:
        "Enterprise UX · Security workflows · Automation · Design systems · Product platforms · Web design · Motion · Visual systems",
    },
  ],
} as const;
