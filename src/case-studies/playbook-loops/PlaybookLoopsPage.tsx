import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { getProject, PROJECTS } from "@/content/projects";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { usePageMeta } from "@/hooks/usePageMeta";
import { FadeIn } from "@/components/ui/FadeIn";
import { Img } from "@/components/ui/Img";
import { PlaybookLoopsDemo } from "./PlaybookLoopsDemo";
import { ACCENT, ACCENT_LIGHT, ACCENT_MID, LOOP_NODE, SECOPS_DARK } from "./theme";
import coverImage from "@/assets/playbook-loops/cover.webp";
import playbookViewerImage from "@/assets/playbook-loops/playbook-viewer.webp";
import widgetsImage from "@/assets/playbook-loops/widgets.webp";
import caseWallImage from "@/assets/playbook-loops/case-wall.webp";
import challengeBeforeImage from "@/assets/playbook-loops/challenge-before.webp";
import designingForComplexityImage from "@/assets/playbook-loops/designing-for-complexity.webp";
import simulatorImage from "@/assets/playbook-loops/simulator.webp";
import interactionVideo from "@/assets/playbook-loops/interaction.mp4";
import aiAgentsImage from "@/assets/playbook-loops/ai-agents-response.webp";
import aiGeminiImage from "@/assets/playbook-loops/ai-gemini-generate.webp";
import aiMappingImage from "@/assets/playbook-loops/ai-output-mapping.webp";

/** "Playbooks today" — AI capabilities built on the same canvas. Copy is editable here. */
const AI_FEATURES = [
  {
    title: "AI agents and the Response Agent",
    body: "AI Agents became a new category in Step Selection, so agents run as playbook steps next to the deterministic automation analysts already trust. The Triage and Investigation Agent returns a verdict that later steps can branch on, and the Response Agent builds a response plan and runs containment actions, with approval where it matters. Each agent step shows its state, so the playbook stays readable while the agent works.",
    image: aiAgentsImage,
    alt: "Playbook with the Triage and Investigation Agent and Response Agent as steps, branching on the verdict, with the Gemini Investigation panel showing a response plan",
  },
  {
    title: "Generating playbooks with Gemini",
    body: "Analysts describe the playbook they need in plain language. Gemini generates the triggers, actions, blocks and conditions, shows a preview to review and refine, and the same prompt flow edits existing playbooks through Edit with Gemini.",
    image: aiGeminiImage,
    alt: "Create playbook with Gemini: a natural-language prompt on the left and a generated playbook preview on the canvas",
  },
  {
    title: "The AI Output Mapping step",
    body: "Agent responses are free text, but playbooks run on fields. The AI Output Mapping step turns an agent's response into structured outputs, such as verdict, confidence and malicious IOCs, that later steps, conditions and loops can use.",
    image: aiMappingImage,
    alt: "AI Output Mapping step selected on the canvas with its configuration panel mapping agent output to structured fields",
  },
] as const;


const P = getProject("playbook-loops");
const PREV = PROJECTS[P.id - 1];

/* ── Shared layout helpers ─────────────────────────────── */

function SectionLabel({ n, label }: { n: string; label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "40px" }}>
      <span style={{ fontSize: "0.65rem", color: "#aaa", letterSpacing: "0.1em", fontWeight: 500 }}>{n}</span>
      <span style={{ fontSize: "0.75rem", color: "#888", letterSpacing: "0.08em", fontWeight: 500, textTransform: "uppercase" as const }}>{label}</span>
    </div>
  );
}

function Callout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ borderLeft: `3px solid ${ACCENT}`, paddingLeft: "20px", marginTop: "28px" }}>
      <p style={{ fontSize: "0.95rem", color: "#444", lineHeight: 1.75, fontWeight: 300, fontStyle: "italic", margin: 0 }}>
        {children}
      </p>
    </div>
  );
}

/* ── Screenshot placeholder ────────────────────────────── */

