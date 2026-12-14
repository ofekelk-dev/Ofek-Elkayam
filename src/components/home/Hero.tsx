import { Fragment } from "react";
import { motion, type MotionStyle } from "motion/react";
import secOpsLogo from "@/assets/brand/google-secops-logo.webp";
import { hero } from "@/content/home";
import { useBreakpoint } from "@/hooks/useBreakpoint";

/* ── Shared glass style helper ─────────────────────────── */
const glass = (r = "255,255,255", a = 0.72, ba = 0.45) => ({
  background: `rgba(${r},${a})`,
  backdropFilter: "blur(14px)",
  WebkitBackdropFilter: "blur(14px)",
  border: `1px solid rgba(255,255,255,${ba})`,
  boxShadow: "0 4px 32px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
});

/* ── Floating motion helper ─────────────────────────── */
function drift(x: number[], y: number[], duration: number, delay = 0) {
  return {
    animate: { x, y },
    transition: {
      duration, delay,
      repeat: Infinity,
      repeatType: "mirror" as const,
      ease: [0.4, 0, 0.6, 1] as [number, number, number, number],
    },
  };
}

/* ── Fragment components ──────────────────────────────── */

function NewBadge() {
  return (
    <div style={{
      ...glass("79,70,229", 0.15, 0.5),
      borderRadius: "999px",
      padding: "5px 12px",
      display: "inline-flex", alignItems: "center", gap: "7px",
      fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.1em",
      color: "#4338CA",
    }}>
      <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#6366F1", display: "block" }} />
      NEW
    </div>
  );
}

function PreviewBadge() {
  return (
    <div style={{
      ...glass("124,58,237", 0.13, 0.45),
      background: "rgba(248,248,128,0.30)",
      borderRadius: "999px",
      padding: "5px 12px",
      display: "inline-flex", alignItems: "center", gap: "7px",
      fontSize: "0.68rem", fontWeight: 500, color: "#7A7600",
    }}>
      <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#B8B800", display: "block" }} />
      Preview
    </div>
  );
}

function FilterInput() {
  return (
    <div style={{
      ...glass("255,255,255", 0.70, 0.55),
      borderRadius: "10px",
      padding: "8px 14px",
      display: "inline-flex", alignItems: "center", gap: "8px",
      fontSize: "0.72rem", color: "#555",
    }}>
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <circle cx="5" cy="5" r="3.5" stroke="#aaa" strokeWidth="1.2" />
        <line x1="8" y1="8" x2="11" y2="11" stroke="#aaa" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      Type to filter…
    </div>
  );
}

function StatusChip() {
  return (
    <div style={{
      ...glass("34,197,94", 0.1, 0.4),
      border: "1px solid rgba(134,239,172,0.5)",
      borderRadius: "8px",
      padding: "5px 11px",
      display: "inline-flex", alignItems: "center", gap: "7px",
      fontSize: "0.68rem", fontWeight: 500, color: "#166534",
    }}>
      <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#22C55E", display: "block" }} />
      Status: Open
    </div>
  );
}

function SeverityChip() {
  return (
    <div style={{
      ...glass("239,68,68", 0.09, 0.4),
      border: "1px solid rgba(252,165,165,0.5)",
      borderRadius: "8px",
      padding: "5px 11px",
      display: "inline-flex", alignItems: "center", gap: "7px",
      fontSize: "0.68rem", fontWeight: 500, color: "#9F1239",
    }}>
      <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#F87171", display: "block" }} />
      Severity: High
    </div>
  );
}

function WorkflowNodes() {
  return (
    <div style={{
      ...glass("255,255,255", 0.60, 0.40),
      borderRadius: "12px",
      padding: "10px 12px",
      display: "flex", alignItems: "center", gap: "6px",
    }}>
      {(["field", "operator", "value"] as const).map((label, i) => {
        const colors: Record<string, { bg: string; border: string; text: string }> = {
          field:    { bg: "#FEB2F020", border: "#FEB2F080", text: "#C2147A" },
          operator: { bg: "#B9BAFD20", border: "#B9BAFD80", text: "#4338CA" },
          value:    { bg: "#FF8B0020", border: "#FF8B0080", text: "#B35E00" },
        };
        const c = colors[label];
        return (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <div style={{
              background: c.bg,
              border: `1px solid ${c.border}`,
              borderRadius: "6px",
              padding: "3px 8px",
              fontSize: "0.62rem",
              fontWeight: 500,
              color: c.text,
              whiteSpace: "nowrap",
            }}>
              {label}
            </div>
            {i < 2 && (
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                <path d="M0 3h8M6 1l2 2-2 2" stroke="rgba(99,102,241,0.4)" strokeWidth="1" strokeLinecap="round" />
              </svg>
            )}
          </div>
        );
      })}
    </div>
  );
}

