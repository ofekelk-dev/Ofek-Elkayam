import { Link } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { usePageMeta } from "@/hooks/usePageMeta";
import { getProject, PROJECTS } from "@/content/projects";
import { FadeIn } from "@/components/ui/FadeIn";
import { Img } from "@/components/ui/Img";
import FilterDemo from "./FilterDemo";
import unifiedPatternNew from "@/assets/unified-filters/unified-pattern.webp";
import udmAfterScreenshot from "@/assets/unified-filters/udm-after.webp";
import filterValueSelection from "@/assets/unified-filters/filter-value-selection.webp";
import unifiedFiltersCover from "@/assets/unified-filters/cover.webp";

const P = getProject("unified-filters-pattern");
const NEXT = PROJECTS[P.id + 1];

/* ── Section label ───────────────────────────────── */
function SectionLabel({ n, label }: { n: string; label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "40px" }}>
      <span style={{ fontSize: "0.65rem", color: "#aaa", letterSpacing: "0.1em", fontWeight: 500 }}>{n}</span>
      <span style={{ fontSize: "0.75rem", color: "#888", letterSpacing: "0.08em", fontWeight: 500, textTransform: "uppercase" }}>{label}</span>
    </div>
  );
}

/* ── Page ────────────────────────────────────────── */
export default function UnifiedFiltersPage() {
  const { isMobile, isTablet } = useBreakpoint();
  // Text + visual rows stack below desktop width (<1024px) so neither column gets squeezed.
  const stack = isTablet;
  usePageMeta({ title: `${P.title} — Ofek Elkayam`, description: P.seoDescription, path: `/work/${P.slug}` });
  return (
    <article style={{ background: "#FFFFFF", color: "#131416" }}>

      {/* ── Hero ─────────────────────────────────── */}
      <section style={{ padding: isMobile ? "100px 20px 60px" : "140px 40px 80px" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "48px" }}>
              <Link to="/work" style={{
                fontSize: "0.82rem", color: "#888", textDecoration: "none",
                display: "flex", alignItems: "center", gap: "6px",
                transition: "color 0.2s",
              }}
                onMouseEnter={e => (e.currentTarget.style.color = "#131416")}
                onMouseLeave={e => (e.currentTarget.style.color = "#888")}
              >
                <ArrowLeft size={13} /> Work
              </Link>
              <span style={{ color: "#ddd" }}>/</span>
              <span style={{ fontSize: "0.82rem", color: "#bbb" }}>Unified Filters Pattern</span>
            </div>
          </FadeIn>

          <div style={{ display: "grid", gridTemplateColumns: stack ? "1fr" : "1fr 1fr", gap: isMobile ? "40px" : stack ? "48px" : "80px", alignItems: "center" }}>
            <div>
              <FadeIn delay={0.05}>
                <p style={{ fontSize: "0.7rem", color: P.accent, letterSpacing: "0.12em", fontWeight: 600, marginBottom: "20px" }}>
                  {P.title}
                </p>
              </FadeIn>
              <FadeIn delay={0.1}>
                <h1 style={{
                  fontSize: "clamp(2.4rem, 5vw, 4rem)",
                  fontWeight: 500,
                  lineHeight: 1.08,
                  letterSpacing: "0",
                  color: "#0D0D0D",
                  marginBottom: "24px",
                }}>
                  {P.headline}
                </h1>
              </FadeIn>
              <FadeIn delay={0.15}>
                <p style={{ fontSize: "1.1rem", color: "#555", lineHeight: 1.7, fontWeight: 300, maxWidth: "420px", marginBottom: "32px" }}>
                  {P.subtitle}
                </p>
              </FadeIn>
              <FadeIn delay={0.2}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {P.tags.map(tag => (
                    <span key={tag} style={{
                      fontSize: "0.72rem", color: P.accent,
                      background: `${P.accentLight}30`,
                      border: `1px solid ${P.accentLight}80`,
                      padding: "5px 12px", borderRadius: "999px", fontWeight: 500,
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </FadeIn>
            </div>

            {/* Hero visual */}
            <FadeIn delay={0.2}>
              <div style={{
                borderRadius: "20px",
                overflow: "hidden",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 16px 52px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.05)",
              }}>
                <Img zoomable
                  priority
                  src={udmAfterScreenshot}
                  alt="Redesigned Unified Filters Pattern in Google SecOps"
                  style={{ width: "100%", height: "auto", objectFit: "contain", display: "block" }}
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Project overview ─────────────────────── */}
      <section style={{ padding: isMobile ? "40px 20px" : "56px 40px", background: "#FFFFFF" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn>
            <div style={{
              display: "grid", gridTemplateColumns: isMobile ? "repeat(2, minmax(0, 1fr))" : "repeat(4, 1fr)",
              borderTop: "1px solid rgba(0,0,0,0.08)",
              borderBottom: "1px solid rgba(0,0,0,0.08)",
            }}>
              {[
                { label: "Role", value: "Lead UX Designer" },
                { label: "Timeline", value: "12+ months" },
                { label: "Scope", value: "User Research, UX Patterns, Component Design" },
                { label: "Team", value: "UX Team, Engineering Team" },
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

      {/* ── One-line statement ────────────────────── */}
      <section style={{ padding: isMobile ? "48px 20px" : "80px 40px", background: "#F8F7F4" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn>
            <p style={{
              fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)",
              fontWeight: 400,
              lineHeight: 1.3,
              letterSpacing: "-0.03em",
              color: "#0D0D0D",
              maxWidth: "860px",
              borderLeft: `4px solid ${P.accentLight}`,
              paddingLeft: "28px",
            }}>
              Designing one clear place to search, filter, and act across complex investigation tables.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── The Problem ──────────────────────────── */}
      <section style={{ padding: isMobile ? "60px 20px" : "100px 40px", background: "#F8F7F4" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn>
            <SectionLabel n="01" label="The Problem" />
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: stack ? "1fr" : "1fr 1.6fr", gap: isMobile ? "24px" : stack ? "40px" : "80px", alignItems: "start" }}>
            <FadeIn delay={0.05}>
              <p style={{
                fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
                fontWeight: 400,
                lineHeight: 1.4,
                letterSpacing: "-0.025em",
                color: "#0D0D0D",
              }}>
                Fragmented. Inconsistent. Impossible to scale.
              </p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p style={{ fontSize: "1.05rem", color: "#444", lineHeight: 1.8, fontWeight: 300 }}>
                The problem wasn't just filtering. Across SecOps, filtering experiences had become fragmented,
                inconsistent, and difficult to scale. More than 20 filtering patterns existed across the product,
                creating a fractured user experience and duplicated development efforts.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Research Findings ────────────────────── */}
      <section style={{ padding: isMobile ? "60px 20px" : "100px 40px" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn>
            <SectionLabel n="02" label="Research Findings" />
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2, minmax(0, 1fr))" : "repeat(3, 1fr)", gap: "16px" }}>
            {[
              {
                title: "Mental Models",
                body: "Users expected filtering to work like familiar tools — persistent, visible, and directly tied to the data they were scanning.",
              },
              {
                title: "Page Hierarchy",
                body: "Filters placed too far from table content broke the connection between what was filtered and what was displayed.",
              },
              {
                title: "Aggregation vs. Filtering",
                body: "Users often confused aggregation controls with filters, leading to unexpected table state changes during investigations.",
              },
              {
                title: "Table Density and Reflow",
                body: "Applying filters often caused columns to reflow unexpectedly, disrupting reading flow on dense security event tables.",
              },
              {
                title: "Composite vs. Single Chips",
                body: "Multi-value filters needed to collapse into composite chips while remaining easily editable and individually removable.",
              },
            ].map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.06}>
                <div style={{
                  background: i === 4 ? "transparent" : "#FAFAF9",
                  border: "1px solid rgba(0,0,0,0.07)",
                  borderRadius: "16px",
                  padding: "32px 28px",
                  height: "100%",
                }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: "8px",
                    background: `${P.accentLight}50`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "0.65rem", fontWeight: 600, color: P.accent,
                    marginBottom: "16px",
                  }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 style={{
                    fontSize: "1rem", fontWeight: 500,
                    color: "#131416", marginBottom: "10px",
                    letterSpacing: "0",
                  }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "#666", lineHeight: 1.7, fontWeight: 300 }}>
                    {item.body}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Design Principles ────────────────────── */}
      <section style={{ padding: isMobile ? "60px 20px" : "100px 40px", background: "#F8F7F4" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn>
            <SectionLabel n="03" label="Design Principles" />
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: "20px" }}>
            {[
              {
                principle: "Keep filters close to the data",
                body: "Filters live directly above the table they govern. Proximity communicates ownership.",
                color: "#B9BAFD",
              },
              {
                principle: "Make active filters visible and editable",
                body: "Every applied filter is shown as a chip. Each chip is editable and removable without opening a modal.",
                color: "#FFD89B",
              },
              {
                principle: "Support both simple and complex workflows",
                body: "A single free-text search works. Fifteen composite filters with AND/OR logic also work. The pattern scales without changing form.",
                color: "#A7E3DC",
              },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div style={{
                  background: "#FFFFFF",
                  borderRadius: "20px",
                  padding: "36px 32px",
                  border: "1px solid rgba(0,0,0,0.06)",
                  boxShadow: "0 2px 20px rgba(0,0,0,0.04)",
                }}>
                  <div style={{
                    width: "40px", height: "6px",
                    borderRadius: "3px",
                    background: item.color,
                    marginBottom: "24px",
                  }} />
                  <h3 style={{
                    fontSize: "1.1rem", fontWeight: 500,
                    color: "#131416", letterSpacing: "0",
                    lineHeight: 1.3, marginBottom: "14px",
                  }}>
                    {item.principle}
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "#666", lineHeight: 1.75, fontWeight: 300 }}>
                    {item.body}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── The Unified Pattern ──────────────────── */}
      <section style={{ padding: isMobile ? "60px 20px" : "100px 40px" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn>
            <SectionLabel n="04" label="The Unified Pattern" />
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: stack ? "1fr" : "1fr 1.8fr", gap: isMobile ? "28px" : stack ? "40px" : "72px", alignItems: "start" }}>
            <FadeIn delay={0.05}>
              <h2 style={{
                fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
                fontWeight: 400, letterSpacing: "0",
                color: "#0D0D0D", lineHeight: 1.3, marginBottom: "20px",
              }}>
                One connected area. One consistent behavior.
              </h2>
              <p style={{ fontSize: "0.95rem", color: "#555", lineHeight: 1.8, fontWeight: 300 }}>
                The new pattern brought search, filters, active chips, and table actions into one connected area
                directly above the table. Users can type to search, click to filter, see all active filters as
                editable chips, and take bulk actions — all without leaving their investigation context.
              </p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <Img zoomable
                src={unifiedPatternNew}
                alt="Unified filter bar pattern — one connected area with search, filters, chips, and table actions"
                style={{ width: "100%", height: "auto", objectFit: "contain", borderRadius: "16px", display: "block" }}
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── What Changed in the System ───────────── */}
      <section style={{ padding: isMobile ? "60px 20px" : "100px 40px", background: "#F8F7F4" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn>
            <SectionLabel n="05" label="What Changed in the System" />
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: stack ? "1fr" : "1fr 2fr", gap: isMobile ? "16px" : stack ? "24px" : "80px", alignItems: "start", marginBottom: "64px" }}>
            <FadeIn delay={0.05}>
              <h2 style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)", fontWeight: 400, letterSpacing: "0", color: "#0D0D0D", lineHeight: 1.3 }}>
                What changed in the system
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p style={{ fontSize: "1.05rem", color: "#444", lineHeight: 1.8, fontWeight: 300 }}>
                The redesign was not only a visual cleanup. It clarified how filtering should behave across different levels of workflow complexity.
              </p>
            </FadeIn>
          </div>

          {/* Filter Bar */}
          <FadeIn delay={0.05}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "20px" }}>
              <span style={{ fontSize: "0.65rem", color: P.accent, letterSpacing: "0.12em", fontWeight: 600, whiteSpace: "nowrap" }}>FILTER BAR</span>
              <div style={{ flex: 1, height: "1px", background: "rgba(0,0,0,0.1)" }} />
            </div>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2, minmax(0, 1fr))" : "repeat(4, 1fr)", gap: "12px", marginBottom: "48px" }}>
            {([
              {
                title: "Unified filtering structure",
                body: "Replaced fragmented filtering methods with one consistent interaction model, creating a clearer mental model across product surfaces.",
                visual: (
                  <svg width="44" height="20" viewBox="0 0 44 20" fill="none" style={{ marginBottom: "18px", display: "block" }}>
                    <rect x="0" y="4" width="20" height="12" rx="6" fill={`${P.accentLight}55`} stroke={P.accent} strokeWidth="1"/>
                    <rect x="24" y="4" width="20" height="12" rx="6" fill={`${P.accentLight}25`} stroke={`${P.accentLight}80`} strokeWidth="1" strokeDasharray="2 2"/>
                  </svg>
                ),
              },
              {
                title: "Type-to-filter logic",
                body: "Introduced a keyboard-first filtering flow for power users, aligned with familiar search behaviors and faster investigation workflows.",
                visual: (
                  <svg width="44" height="20" viewBox="0 0 44 20" fill="none" style={{ marginBottom: "18px", display: "block" }}>
                    <rect x="0" y="3" width="38" height="14" rx="5" fill="white" stroke="rgba(0,0,0,0.12)" strokeWidth="1"/>
                    <circle cx="9" cy="10" r="3.5" stroke={P.accent} strokeWidth="1.2"/>
                    <line x1="11.8" y1="12.8" x2="14" y2="15" stroke={P.accent} strokeWidth="1.2" strokeLinecap="round"/>
                    <rect x="18" y="8" width="12" height="2" rx="1" fill="rgba(0,0,0,0.12)"/>
                    <rect x="40" y="6" width="2" height="8" rx="1" fill={P.accent} opacity="0.6"/>
                  </svg>
                ),
              },
              {
                title: "Progressive filtering interaction",
                body: "Supported popover-based menus that move with the user's flow, allowing filtering to progress step by step without breaking context.",
                visual: (
                  <svg width="44" height="20" viewBox="0 0 44 20" fill="none" style={{ marginBottom: "18px", display: "block" }}>
                    <rect x="0" y="9" width="18" height="11" rx="4" fill="white" stroke="rgba(0,0,0,0.1)" strokeWidth="1"/>
                    <rect x="22" y="0" width="22" height="14" rx="5" fill={`${P.accentLight}50`} stroke={P.accent} strokeWidth="1"/>
                    <path d="M22 7 L19.5 4.5 L19.5 9.5 Z" fill={P.accent} opacity="0.5"/>
                    <rect x="26" y="4" width="10" height="2" rx="1" fill={P.accent} opacity="0.5"/>
                    <rect x="26" y="8" width="14" height="2" rx="1" fill={P.accent} opacity="0.3"/>
                  </svg>
                ),
              },
              {
                title: "Composite chips",
                body: "Designed multi-value filter chips that group several values into one readable chip, reducing horizontal clutter in the filter bar.",
                visual: (
                  <svg width="44" height="20" viewBox="0 0 44 20" fill="none" style={{ marginBottom: "18px", display: "block" }}>
                    <rect x="0" y="4" width="44" height="12" rx="6" fill={`${P.accentLight}40`} stroke={P.accent} strokeWidth="1"/>
                    <rect x="4" y="7" width="14" height="6" rx="3" fill={P.accent} opacity="0.7"/>
                    <line x1="22" y1="5" x2="22" y2="15" stroke={P.accent} strokeWidth="0.8" opacity="0.4"/>
                    <rect x="26" y="7" width="14" height="6" rx="3" fill={P.accent} opacity="0.4"/>
                  </svg>
                ),
              },
            ] as { title: string; body: string; visual: React.ReactNode }[]).map((card, i) => (
              <FadeIn key={i} delay={0.1 + i * 0.05}>
                <div style={{ background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.07)", borderRadius: "16px", padding: "28px 24px", height: "100%", boxSizing: "border-box" }}>
                  {card.visual}
                  <h3 style={{ fontSize: "0.95rem", fontWeight: 500, color: "#131416", marginBottom: "8px", letterSpacing: "0" }}>
                    {card.title}
                  </h3>
                  <p style={{ fontSize: "0.85rem", color: "#666", lineHeight: 1.7, fontWeight: 300 }}>
                    {card.body}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Aggregation Panel */}
          <FadeIn delay={0.05}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "20px" }}>
              <span style={{ fontSize: "0.65rem", color: P.accent, letterSpacing: "0.12em", fontWeight: 600, whiteSpace: "nowrap" }}>AGGREGATION PANEL</span>
              <div style={{ flex: 1, height: "1px", background: "rgba(0,0,0,0.1)" }} />
            </div>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "repeat(2, minmax(0, 1fr))" : "repeat(3, 1fr)", gap: "12px", marginBottom: "48px" }}>
            {([
              {
                title: "Improved action hierarchy",
                body: "Reordered panel actions to make core behaviors easier to discover and use.",
                visual: (
                  <svg width="44" height="20" viewBox="0 0 44 20" fill="none" style={{ marginBottom: "18px", display: "block" }}>
                    <rect x="0" y="0" width="30" height="6" rx="3" fill={P.accent} opacity="0.75"/>
                    <rect x="0" y="9" width="22" height="5" rx="2.5" fill="rgba(0,0,0,0.15)"/>
                    <rect x="0" y="17" width="16" height="3" rx="1.5" fill="rgba(0,0,0,0.08)"/>
                  </svg>
                ),
              },
              {
                title: "Sorting capabilities",
                body: "Added alphabetical and numerical sorting to support different search and exploration scenarios.",
                visual: (
                  <svg width="44" height="20" viewBox="0 0 44 20" fill="none" style={{ marginBottom: "18px", display: "block" }}>
                    <path d="M8 16 L8 4 M4 8 L8 4 L12 8" stroke={P.accent} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M22 4 L22 16 M18 12 L22 16 L26 12" stroke="rgba(0,0,0,0.25)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    <rect x="32" y="3" width="12" height="5" rx="2" fill={`${P.accentLight}50`}/>
                    <rect x="32" y="12" width="12" height="5" rx="2" fill="rgba(0,0,0,0.08)"/>
                  </svg>
                ),
              },
              {
                title: "Multi-select support",
                body: "Introduced multi-select behavior aligned with the composite chip model, reducing repetitive clicks and supporting more efficient filtering.",
                visual: (
                  <svg width="44" height="20" viewBox="0 0 44 20" fill="none" style={{ marginBottom: "18px", display: "block" }}>
                    <rect x="0" y="4" width="12" height="12" rx="3.5" fill={P.accent}/>
                    <path d="M3 10 L5.5 12.5 L9 7.5" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    <rect x="16" y="4" width="12" height="12" rx="3.5" fill={P.accent}/>
                    <path d="M19 10 L21.5 12.5 L25 7.5" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    <rect x="32" y="4" width="12" height="12" rx="3.5" fill="white" stroke="rgba(0,0,0,0.18)" strokeWidth="1"/>
                  </svg>
                ),
              },
            ] as { title: string; body: string; visual: React.ReactNode }[]).map((card, i) => (
              <FadeIn key={i} delay={0.1 + i * 0.05}>
                <div style={{ background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.07)", borderRadius: "16px", padding: "28px 24px", height: "100%", boxSizing: "border-box" }}>
                  {card.visual}
                  <h3 style={{ fontSize: "0.95rem", fontWeight: 500, color: "#131416", marginBottom: "8px", letterSpacing: "0" }}>
                    {card.title}
                  </h3>
                  <p style={{ fontSize: "0.85rem", color: "#666", lineHeight: 1.7, fontWeight: 300 }}>
                    {card.body}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Additional value from research */}
          <FadeIn delay={0.05}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "20px" }}>
              <span style={{ fontSize: "0.65rem", color: P.accent, letterSpacing: "0.12em", fontWeight: 600, whiteSpace: "nowrap" }}>ADDITIONAL VALUE FROM RESEARCH</span>
              <div style={{ flex: 1, height: "1px", background: "rgba(0,0,0,0.1)" }} />
            </div>
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px" }}>
            {([
              {
                title: "New SIEM Search layout direction",
                body: "Defined a clearer page hierarchy for the SIEM Search experience, improving orientation across dense investigation workflows.",
                visual: (
                  <svg width="56" height="24" viewBox="0 0 56 24" fill="none" style={{ marginBottom: "18px", display: "block" }}>
                    <rect x="0" y="0" width="56" height="7" rx="3" fill={`${P.accentLight}60`} stroke={P.accent} strokeWidth="0.8"/>
                    <rect x="0" y="10" width="36" height="5" rx="2" fill="rgba(0,0,0,0.09)"/>
                    <rect x="0" y="18" width="30" height="4" rx="2" fill="rgba(0,0,0,0.05)"/>
                    <rect x="40" y="10" width="16" height="14" rx="3" fill={`${P.accentLight}30`} stroke={`${P.accentLight}70`} strokeWidth="0.8"/>
                  </svg>
                ),
              },
              {
                title: "Clearer relationship between filtering and aggregations",
                body: "Clarified the role of each component: the filter bar supports intentional filter construction, while aggregations support exploration of real values inside the dataset.",
                visual: (
                  <svg width="72" height="20" viewBox="0 0 72 20" fill="none" style={{ marginBottom: "18px", display: "block" }}>
                    <rect x="0" y="4" width="28" height="12" rx="5" fill={`${P.accentLight}50`} stroke={P.accent} strokeWidth="1"/>
                    <rect x="4" y="8" width="18" height="4" rx="2" fill={P.accent} opacity="0.5"/>
                    <line x1="30" y1="10" x2="42" y2="10" stroke="rgba(0,0,0,0.2)" strokeWidth="1" strokeDasharray="2.5 2"/>
                    <path d="M39 7 L42 10 L39 13" stroke="rgba(0,0,0,0.25)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                    <rect x="44" y="4" width="28" height="12" rx="5" fill="white" stroke="rgba(0,0,0,0.14)" strokeWidth="1"/>
                    <rect x="48" y="7" width="8" height="3" rx="1.5" fill="rgba(0,0,0,0.1)"/>
                    <rect x="48" y="12" width="14" height="3" rx="1.5" fill="rgba(0,0,0,0.06)"/>
                  </svg>
                ),
              },
            ] as { title: string; body: string; visual: React.ReactNode }[]).map((card, i) => (
              <FadeIn key={i} delay={0.1 + i * 0.06}>
                <div style={{ background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.07)", borderRadius: "16px", padding: "32px 28px", boxSizing: "border-box" }}>
                  {card.visual}
                  <h3 style={{ fontSize: "0.95rem", fontWeight: 500, color: "#131416", marginBottom: "8px", letterSpacing: "0" }}>
                    {card.title}
                  </h3>
                  <p style={{ fontSize: "0.85rem", color: "#666", lineHeight: 1.7, fontWeight: 300 }}>
                    {card.body}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          <div style={{ display: "grid", gap: isMobile ? "16px" : "24px", marginTop: isMobile ? "40px" : "64px" }}>
            <FadeIn delay={0.05}>
              <Img zoomable
                src={filterValueSelection}
                alt="Unified filter bar with a hostname value-selection menu in Google SecOps"
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  borderRadius: "16px",
                  boxShadow: "0 12px 36px #00000014",
                }}
              />
            </FadeIn>
            <FadeIn delay={0.15}>
              <Img zoomable
                src={unifiedFiltersCover}
                alt="Unified Filters Pattern in the Google SecOps UDM Query interface"
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  borderRadius: "16px",
                  boxShadow: "0 12px 36px #00000014",
                }}
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Interactive Demo ─────────────────────── */}
      <section style={{ padding: isMobile ? "60px 20px" : "100px 40px", background: "#F8F7F4", overflowX: "hidden" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <SectionLabel n="05" label="Interactive Demo" />
              <h2 style={{
                fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
                fontWeight: 400, letterSpacing: "0",
                color: "#0D0D0D", lineHeight: 1.25, marginBottom: "14px",
              }}>
                Try the Unified Filter Bar
              </h2>
              <p style={{ fontSize: "1rem", color: "#666", fontWeight: 300, maxWidth: "500px", margin: "0 auto" }}>
                A focused prototype showing type-to-filter, value selection, composite chips, and edit behavior.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <FilterDemo />
          </FadeIn>
        </div>
      </section>

      {/* ── Impact ───────────────────────────────── */}
      <section style={{ padding: isMobile ? "60px 20px" : "100px 40px" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn>
            <SectionLabel n="06" label="Impact & Outcomes" />
          </FadeIn>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)", gap: "16px" }}>
            {[
              "Reduced filtering fragmentation from 20+ patterns to a single unified system.",
              "Improved the connection between active filters and table data across all SecOps surfaces.",
              "Created a reusable component pattern adopted across complex investigation tables.",
              "Established a foundation for future filtering behavior across the SecOps product suite.",
            ].map((outcome, i) => (
              <FadeIn key={i} delay={i * 0.07}>
                <div style={{
                  background: i % 2 === 0 ? `${P.accentLight}20` : "#FAFAF9",
                  border: `1px solid ${i % 2 === 0 ? `${P.accentLight}50` : "rgba(0,0,0,0.07)"}`,
                  borderRadius: "16px", padding: "32px 28px",
                  display: "flex", gap: "16px", alignItems: "flex-start",
                }}>
                  <span style={{
                    width: 24, height: 24, borderRadius: "50%",
                    background: P.accent, color: "#fff",
                    fontSize: "0.65rem", fontWeight: 600,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, marginTop: "1px",
                  }}>
                    {i + 1}
                  </span>
                  <p style={{ fontSize: "1rem", color: "#131416", lineHeight: 1.65, fontWeight: 400 }}>
                    {outcome}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom navigation ────────────────────── */}
      <section style={{ padding: isMobile ? "48px 20px" : "80px 40px", background: "#F8F7F4", borderTop: "1px solid rgba(0,0,0,0.07)" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "flex-start" : "center", justifyContent: "space-between", gap: "24px" }}>
            {/* Back to Work */}
            <div />
            <Link to="/work" style={{
              textDecoration: "none", color: "#888", fontSize: "0.82rem",
              display: "flex", alignItems: "center", gap: "6px",
              transition: "color 0.2s",
            }}
              onMouseEnter={e => (e.currentTarget.style.color = "#131416")}
              onMouseLeave={e => (e.currentTarget.style.color = "#888")}
            >
              All projects
            </Link>

            {/* Next project */}
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <Link
                to={`/work/${NEXT.slug}`}
                style={{
                  textDecoration: "none",
                  display: "flex", alignItems: "center", gap: "20px",
                  background: "#FFFFFF",
                  borderRadius: "16px", padding: "20px 24px",
                  border: "1px solid rgba(0,0,0,0.08)",
                  boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
                  transition: "box-shadow 0.25s, transform 0.25s",
                  maxWidth: "320px",
                }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 8px 40px rgba(0,0,0,0.1)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = "0 2px 16px rgba(0,0,0,0.04)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div>
                  <p style={{ fontSize: "0.65rem", color: "#aaa", letterSpacing: "0.1em", marginBottom: "4px" }}>NEXT PROJECT</p>
                  <p style={{ fontSize: "0.9rem", fontWeight: 500, color: "#131416", letterSpacing: "-0.01em", lineHeight: 1.3 }}>
                    {NEXT.title}
                  </p>
                </div>
                <ArrowRight size={16} color="#888" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </article>
  );
}