function ScreenshotPlaceholder({ label, height = 360 }: { label: string; height?: number }) {
  return (
    <div style={{
      width: "100%", height,
      background: SECOPS_DARK.canvas,
      borderRadius: 20,
      border: `1px solid ${ACCENT}30`,
      position: "relative", overflow: "hidden",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14,
    }}>
      {/* Dot grid */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.1 }}>
        <defs>
          <pattern id={`pg-${label.slice(0,6)}`} x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="0.5" cy="0.5" r="0.7" fill={ACCENT} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#pg-${label.slice(0,6)})`} />
      </svg>
      {/* Camera icon */}
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" style={{ position: "relative", opacity: 0.45 }}>
        <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" stroke={ACCENT_MID} strokeWidth="1.5" />
        <circle cx="12" cy="13" r="4" stroke={ACCENT_MID} strokeWidth="1.5" />
      </svg>
      <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: "0.6rem", color: ACCENT_MID, letterSpacing: "0.12em", fontWeight: 600, background: `${ACCENT}12`, border: `1px solid ${ACCENT}28`, padding: "3px 10px", borderRadius: "999px" }}>PRODUCT SCREENSHOT</span>
        <span style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.3)", textAlign: "center", maxWidth: 300, lineHeight: 1.5 }}>{label}</span>
      </div>
    </div>
  );
}

/* ── Section visuals ─────────────────────────────────────
   Diagrams are bespoke SVGs that communicate the design
   concept, not generic illustrations.
   ─────────────────────────────────────────────────────── */

function BeforeAfterSVG() {
  return (
    <svg viewBox="0 0 720 200" fill="none" style={{ width: "100%", height: "auto" }}>
      <rect width="720" height="200" fill={SECOPS_DARK.canvas} rx="14" />
      <text x="150" y="24" fontSize="8.5" fill="rgba(255,255,255,0.2)" textAnchor="middle" fontFamily="monospace">BEFORE</text>
      {[["Enrich hash 1", 50], ["Create ticket 1", 86], ["Enrich hash 2", 122], ["Create ticket 2", 158]].map(([label, y], i) => (
        <g key={i}>
          <rect x="52" y={Number(y) - 14} width="196" height="26" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.7" />
          <text x="150" y={Number(y) + 2} fontSize="8" fill="rgba(255,255,255,0.35)" textAnchor="middle" fontFamily="'Google Sans', sans-serif">{String(label)}</text>
        </g>
      ))}
      <line x1="290" y1="16" x2="290" y2="184" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
      <text x="490" y="24" fontSize="8.5" fill={LOOP_NODE} opacity="0.65" textAnchor="middle" fontFamily="monospace">AFTER — loop</text>
      <rect x="320" y="36" width="340" height="140" rx="8" fill={`${LOOP_NODE}07`} stroke={LOOP_NODE} strokeWidth="0.8" strokeDasharray="4 3" strokeOpacity="0.4" />
      <text x="330" y="30" fontSize="6.5" fill={LOOP_NODE} opacity="0.5" fontFamily="monospace">LOOP</text>
      {[["For Each Loop", 60, true], ["Enrich hash", 96, false], ["Create ticket", 132, false], ["Loop End", 164, true]].map(([label, y, acc], i) => (
        <g key={i}>
          <rect x="335" y={Number(y) - 14} width="170" height="26" rx="6"
            fill={acc ? `${LOOP_NODE}18` : "rgba(255,255,255,0.04)"}
            stroke={acc ? `${LOOP_NODE}55` : "rgba(255,255,255,0.07)"} strokeWidth="0.7" />
          <text x="420" y={Number(y) + 2} fontSize="8" fill={acc ? "#E8B4CD" : "rgba(255,255,255,0.45)"}
            textAnchor="middle" fontFamily="'Google Sans', sans-serif">{String(label)}</text>
        </g>
      ))}
      <text x="560" y="100" fontSize="8" fill={LOOP_NODE} opacity="0.4" textAnchor="middle" fontFamily="monospace">runs per item</text>
    </svg>
  );
}