function AnnouncementChip() {
  return (
    <div style={{
      ...glass("99,102,241", 0.10, 0.45),
      border: "1px solid rgba(165,180,252,0.5)",
      borderRadius: "10px",
      padding: "7px 14px",
      display: "inline-flex", alignItems: "center", gap: "8px",
      fontSize: "0.68rem", fontWeight: 400, color: "#4338CA",
      maxWidth: 210,
    }}>
      <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#818CF8", flexShrink: 0, display: "block" }} />
      New pattern available across products
    </div>
  );
}

/* ── SecOps badge ─────────────────────────────────────── */

function SecOpsBadge() {
  return (
    <div style={{
      ...glass("255,255,255", 0.78, 0.55),
      borderRadius: "10px",
      padding: "7px 13px",
      display: "inline-flex", alignItems: "center", gap: "9px",
    }}>
      <img
        src={secOpsLogo}
        alt="Google SecOps"
        style={{ width: 20, height: 20, objectFit: "contain", display: "block", flexShrink: 0 }}
      />
      <span style={{ fontSize: "0.7rem", fontWeight: 500, color: "#333", letterSpacing: "0.01em", whiteSpace: "nowrap" }}>
        Google SecOps
      </span>
    </div>
  );
}

/* ── Hero ─────────────────────────────────────────────── */

/**
 * Mobile placement for the floating fragments: hugging the screen edges in the
 * empty bands above the headline and below the intro, so they frame the text
 * instead of covering it. Desktop/tablet keep the original positions.
 */
const MOBILE_POS = {
  newBadge: { top: "0px", left: "-22px" },
  preview: { top: "6px", right: "-22px" },
  filter: { top: "58px", left: "-30px" },
  status: { top: "66px", right: "-26px" },
  severity: { bottom: "78px", left: "-26px" },
  workflow: { bottom: "18px", right: "-34px" },
} as const;