function LogicBoundarySVG() {
  type Zone = { label: string; sub: string; accent?: boolean; dashed?: boolean; wide?: boolean };
  const zones: Zone[] = [
    { label: "Steps before loop", sub: "runs once", wide: false },
    { label: "Loop Start", sub: "For Each Loop", accent: true },
    { label: "Steps inside loop", sub: "runs per item", dashed: true, wide: true },
    { label: "Loop End", sub: "closes scope", accent: true },
    { label: "Steps after loop", sub: "runs once", wide: false },
  ];
  const widths = [140, 100, 180, 100, 140];
  let x = 20;
  return (
    <svg viewBox="0 0 720 110" fill="none" style={{ width: "100%", height: "auto" }}>
      <rect width="720" height="110" fill={SECOPS_DARK.canvas} rx="14" />
      {zones.map((z, i) => {
        const w = widths[i];
        const cx = x + w / 2;
        const rect = (
          <g key={i}>
            {i > 0 && <line x1={x - 16} y1="55" x2={x} y2="55" stroke={z.accent ? `${LOOP_NODE}60` : "rgba(255,255,255,0.1)"} strokeWidth="1" strokeDasharray="3 2" />}
            <rect x={x} y="28" width={w} height="54" rx="8"
              fill={z.accent ? `${LOOP_NODE}15` : z.dashed ? `${LOOP_NODE}06` : "rgba(255,255,255,0.05)"}
              stroke={z.accent ? `${LOOP_NODE}70` : z.dashed ? `${LOOP_NODE}35` : "rgba(255,255,255,0.09)"}
              strokeWidth={z.accent ? "1" : "0.7"}
              strokeDasharray={z.dashed ? "4 3" : undefined} />
            <text x={cx} y="54" fontSize="8.5" fill={z.accent ? "#E8B4CD" : "rgba(255,255,255,0.65)"}
              textAnchor="middle" fontFamily="'Google Sans', sans-serif" fontWeight={z.accent ? "500" : "400"}>{z.label}</text>
            <text x={cx} y="68" fontSize="6.5" fill={z.accent ? `${LOOP_NODE}80` : "rgba(255,255,255,0.25)"}
              textAnchor="middle" fontFamily="monospace">{z.sub}</text>
          </g>
        );
        x += w + 20;
        return rect;
      })}
    </svg>
  );
}

function SurfaceTabs({ isMobile }: { isMobile: boolean }) {
  type Surface = "Playbook Viewer" | "Case Wall" | "Widgets";
  const SURFACES: Surface[] = ["Playbook Viewer", "Case Wall", "Widgets"];
  const [active, setActive] = useState<Surface>("Playbook Viewer");

  const LABELS: Record<Surface, string> = {
    "Playbook Viewer": "Real Playbook Viewer — For Each Loop node with nested step execution",
    "Case Wall":       "Real Case Wall — loop iteration context and per-item results in the investigation view",
    "Widgets":         "Real Widgets — loop execution status and entity counts across dashboard surfaces",
  };

  return (
    <div>
      <div role="tablist" style={{ display: "flex", borderBottom: "1px solid rgba(0,0,0,0.09)", marginBottom: 28, overflowX: "auto", scrollbarWidth: "none" }}>
        {SURFACES.map(surface => {
          const isActive = active === surface;
          return (
            <button key={surface} role="tab" aria-selected={isActive} onClick={() => setActive(surface)} style={{
              padding: isMobile ? "10px 12px" : "10px 20px", border: "none", background: "transparent",
              fontSize: "0.82rem", fontWeight: isActive ? 600 : 400,
              color: isActive ? ACCENT : "#888",
              borderBottom: `2px solid ${isActive ? ACCENT : "transparent"}`,
              cursor: "pointer", fontFamily: "inherit",
              transition: "color 0.15s", marginBottom: -1, whiteSpace: "nowrap",
            }}>
              {surface}
            </button>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
        >
          {active === "Playbook Viewer" ? (
            <div style={{ borderRadius: 12, overflow: "hidden", boxShadow: "0 12px 48px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)" }}>
              <Img zoomable
                src={playbookViewerImage}
                alt="Google SecOps Playbook Viewer — For Each Loop iteration graph with nested steps"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
          ) : active === "Case Wall" ? (
            <div style={{ borderRadius: 12, overflow: "hidden", boxShadow: "0 12px 48px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)" }}>
              <Img zoomable
                src={caseWallImage}
                alt="Google SecOps Case Wall showing per-iteration VirusTotal hash enrichment results with entity insight expanded"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
          ) : active === "Widgets" ? (
            <div style={{ borderRadius: 12, overflow: "hidden", boxShadow: "0 12px 48px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)" }}>
              <Img zoomable
                src={widgetsImage}
                alt="Google SecOps case overview showing loop iteration context — VirusTotal widget and entity highlights surfaced per iteration"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
          ) : (
            <ScreenshotPlaceholder label={LABELS[active]} height={isMobile ? 260 : 400} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────── */

export default function PlaybookLoopsPage() {
  const { isMobile, isTablet } = useBreakpoint();
  // Text + visual rows stack below desktop width (<1024px) so neither column gets squeezed.
  const stack = isTablet;
  usePageMeta({ title: `${P.title} — Ofek Elkayam`, description: P.seoDescription, path: `/work/${P.slug}` });
  const grid2col = stack ? "1fr" : "1fr 1.6fr";
  const gap2col  = isMobile ? "24px" : stack ? "40px" : "80px";
  const SP = isMobile ? "60px 20px" : "100px 40px";
  const MP = isMobile ? "48px 20px" : "80px 40px";

  const H2 = { fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 400, letterSpacing: "-0.025em", color: "#0D0D0D", lineHeight: 1.3 } as const;
  const Body = { fontSize: "1.05rem", color: "#444", lineHeight: 1.8, fontWeight: 300 } as const;

  return (
    <article style={{ background: "#FFFFFF", color: "#131416" }}>

      {/* ── Hero ── */}
      <section style={{ padding: isMobile ? "100px 20px 60px" : "140px 40px 80px" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "48px" }}>
              <Link to="/work" style={{ fontSize: "0.82rem", color: "#888", textDecoration: "none", display: "flex", alignItems: "center", gap: "6px" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#131416")}
                onMouseLeave={e => (e.currentTarget.style.color = "#888")}
              ><ArrowLeft size={13} /> Work</Link>
              <span style={{ color: "#ddd" }}>/</span>
              <span style={{ fontSize: "0.82rem", color: "#bbb" }}>Playbook Loops</span>
            </div>
          </FadeIn>

          <div style={{ display: "grid", gridTemplateColumns: stack ? "1fr" : "1fr 1fr", gap: isMobile ? "40px" : stack ? "48px" : "72px", alignItems: "start" }}>
            <div>
              <FadeIn delay={0.05}>
                <p style={{ fontSize: "0.7rem", color: ACCENT, letterSpacing: "0.12em", fontWeight: 600, marginBottom: "20px" }}>{P.title}</p>
              </FadeIn>
              <FadeIn delay={0.1}>
                <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 3.6rem)", fontWeight: 500, lineHeight: 1.08, letterSpacing: "0", color: "#0D0D0D", marginBottom: "14px" }}>
                  {P.headline}
                </h1>
              </FadeIn>
              <FadeIn delay={0.13}>
                <p style={{ fontSize: "clamp(1.1rem, 2vw, 1.4rem)", color: "#888", lineHeight: 1.4, fontWeight: 300, letterSpacing: "-0.01em", marginBottom: "28px" }}>
                  Bringing iteration into a visual automation builder
                </p>
              </FadeIn>
              <FadeIn delay={0.16}>
                <p style={{ ...Body, maxWidth: "420px" }}>
                  I designed Playbook Loops, a new Google SecOps capability that lets users repeat actions across multiple entities or list items inside the existing Playbook Designer.
                </p>
              </FadeIn>
            </div>
            <FadeIn delay={0.2}>
              <div style={{ borderRadius: 16, overflow: "hidden", background: ACCENT_LIGHT, padding: isMobile ? "10px" : "14px", boxShadow: "0 24px 80px rgba(0,0,0,0.14), 0 2px 12px rgba(0,0,0,0.06)" }}>
                <Img zoomable
                  priority
                  src={coverImage}
                  alt="Google SecOps Playbook Designer with Loops tab selected — showing For Each Loop, Continue, and Break steps alongside a canvas with Loop Start and Loop End nodes"
                  style={{ width: "100%", height: "auto", objectFit: "contain", display: "block", borderRadius: 10 }}
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Project overview ── */}
      <section style={{ padding: isMobile ? "40px 20px" : "56px 40px", background: "#FFFFFF" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn>
            <div style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "repeat(2, minmax(0, 1fr))" : "repeat(4, 1fr)",
              borderTop: "1px solid rgba(0,0,0,0.08)",
              borderBottom: "1px solid rgba(0,0,0,0.08)",
            }}>
              {[
                { label: "Role", value: "Lead Product Designer" },
                { label: "Timeline", value: "12 months" },
                { label: "Team", value: "Product Manager, Engineering Team, UX Design Team" },
                { label: "Scope", value: "Complex workflows, Interaction design, Automation" },
              ].map((item, index) => (
                <div key={item.label} style={{
                  padding: isMobile ? "22px 16px" : "26px 24px",
                  borderLeft: index % (isMobile ? 2 : 4) === 0 ? "none" : "1px solid rgba(0,0,0,0.08)",
                  borderTop: isMobile && index > 1 ? "1px solid rgba(0,0,0,0.08)" : "none",
                }}>
                  <p style={{ color: "#999", letterSpacing: "0.1em", fontWeight: 500, marginBottom: "8px" }}>
                    {item.label.toUpperCase()}
                  </p>
                  <p style={{ color: "#131416", lineHeight: 1.5, fontWeight: 400 }}>{item.value}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 01 The Challenge ── */}
      <section style={{ padding: SP, background: "#F8F7F4" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn><SectionLabel n="01" label="The Challenge" /></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: grid2col, gap: gap2col, alignItems: "start" }}>
            <div>
              <FadeIn delay={0.05}>
                <h2 style={H2}>Automation stopped where repetition began</h2>
                <Callout>
                  The challenge wasn't adding "For Each." It was introducing iteration without making an already-complex automation model harder to understand.
                </Callout>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p style={{ ...Body, marginTop: "28px", marginBottom: "20px" }}>
                  Playbooks could automate complex workflows, but couldn't repeat the same sequence independently across multiple items.
                </p>
                <p style={Body}>
                  For example, analysts could create one ticket containing multiple malicious hashes, but couldn't easily create a separate ticket for each hash.
                </p>
              </FadeIn>
            </div>
            <FadeIn delay={0.15}>
              <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.12), 0 2px 12px rgba(0,0,0,0.06)" }}>
                <Img zoomable
                  src={challengeBeforeImage}
                  alt="Playbook canvas before loops — flat linear steps with branching, no iteration structure"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── 02 The Use Case ── */}
      <section style={{ padding: SP, background: "#FFFFFF" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn><SectionLabel n="02" label="The Use Case" /></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: grid2col, gap: gap2col, alignItems: "start" }}>
            <div>
              <FadeIn delay={0.05}>
                <h2 style={H2}>Define once. Repeat with context.</h2>
              </FadeIn>
              <FadeIn delay={0.1}>
                <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginTop: "28px" }}>
                <div style={{ background: "rgba(0,0,0,0.02)", border: "1px solid rgba(0,0,0,0.07)", borderRadius: "12px", padding: "20px 24px" }}>
                  <p style={{ fontSize: "0.62rem", color: "#bbb", letterSpacing: "0.1em", fontWeight: 600, marginBottom: "10px" }}>BEFORE</p>
                  <p style={{ fontSize: "0.95rem", color: "#555", lineHeight: 1.65, margin: 0 }}>
                    Multiple malicious hashes → Create Ticket → one combined ticket
                  </p>
                </div>
                <div style={{ background: ACCENT_LIGHT, border: `1px solid ${ACCENT_MID}55`, borderRadius: "12px", padding: "20px 24px" }}>
                  <p style={{ fontSize: "0.62rem", color: ACCENT, letterSpacing: "0.1em", fontWeight: 600, marginBottom: "10px" }}>WITH LOOPS</p>
                  <p style={{ fontSize: "0.95rem", color: "#131416", lineHeight: 1.65, margin: 0 }}>
                    Multiple malicious hashes → For Each → Create Ticket → one ticket per hash
                  </p>
                </div>
                <p style={{ ...Body, fontSize: "0.9rem" }}>
                  Loops needed to support entities and dynamic lists while keeping each iteration's execution context predictable.
                </p>
              </div>
              </FadeIn>
            </div>
            <FadeIn delay={0.15}><BeforeAfterSVG /></FadeIn>
          </div>
        </div>
      </section>

      {/* ── 03 The Mental Model ── */}
      <section style={{ padding: SP, background: "#F8F7F4" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn><SectionLabel n="03" label="The Mental Model" /></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: grid2col, gap: gap2col, alignItems: "start" }}>
            <div>
              <FadeIn delay={0.05}>
                <h2 style={H2}>What does a loop look like on a canvas?</h2>
                <Callout>
                  Extend the existing grammar instead of creating a parallel one.
                </Callout>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p style={{ ...Body, marginTop: "28px", marginBottom: "20px" }}>
                  A loop isn't another action — it <em>contains</em> actions.
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
                  {["Loop Start", "→", "Actions", "→", "Loop End"].map((s, i) => (
                    s === "→"
                      ? <span key={i} style={{ color: "#bbb", fontSize: "0.9rem" }}>→</span>
                      : <span key={i} style={{ fontSize: "0.82rem", fontWeight: 500, color: s.includes("Loop") ? ACCENT : "#444", background: s.includes("Loop") ? ACCENT_LIGHT : "rgba(0,0,0,0.04)", border: `1px solid ${s.includes("Loop") ? ACCENT_MID + "60" : "rgba(0,0,0,0.08)"}`, padding: "5px 12px", borderRadius: "8px" }}>{s}</span>
                  ))}
                </div>
                <p style={Body}>
                  I extended the existing interaction model: users add For Each Loop from Step Selection, then place actions inside it. The canvas model didn't change — the scope did.
                </p>
              </FadeIn>
            </div>
            <div>
              <FadeIn delay={0.15}><LogicBoundarySVG /></FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ── 04 The Interaction ── */}
      <section style={{ padding: SP, background: "#FFFFFF" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn><SectionLabel n="04" label="The Interaction" /></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: grid2col, gap: gap2col, alignItems: "start" }}>
            <div>
              <FadeIn delay={0.05}>
                <h2 style={H2}>Making complex behavior feel familiar</h2>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p style={{ ...Body, marginTop: "28px", marginBottom: "20px" }}>
                  Loops became a category alongside Triggers, Actions, Flow, and Blocks — using Uno Lipstick to distinguish loop-related steps from the rest of the canvas.
                </p>
                <p style={Body}>
                  Adding a loop automatically creates Start and End boundaries. Users then place existing actions between them using the same step-selection flow they already know.
                </p>
              </FadeIn>
            </div>
            <FadeIn delay={0.15}>
              <div>
                <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.10), 0 2px 12px rgba(0,0,0,0.05)" }}>
              <video
                src={interactionVideo}
                autoPlay
                loop
                muted
                playsInline
                controls
                preload="metadata"
                aria-label="Playbook Loops walkthrough: adding a For Each Loop, placing an AI agent inside it, configuring the loop and running the simulator"
                style={{ width: "100%", display: "block", background: "#111" }}
              />
                </div>
                <p style={{ fontSize: "0.78rem", color: "#999", marginTop: "14px", lineHeight: 1.6, fontWeight: 300 }}>
                  Loops extend the existing Step Selection model with a new category and a distinct Uno Lipstick visual language.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Interactive Demo ── */}
      <section style={{ padding: SP, background: "#F8F7F4", overflowX: "hidden" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn>
            <div style={{ marginBottom: "48px" }}>
              <SectionLabel n="" label="Interactive Demo" />
              <h2 style={{ ...H2, marginBottom: "12px" }}>Try adding a loop</h2>
              <p style={{ fontSize: "1rem", color: "#666", fontWeight: 300, maxWidth: "520px" }}>
                Open Step Selection → Loops → Add For Each Loop → place an action inside.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <PlaybookLoopsDemo />
          </FadeIn>
        </div>
      </section>

      {/* ── Simulator ── */}
      <section style={{ padding: SP, background: "#FFFFFF" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn><SectionLabel n="07" label="Simulator" /></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: grid2col, gap: gap2col, alignItems: "start" }}>
            <div>
              <FadeIn delay={0.05}>
                <h2 style={H2}>Extending the simulator for loop execution</h2>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p style={{ ...Body, marginTop: "28px" }}>
                  Supporting loops meant rethinking how execution appeared in the Playbook Simulator. I introduced hierarchy between loop iterations and their nested steps, and reversed the step loading direction to make the execution sequence easier to follow.
                </p>
              </FadeIn>
            </div>
            <FadeIn delay={0.15}>
              <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.12), 0 2px 12px rgba(0,0,0,0.06)" }}>
              <Img zoomable
                src={simulatorImage}
                alt="Google SecOps Playbook Simulator showing loop iteration results — For Each Loop with hierarchical execution log and per-iteration step breakdown"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Beyond the Canvas ── */}
      <section style={{ padding: SP, background: "#F8F7F4" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn><SectionLabel n="06" label="Beyond the Canvas" /></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: grid2col, gap: gap2col, alignItems: "start" }}>
            <div>
              <FadeIn delay={0.05}>
                <h2 style={H2}>The loop doesn't end on the canvas</h2>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p style={{ ...Body, marginTop: "28px" }}>
                  Iteration had to remain understandable during execution and investigation. Loop context surfaces across the investigation views analysts rely on after a playbook runs.
                </p>
              </FadeIn>
            </div>
            <FadeIn delay={0.15}>
              <SurfaceTabs isMobile={isMobile} />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── 05 Designing for Complexity ── */}
      <section style={{ padding: SP, background: "#FFFFFF" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn><SectionLabel n="05" label="Designing for Complexity" /></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: grid2col, gap: gap2col, alignItems: "start" }}>
            <div>
              <FadeIn delay={0.05}>
                <h2 style={H2}>The real challenge was context</h2>
                <Callout>"What data is this action operating on right now?"</Callout>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p style={{ ...Body, marginTop: "28px", marginBottom: "20px" }}>
                  Once actions repeat, users must understand what each action operates on. The design needed predictable execution scope.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {[
                  "Entities vs dynamic lists",
                  "Current iteration context",
                  "Nested blocks and conditional logic",
                  "Continue and Break behavior",
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: ACCENT, marginTop: "9px", flexShrink: 0 }} />
                    <span style={{ fontSize: "0.95rem", color: "#444", lineHeight: 1.65, fontWeight: 300 }}>{item}</span>
                  </div>
                ))}
              </div>
              </FadeIn>
            </div>
            <FadeIn delay={0.15}>
              <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.12), 0 2px 12px rgba(0,0,0,0.06)" }}>
              <Img zoomable
                src={designingForComplexityImage}
                alt="Google SecOps Playbook Designer — For Each Loop node selected with configuration panel open showing Loop type and Entities parameters"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── 08 Outcome ── */}
      <section style={{ padding: SP, background: "#F8F7F4" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn><SectionLabel n="08" label="Outcome" /></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: grid2col, gap: gap2col, alignItems: "start", marginBottom: "56px" }}>
            <FadeIn delay={0.05}>
              <h2 style={H2}>Removing a sales blocker</h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p style={Body}>
                Loops addressed a critical capability gap for potential customers, removing a key sales blocker and making the platform a stronger fit for complex automation needs.
              </p>
            </FadeIn>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(3, minmax(0, 1fr))",
              borderTop: `1px solid ${ACCENT}35`,
              borderBottom: `1px solid ${ACCENT}35`,
              marginBottom: isMobile ? "48px" : "64px",
            }}
          >
            {[
              { value: "354", label: "Customers" },
              { value: "12.24", label: "Average steps per playbook" },
              { value: "1", label: "Reported bug" },
            ].map((metric, index) => (
              <FadeIn key={metric.label} delay={0.1 + index * 0.06}>
                <div
                  style={{
                    padding: isMobile ? "26px 0" : "34px 28px",
                    borderLeft: !isMobile && index > 0 ? `1px solid ${ACCENT}35` : "none",
                    borderTop: isMobile && index > 0 ? `1px solid ${ACCENT}35` : "none",
                  }}
                >
                  <p
                    style={{
                      margin: "0 0 8px",
                      color: ACCENT,
                      fontSize: "clamp(2rem, 4vw, 3.25rem)",
                      fontWeight: 400,
                      lineHeight: 1,
                      letterSpacing: "-0.045em",
                    }}
                  >
                    {metric.value}
                  </p>
                  <p
                    style={{
                      margin: 0,
                      color: "#666",
                      fontSize: "0.78rem",
                      fontWeight: 500,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}
                  >
                    {metric.label}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.15}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: grid2col,
                gap: gap2col,
                alignItems: "start",
              }}
            >
              <h3
                style={{
                  fontSize: "clamp(1.2rem, 2vw, 1.55rem)",
                  fontWeight: 400,
                  lineHeight: 1.35,
                  letterSpacing: "0",
                  color: "#131416",
                  margin: 0,
                }}
              >
                Customer feedback &amp; next steps
              </h3>
              <p style={Body}>
                Customer feedback surfaced the need to iterate over JSON arrays, establishing a clear next step for the Loops capability.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── 09 Playbooks today ── */}
      <section style={{ padding: SP, background: "#FFFFFF" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn><SectionLabel n="09" label="Playbooks today" /></FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: grid2col, gap: gap2col, alignItems: "start", marginBottom: isMobile ? "48px" : "72px" }}>
            <FadeIn delay={0.05}>
              <h2 style={H2}>Implementing AI agents and features</h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p style={Body}>
                Loops gave playbooks a structure for repeating work. The next step was bringing AI into the same canvas, so agents and generated steps stay visible, configurable and traceable like every other part of the playbook.
              </p>
            </FadeIn>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: isMobile ? "56px" : "88px" }}>
            {AI_FEATURES.map((f, i) => (
              <div key={f.title} style={{ display: "grid", gridTemplateColumns: grid2col, gap: gap2col, alignItems: "start", borderTop: `1px solid ${ACCENT}30`, paddingTop: isMobile ? "28px" : "36px" }}>
                <FadeIn delay={0.05}>
                  <p style={{ margin: "0 0 10px", fontSize: "0.78rem", fontWeight: 500, letterSpacing: "0.06em", color: ACCENT }}>{String(i + 1).padStart(2, "0")}</p>
                  <h3 style={{ fontSize: "clamp(1.2rem, 2vw, 1.55rem)", fontWeight: 400, lineHeight: 1.35, color: "#131416", margin: "0 0 18px" }}>{f.title}</h3>
                  <p style={{ ...Body, margin: 0 }}>{f.body}</p>
                </FadeIn>
                <FadeIn delay={0.12}>
                  <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 24px 80px rgba(0,0,0,0.12), 0 2px 12px rgba(0,0,0,0.06)" }}>
                    <Img zoomable src={f.image} alt={f.alt} style={{ width: "100%", height: "auto", display: "block" }} />
                  </div>
                </FadeIn>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom nav ── */}
      <section style={{ padding: MP, background: "#F8F7F4", borderTop: "1px solid rgba(0,0,0,0.07)" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "flex-start" : "center", justifyContent: "space-between", gap: "24px" }}>
            <div>
              <Link to={`/work/${PREV.slug}`}
                style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "20px", background: "#FFFFFF", borderRadius: "16px", padding: "20px 24px", border: "1px solid rgba(0,0,0,0.08)", boxShadow: "0 2px 16px rgba(0,0,0,0.04)", transition: "box-shadow 0.25s, transform 0.25s", maxWidth: "320px" }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 8px 40px rgba(0,0,0,0.1)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.04)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <ArrowLeft size={16} color="#888" />
                <div>
                  <p style={{ fontSize: "0.65rem", color: "#aaa", letterSpacing: "0.1em", marginBottom: "4px" }}>PREVIOUS</p>
                  <p style={{ fontSize: "0.9rem", fontWeight: 500, color: "#131416", letterSpacing: "-0.01em", lineHeight: 1.3 }}>{PREV.title}</p>
                </div>
              </Link>
            </div>
            <Link to="/work"
              style={{ textDecoration: "none", color: "#888", fontSize: "0.82rem", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#131416")}
              onMouseLeave={e => (e.currentTarget.style.color = "#888")}
            >All projects</Link>
            <div />
          </div>
        </div>
      </section>

    </article>
  );
}