export function Hero() {
  const { isMobile, isTablet } = useBreakpoint();
  // Tablet (768–1023px): the headline fills most of the width, so side chips sit 20px further out.
  const edge = isTablet && !isMobile ? "-20px" : "0";
  // Smaller drift on mobile so fragments don't wander over the text.
  const d = (x: number[], y: number[], duration: number, delay = 0) =>
    isMobile ? drift(x.map((v) => v * 0.4), y.map((v) => v * 0.4), duration, delay)
    : isTablet ? drift(x.map((v) => v * 0.6), y.map((v) => v * 0.6), duration, delay)
    : drift(x, y, duration, delay);
  const m = (desktop: MotionStyle, mobile: MotionStyle): MotionStyle =>
    isMobile ? { position: "absolute", zIndex: desktop.zIndex, opacity: desktop.opacity, scale: 0.88, ...mobile } : desktop;

  return (
    <section style={{
      minHeight: "100vh",
      display: "flex", flexDirection: "column", justifyContent: "center",
      padding: "120px 40px 80px",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{ maxWidth: "880px", margin: "0 auto", width: "100%", position: "relative" }}>

        {/* ── Floating fragments ─────────────────────────── */}
        {/*
          Layout intent:
            Top cluster  (above h1):  SecOpsBadge (center), NewBadge (left), PreviewBadge (right)
            Left column  (beside text): FilterInput, SeverityChip — drift vertically, tiny x
            Right column (beside text): WorkflowNodes, StatusChip — drift vertically, tiny x
            Bottom       (below subtitle): AnnouncementChip
        */}

        {/* ── TOP CLUSTER ── */}
        {/* SecOps badge — centered above headline */}
        {/*
          NOTE: matches the live site exactly. In the original, a fade-in
          (animate: opacity 1) was overridden by the drift animation, so the
          badge stays at opacity 0 and is effectively hidden. To show it, add
          `opacity: [1, 1, 1, 1]` to the drift's x/y animate object, or remove
          `opacity: 0` from `initial` below.
        */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          {...drift([0, -10, -4, 0], [0, 6, 2, 0], 11.0, 2.0)}
          style={{ position: "absolute", top: "4px", left: "50%", transform: "translateX(-50%)", zIndex: 13, opacity: 0.9 }}
        >
          <SecOpsBadge />
        </motion.div>

        {/* NEW — top left, above title */}
        <motion.div {...d([0, -14, -6, 0], [0, -12, -5, 0], 5.8, 0)} style={m({ position: "absolute", top: "8px", left: "0", zIndex: 12 }, MOBILE_POS.newBadge)}>
          <NewBadge />
        </motion.div>

        {/* Preview — top right, above title */}
        <motion.div {...d([0, 12, 5, 0], [0, -14, -6, 0], 7.2, 0.7)} style={m({ position: "absolute", top: "14px", right: "0", zIndex: 6, opacity: 0.88 }, MOBILE_POS.preview)}>
          <PreviewBadge />
        </motion.div>

        {/* ── LEFT COLUMN — drift mostly vertical, stay at left edge ── */}
        {/* Filter input */}
        <motion.div {...d([0, -12, -5, 0], [0, -18, -8, 0], 8.6, 0.3)} style={m({ position: "absolute", top: "160px", left: edge, zIndex: 8, opacity: 0.78 }, MOBILE_POS.filter)}>
          <FilterInput />
        </motion.div>

        {/* Severity chip */}
        <motion.div {...d([0, -10, -4, 0], [0, 16, 7, 0], 6.4, 1.0)} style={m({ position: "absolute", top: "280px", left: edge, zIndex: 9, opacity: 0.76 }, MOBILE_POS.severity)}>
          <SeverityChip />
        </motion.div>

        {/* ── RIGHT COLUMN — drift mostly vertical, stay at right edge ── */}
        {/* Workflow nodes — beside the short first headline line, clear of the longer second line */}
        <motion.div {...d([0, 10, 4, 0], [0, -16, -7, 0], 9.4, 1.2)} style={m({ position: "absolute", top: isTablet ? "64px" : "80px", right: edge, zIndex: 7, opacity: 0.72 }, MOBILE_POS.workflow)}>
          <WorkflowNodes />
        </motion.div>

        {/* Status chip */}
        <motion.div {...d([0, 12, 5, 0], [0, 18, 8, 0], 7.8, 1.6)} style={m({ position: "absolute", top: "275px", right: edge, zIndex: 7, opacity: 0.84 }, MOBILE_POS.status)}>
          <StatusChip />
        </motion.div>

        {/* ── BOTTOM — below subtitle ── */}
        {/* Announcement chip — hidden on mobile, where there is no free space for it */}
        {!isMobile && <motion.div {...drift([0, 30, 14, 0], [0, 8, 3, 0], 10.2, 0.2)} style={{ position: "absolute", bottom: "-12px", left: "50%", transform: "translateX(-25%)", zIndex: 8, opacity: 0.72 }}>
          <AnnouncementChip />
        </motion.div>}

        {/* ── Headline ─────────────────── */}
        <div style={{ textAlign: "center", position: "relative", zIndex: 5, paddingTop: isMobile ? "122px" : "80px", paddingBottom: isMobile ? "140px" : "60px" }}>
          <h1 style={{
            fontSize: "clamp(2.6rem, 7vw, 74px)",
            fontWeight: 500,
            lineHeight: 1.1,
            letterSpacing: "0",
            color: "#0D0D0D",
            width: "min(1100px, calc(100vw - 40px))",
            position: "relative",
            left: "50%",
            transform: "translateX(-50%)",
            margin: "0 0 1.8rem",
            fontFamily: "'Google Sans', sans-serif",
          }}>
            {hero.headlineLines.map((line, i) => (
              // Fragment, not <span>: the global readability layer resizes spans.
              <Fragment key={line}>
                {line}
                {i < hero.headlineLines.length - 1 && <br />}
              </Fragment>
            ))}
          </h1>
          <p style={{
            fontSize: "1.1rem",
            color: "#717171",
            maxWidth: "540px",
            margin: "0 auto",
            lineHeight: 1.78,
            fontWeight: 300,
            letterSpacing: "0.005em",
          }}>
            {hero.intro}
          </p>
        </div>

      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        style={{
          position: "absolute",
          bottom: "40px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "6px",
        }}
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ color: "#bbb" }}
        >
          <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
            <rect x="1" y="1" width="14" height="18" rx="7" stroke="#ccc" strokeWidth="1.2" />
            <rect x="7" y="4" width="2" height="5" rx="1" fill="#ccc" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
