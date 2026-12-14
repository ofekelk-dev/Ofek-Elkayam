import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useBreakpoint } from "@/hooks/useBreakpoint";

/* ── Constants ──────────────────────────────────────── */

const ACCENT = "#FF8B00";

type Step = "idle" | "selecting" | "selected" | "placed" | "tooltip";
type TargetId = "search" | "aggregation" | "background";

const TARGET_LABELS: Record<TargetId, string> = {
  search: "Advanced search",
  aggregation: "Aggregation view",
  background: "Background tasks",
};

const DEFAULT_TITLE = "New search capabilities";
const DEFAULT_BODY = "Search across a full year of data and run multiple searches in the background.";
const REFINED_TITLE = "Search just got more powerful";
const REFINED_BODY = "Now search across 12 months of data and run up to 3 simultaneous background searches.";

/* ── Badge pill ─────────────────────────────────────── */

function BadgePill({ type, onClick }: { type: "New" | "Preview"; onClick: () => void }) {
  const isNew = type === "New";
  return (
    <motion.button
      onClick={e => { e.stopPropagation(); onClick(); }}
      initial={{ opacity: 0, scale: 0.6, y: -4 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.6 }}
      transition={{ duration: 0.22, ease: [0.34, 1.56, 0.64, 1] }}
      style={{
        position: "absolute",
        top: -9, right: -10,
        background: isNew ? ACCENT : "#F8F880",
        color: isNew ? "#fff" : "#7A7600",
        fontSize: "0.55rem", fontWeight: 700,
        letterSpacing: "0.08em",
        padding: "2px 6px",
        borderRadius: "999px",
        border: "none", cursor: "pointer",
        boxShadow: `0 2px 8px ${isNew ? "rgba(255,139,0,0.4)" : "rgba(200,196,0,0.3)"}`,
        fontFamily: "inherit", lineHeight: 1.4,
        zIndex: 20,
        whiteSpace: "nowrap",
      }}
    >
      {isNew ? "NEW" : "Preview"}
    </motion.button>
  );
}

/* ── Tooltip card ───────────────────────────────────── */

function TooltipCard({ type, title, body, onClose }: {
  type: "New" | "Preview"; title: string; body: string; onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 6, scale: 0.97 }}
      transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
      onClick={e => e.stopPropagation()}
      style={{
        position: "absolute",
        top: "calc(100% + 12px)",
        left: -4,
        zIndex: 50,
        width: 280,
        background: "#fff",
        borderRadius: "14px",
        border: "1px solid #00000017",
        boxShadow: "0 8px 32px rgba(0,0,0,0.14), 0 2px 6px rgba(0,0,0,0.06)",
        padding: "20px",
        fontFamily: "inherit",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: "12px" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 5,
          background: type === "New" ? `${ACCENT}15` : "#F8F88015",
          border: `1px solid ${type === "New" ? `${ACCENT}40` : "#F8F88060"}`,
          borderRadius: "999px",
          padding: "3px 10px",
          fontSize: "0.62rem", fontWeight: 700,
          color: type === "New" ? ACCENT : "#7A7600",
          letterSpacing: "0.1em",
        }}>
          {type === "New" ? "NEW" : "PREVIEW"}
        </div>
        <button
          onClick={onClose}
          aria-label="Close tooltip"
          style={{
            width: 24, height: 24, borderRadius: "50%",
            border: "1px solid #00000017", background: "#FAFAFA",
            display: "flex", alignItems: "center", justifyContent: "center",
            cursor: "pointer", color: "#888", fontSize: "0.7rem",
          }}
        >✕</button>
      </div>

      {/* Title */}
      <p style={{ fontSize: "0.88rem", fontWeight: 600, color: "#131416", marginBottom: "8px", lineHeight: 1.35 }}>
        {title || "Add a title"}
      </p>

      {/* Body */}
      <p style={{ fontSize: "0.78rem", color: "#555", lineHeight: 1.65, fontWeight: 300, marginBottom: "16px" }}>
        {body || "Add a description"}
      </p>

      {/* Actions */}
      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        <button
          onClick={onClose}
          style={{
            padding: "6px 16px", borderRadius: "8px", border: "none",
            background: ACCENT, color: "#fff",
            fontSize: "0.72rem", fontWeight: 600,
            cursor: "pointer", fontFamily: "inherit",
          }}
        >Got it</button>
        <button
          onClick={onClose}
          style={{
            padding: "6px 12px", borderRadius: "8px",
            border: "1px solid #0000001A", background: "transparent",
            fontSize: "0.72rem", color: "#666",
            cursor: "pointer", fontFamily: "inherit",
          }}
        >Learn more</button>
      </div>
    </motion.div>
  );
}

/* ── Selectable element wrapper ─────────────────────── */

function Selectable({ id, children, step, target, badgeType, title, body, onSelect, onBadgeClick, onTooltipClose }: {
  id: TargetId;
  children: React.ReactNode;
  step: Step;
  target: TargetId | null;
  badgeType: "New" | "Preview";
  title: string;
  body: string;
  onSelect: (id: TargetId) => void;
  onBadgeClick: () => void;
  onTooltipClose: () => void;
}) {
  const isSelecting = step === "selecting";
  const isThis = target === id;
  const badgePlaced = (step === "placed" || step === "tooltip") && isThis;
  const tooltipOpen = step === "tooltip" && isThis;
  const isConfirmed = isThis && (step === "selected" || step === "placed" || step === "tooltip");

  return (
    <div
      style={{ position: "relative", display: "inline-flex", alignItems: "center" }}
      onClick={() => isSelecting && onSelect(id)}
    >
      <div style={{
        border: isConfirmed
          ? `1.5px solid ${ACCENT}`
          : isSelecting
          ? "1.5px dashed rgba(255,139,0,0.6)"
          : "transparent",
        borderRadius: "8px",
        background: isConfirmed
          ? `${ACCENT}10`
          : isSelecting
          ? `${ACCENT}06`
          : "transparent",
        cursor: isSelecting ? "pointer" : "default",
        transition: "all 0.2s",
        padding: isSelecting || isConfirmed ? "1px 4px" : "0",
        margin: isSelecting || isConfirmed ? "-1px -4px" : "0",
      }}>
        {children}
      </div>

      <AnimatePresence>
        {badgePlaced && (
          <BadgePill type={badgeType} onClick={onBadgeClick} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {tooltipOpen && (
          <TooltipCard type={badgeType} title={title} body={body} onClose={onTooltipClose} />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Product environment ─────────────────────────────── */

function ProductEnv({ step, target, badgeType, title, body, onSelect, onBadgeClick, onTooltipClose }: {
  step: Step; target: TargetId | null;
  badgeType: "New" | "Preview"; title: string; body: string;
  onSelect: (id: TargetId) => void;
  onBadgeClick: () => void;
  onTooltipClose: () => void;
}) {
  const isSelecting = step === "selecting";
  const rows = [
    { rule: "Suspicious PowerShell Execution", sev: "High", status: "Active" },
    { rule: "Lateral Movement Detected", sev: "Critical", status: "Active" },
    { rule: "Unusual Admin Behavior", sev: "Medium", status: "Paused" },
    { rule: "Data Exfiltration Attempt", sev: "High", status: "Active" },
    { rule: "Failed Authentication Spike", sev: "Medium", status: "Active" },
  ];

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", position: "relative", minWidth: 0, minHeight: 380 }}>

      {/* Selecting overlay banner */}
      <AnimatePresence>
        {isSelecting && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            style={{
              position: "absolute", top: 0, left: 0, right: 0, zIndex: 10,
              background: `${ACCENT}F0`,
              color: "#fff", fontSize: "0.72rem", fontWeight: 500,
              padding: "8px 16px", textAlign: "center",
              backdropFilter: "blur(4px)",
            }}
          >
            Click an element to place the badge
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top bar */}
      <div style={{ background: "#0D1117", height: 44, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 14px", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="14" height="14" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          <span style={{ color: "#fff", fontSize: "0.72rem", fontWeight: 500 }}>Google SecOps</span>
          <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.6rem", marginLeft: 2 }}>DETECTION ENGINE</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Selectable id="background" step={step} target={target} badgeType={badgeType} title={title} body={body}
            onSelect={onSelect} onBadgeClick={onBadgeClick} onTooltipClose={onTooltipClose}>
            <div style={{
              display: "flex", alignItems: "center", gap: 5,
              background: "rgba(255,255,255,0.08)", borderRadius: "6px",
              padding: "4px 10px", cursor: "default",
            }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,0.5)" strokeWidth="2"/>
                <path d="M12 7v5l3 3" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.65rem" }}>Background tasks</span>
            </div>
          </Selectable>
          <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#B9BAFD", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.55rem", fontWeight: 700, color: "#4338CA" }}>OE</div>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: "auto", background: "#fff" }}>
        {/* Page header */}
        <div style={{ padding: "16px 16px 0", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
          <p style={{ fontSize: "0.6rem", color: "#aaa", marginBottom: "4px" }}>Detection Engine</p>
          <h3 style={{ fontSize: "0.95rem", fontWeight: 500, color: "#131416", marginBottom: "12px" }}>Detection Rules</h3>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 0, marginBottom: "-1px" }}>
            {[
              { id: null, label: "Overview" },
              { id: null, label: "All rules" },
              { id: "aggregation" as TargetId, label: "Aggregation view" },
            ].map(tab => (
              tab.id ? (
                <Selectable key={tab.label} id={tab.id} step={step} target={target}
                  badgeType={badgeType} title={title} body={body}
                  onSelect={onSelect} onBadgeClick={onBadgeClick} onTooltipClose={onTooltipClose}>
                  <div style={{
                    padding: "6px 12px", fontSize: "0.72rem",
                    color: "#666", cursor: "default",
                    borderBottom: "2px solid transparent",
                  }}>
                    {tab.label}
                  </div>
                </Selectable>
              ) : (
                <div key={tab.label} style={{
                  padding: "6px 12px", fontSize: "0.72rem",
                  color: tab.label === "All rules" ? "#131416" : "#666",
                  borderBottom: tab.label === "All rules" ? "2px solid #131416" : "2px solid transparent",
                  cursor: "default",
                }}>
                  {tab.label}
                </div>
              )
            ))}
          </div>
        </div>

        {/* Toolbar */}
        <div style={{ padding: "10px 16px", display: "flex", alignItems: "center", gap: 8, borderBottom: "1px solid rgba(0,0,0,0.06)", background: "#FAFAFA" }}>
          {/* Search */}
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 6, background: "#fff", border: "1px solid rgba(0,0,0,0.12)", borderRadius: "7px", padding: "5px 10px" }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="#9CA3AF" strokeWidth="2"/><path d="M21 21l-3-3" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round"/></svg>
            <span style={{ fontSize: "0.7rem", color: "#bbb" }}>Search rules…</span>
          </div>

          {/* Advanced search selectable */}
          <Selectable id="search" step={step} target={target} badgeType={badgeType} title={title} body={body}
            onSelect={onSelect} onBadgeClick={onBadgeClick} onTooltipClose={onTooltipClose}>
            <div style={{
              display: "flex", alignItems: "center", gap: 4,
              padding: "5px 10px", borderRadius: "7px",
              border: "1px solid rgba(0,0,0,0.12)", background: "#fff",
              fontSize: "0.7rem", color: "#444", cursor: "default",
            }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M7 12h10M10 18h4" stroke="#666" strokeWidth="2" strokeLinecap="round"/></svg>
              Advanced search
            </div>
          </Selectable>

          {/* Right icons */}
          <div style={{ display: "flex", gap: 4 }}>
            {["⊞", "↓"].map(icon => (
              <div key={icon} style={{ width: 28, height: 28, borderRadius: 6, border: "1px solid #0000001A", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.7rem", color: "#666" }}>{icon}</div>
            ))}
          </div>
        </div>

        {/* Table header */}
        <div style={{
          display: "grid", gridTemplateColumns: "2fr 0.7fr 0.7fr",
          padding: "6px 16px",
          background: "#F9FAFB", borderBottom: "1px solid rgba(0,0,0,0.06)",
        }}>
          {["Rule name", "Severity", "Status"].map(col => (
            <span key={col} style={{ fontSize: "0.58rem", fontWeight: 600, color: "#6B7280", letterSpacing: "0.05em", textTransform: "uppercase" as const }}>{col}</span>
          ))}
        </div>

        {/* Rows */}
        {rows.map((row, i) => (
          <div key={i} style={{
            display: "grid", gridTemplateColumns: "2fr 0.7fr 0.7fr",
            padding: "8px 16px", borderBottom: "1px solid rgba(0,0,0,0.04)",
            opacity: 0.7,
          }}>
            <span style={{ fontSize: "0.72rem", color: "#131416", fontWeight: 400 }}>{row.rule}</span>
            <span style={{
              fontSize: "0.6rem", fontWeight: 500,
              color: row.sev === "Critical" ? "#991B1B" : row.sev === "High" ? "#92400E" : "#854D0E",
              background: row.sev === "Critical" ? "#FEE2E2" : row.sev === "High" ? "#FEF3C7" : "#FEF9C3",
              padding: "1px 6px", borderRadius: 4, display: "inline-block",
            }}>{row.sev}</span>
            <span style={{ fontSize: "0.65rem", color: row.status === "Active" ? "#166534" : "#6B7280" }}>{row.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Extension Drawer ────────────────────────────────── */

function ExtensionDrawer({ step, target, badgeType, titleText, bodyText, refined,
  onBadgeTypeChange, onTitleChange, onBodyChange, onRefine, onStartSelect, onPlaceBadge, onReset
}: {
  step: Step; target: TargetId | null;
  badgeType: "New" | "Preview"; titleText: string; bodyText: string; refined: boolean;
  onBadgeTypeChange: (t: "New" | "Preview") => void;
  onTitleChange: (v: string) => void;
  onBodyChange: (v: string) => void;
  onRefine: () => void;
  onStartSelect: () => void;
  onPlaceBadge: () => void;
  onReset: () => void;
}) {
  const { isMobile } = useBreakpoint();
  const [showStartHint, setShowStartHint] = useState(true);
  const canPlace = step === "selected" && titleText.trim().length > 0 && bodyText.trim().length > 0;
  const placed = step === "placed" || step === "tooltip";

  return (
    <div style={{
      width: isMobile ? "100%" : 268, flexShrink: 0,
      display: "flex", flexDirection: "column",
      borderLeft: isMobile ? "none" : "1px solid #00000017",
      borderTop: isMobile ? "1px solid #00000017" : "none",
      background: "#fff",
      fontFamily: "inherit",
      overflow: "hidden",
    }}>
      {/* Header */}
      <div style={{
        background: `linear-gradient(135deg, ${ACCENT} 0%, #FF6B00 100%)`,
        padding: "14px 16px",
        flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 22, height: 22, borderRadius: 6, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="rgba(255,255,255,0.9)" strokeWidth="0"/>
            </svg>
          </div>
          <div>
            <p style={{ fontSize: "0.72rem", fontWeight: 600, color: "#fff", lineHeight: 1 }}>Feature Discovery</p>
            <p style={{ fontSize: "0.58rem", color: "rgba(255,255,255,0.7)", marginTop: "2px" }}>Badge configurator</p>
          </div>
        </div>
      </div>

      {/* Scrollable form content */}
      <div style={{ flex: 1, overflowY: "auto", padding: "14px" }}>

        {/* Badge type */}
        <div style={{ marginBottom: "14px" }}>
          <p style={{ fontSize: "0.62rem", color: "#888", letterSpacing: "0.08em", fontWeight: 500, marginBottom: "7px" }}>BADGE TYPE</p>
          <div style={{ display: "flex", gap: 6 }}>
            {(["New", "Preview"] as const).map(type => (
              <button key={type} onClick={() => !placed && onBadgeTypeChange(type)}
                style={{
                  flex: 1, padding: "6px 0", borderRadius: "8px",
                  border: `1.5px solid ${badgeType === type ? ACCENT : "#0000001A"}`,
                  background: badgeType === type ? `${ACCENT}12` : "#FAFAFA",
                  color: badgeType === type ? ACCENT : "#666",
                  fontSize: "0.72rem", fontWeight: badgeType === type ? 600 : 400,
                  cursor: placed ? "default" : "pointer",
                  fontFamily: "inherit", transition: "all 0.15s",
                }}
              >{type}</button>
            ))}
          </div>
        </div>

        {/* Title */}
        <div style={{ marginBottom: "12px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "5px" }}>
            <p style={{ fontSize: "0.62rem", color: "#888", letterSpacing: "0.08em", fontWeight: 500 }}>TOOLTIP TITLE</p>
            <span style={{ fontSize: "0.58rem", color: titleText.length > 35 ? ACCENT : "#bbb" }}>{titleText.length}/40</span>
          </div>
          <input
            value={titleText}
            onChange={e => !placed && onTitleChange(e.target.value.slice(0, 40))}
            readOnly={placed}
            placeholder="Add a title…"
            style={{
              width: "100%", boxSizing: "border-box",
              border: "1px solid rgba(0,0,0,0.12)", borderRadius: "8px",
              padding: "7px 10px", fontSize: "0.75rem",
              color: "#131416", background: placed ? "#FAFAFA" : "#fff",
              outline: "none", fontFamily: "inherit",
            }}
          />
        </div>

        {/* Body */}
        <div style={{ marginBottom: "12px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "5px" }}>
            <p style={{ fontSize: "0.62rem", color: "#888", letterSpacing: "0.08em", fontWeight: 500 }}>TOOLTIP BODY</p>
            <span style={{ fontSize: "0.58rem", color: bodyText.length > 140 ? ACCENT : "#bbb" }}>{bodyText.length}/160</span>
          </div>
          <textarea
            value={bodyText}
            onChange={e => !placed && onBodyChange(e.target.value.slice(0, 160))}
            readOnly={placed}
            placeholder="Describe the feature…"
            rows={4}
            style={{
              width: "100%", boxSizing: "border-box",
              border: "1px solid rgba(0,0,0,0.12)", borderRadius: "8px",
              padding: "7px 10px", fontSize: "0.75rem",
              color: "#131416", resize: "none",
              background: placed ? "#FAFAFA" : "#fff",
              outline: "none", fontFamily: "inherit", lineHeight: 1.55,
            }}
          />
        </div>

        {/* Refine text */}
        {!placed && (
          <button onClick={onRefine}
            style={{
              width: "100%", padding: "7px", borderRadius: "8px",
              border: "1px solid #0000001A",
              background: refined ? "#F0FFF4" : "#FAFAFA",
              color: refined ? "#166534" : "#444",
              fontSize: "0.72rem", fontWeight: 500,
              cursor: "pointer", fontFamily: "inherit",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              marginBottom: "14px", transition: "all 0.15s",
            }}>
            <span style={{ fontSize: "0.85rem" }}>{refined ? "✓" : "✨"}</span>
            {refined ? "Text refined" : "Refine text with guidelines"}
          </button>
        )}

        <div style={{ height: 1, background: "rgba(0,0,0,0.07)", marginBottom: "14px" }} />

        {/* Element picker */}
        <div style={{ marginBottom: "14px" }}>
          <p style={{ fontSize: "0.62rem", color: "#888", letterSpacing: "0.08em", fontWeight: 500, marginBottom: "7px" }}>TARGET ELEMENT</p>
          {showStartHint && step === "idle" && !target && (
            <div style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "#FFF7ED",
              border: "1px solid rgba(234,128,64,0.38)",
              borderRadius: 8,
              padding: "9px 10px",
              marginBottom: 10,
              color: "#7A3B0A",
              boxShadow: "0 5px 18px rgba(122,59,10,0.1)",
            }}>
              <span style={{ fontSize: "0.7rem", fontWeight: 600, lineHeight: 1.35, flex: 1 }}>
                Start here — select a target element to place your badge.
              </span>
              <button
                type="button"
                aria-label="Dismiss start hint"
                onClick={() => setShowStartHint(false)}
                style={{
                  border: "none",
                  background: "transparent",
                  color: "#9A5B2C",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  fontSize: "0.75rem",
                  padding: 2,
                  lineHeight: 1,
                }}
              >
                ✕
              </button>
              <span style={{
                position: "absolute",
                left: 18,
                bottom: -5,
                width: 9,
                height: 9,
                background: "#FFF7ED",
                borderRight: "1px solid rgba(234,128,64,0.38)",
                borderBottom: "1px solid rgba(234,128,64,0.38)",
                transform: "rotate(45deg)",
              }} />
            </div>
          )}
          <div style={{
            border: target
              ? `1.5px solid ${ACCENT}`
              : step === "selecting"
              ? "1.5px dashed rgba(255,139,0,0.6)"
              : "1px solid rgba(0,0,0,0.12)",
            borderRadius: "8px",
            padding: "8px 12px",
            background: target ? `${ACCENT}08` : step === "selecting" ? `${ACCENT}05` : "#FAFAFA",
            display: "flex", alignItems: "center", gap: 8,
            transition: "all 0.2s",
          }}>
            {target ? (
              <>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                  <path d="M20 6L9 17l-5-5" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span style={{ fontSize: "0.72rem", color: "#131416", fontWeight: 500 }}>
                  {TARGET_LABELS[target]}
                </span>
                {!placed && (
                  <button onClick={onStartSelect}
                    style={{ marginLeft: "auto", fontSize: "0.6rem", color: "#888", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", padding: 0 }}>
                    Change
                  </button>
                )}
              </>
            ) : (
              <>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="3" stroke="#9CA3AF" strokeWidth="2"/>
                  <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <button onClick={onStartSelect}
                  style={{
                    fontSize: "0.72rem",
                    color: step === "selecting" ? ACCENT : "#555",
                    fontWeight: step === "selecting" ? 600 : 400,
                    background: "none", border: "none", cursor: "pointer",
                    fontFamily: "inherit", padding: 0,
                  }}>
                  {step === "selecting" ? "Selecting… click an element" : "Select target element"}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Place badge CTA or placed state */}
        {!placed ? (
          <button
            onClick={onPlaceBadge}
            disabled={!canPlace}
            style={{
              width: "100%", padding: "9px",
              borderRadius: "8px", border: "none",
              background: canPlace ? ACCENT : "#E5E7EB",
              color: canPlace ? "#fff" : "#9CA3AF",
              fontSize: "0.78rem", fontWeight: 600,
              cursor: canPlace ? "pointer" : "default",
              fontFamily: "inherit", transition: "background 0.15s",
            }}
          >
            Place badge
          </button>
        ) : (
          <div>
            <div style={{
              background: "#F0FFF4", border: "1px solid #86EFAC",
              borderRadius: "8px", padding: "10px 12px",
              display: "flex", alignItems: "center", gap: 8,
              marginBottom: "10px",
            }}>
              <span style={{ fontSize: "0.85rem" }}>✓</span>
              <div>
                <p style={{ fontSize: "0.72rem", fontWeight: 600, color: "#166534" }}>Badge placed</p>
                <p style={{ fontSize: "0.62rem", color: "#4ADE80", marginTop: "1px" }}>Click the badge in the product to preview</p>
              </div>
            </div>
            <button onClick={onReset}
              style={{
                width: "100%", padding: "8px",
                borderRadius: "8px", border: "1px solid #0000001A",
                background: "#FAFAFA", color: "#555",
                fontSize: "0.72rem", cursor: "pointer",
                fontFamily: "inherit",
              }}>
              Reset demo
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Main export ─────────────────────────────────────── */

export default function FeatureDiscoveryDemo() {
  const { isMobile } = useBreakpoint();
  const [step, setStep] = useState<Step>("idle");
  const [target, setTarget] = useState<TargetId | null>(null);
  const [badgeType, setBadgeType] = useState<"New" | "Preview">("New");
  const [titleText, setTitleText] = useState(DEFAULT_TITLE);
  const [bodyText, setBodyText] = useState(DEFAULT_BODY);
  const [refined, setRefined] = useState(false);

  function handleSelect(id: TargetId) {
    setTarget(id);
    setStep("selected");
  }

  function handleRefine() {
    setTitleText(REFINED_TITLE);
    setBodyText(REFINED_BODY);
    setRefined(true);
  }

  function handlePlaceBadge() {
    if (step === "selected") setStep("placed");
  }

  function handleBadgeClick() {
    if (step === "placed") setStep("tooltip");
    else if (step === "tooltip") setStep("placed");
  }

  function handleTooltipClose() {
    setStep("placed");
  }

  function handleReset() {
    setStep("idle");
    setTarget(null);
    setBadgeType("New");
    setTitleText(DEFAULT_TITLE);
    setBodyText(DEFAULT_BODY);
    setRefined(false);
  }

  return (
    <div className="product-demo" style={{
      borderRadius: 20, overflow: "hidden",
      border: "1px solid rgba(234,128,64,0.2)",
      boxShadow: "0 12px 60px rgba(0,0,0,0.10), 0 2px 8px rgba(0,0,0,0.05)",
      fontFamily: "'Google Sans', 'Inter', sans-serif",
      display: "flex",
      flexDirection: isMobile ? "column" : "row",
      height: isMobile ? "auto" : 560,
      fontSize: 13,
    }}>
      <ProductEnv
        step={step} target={target}
        badgeType={badgeType} title={titleText} body={bodyText}
        onSelect={handleSelect}
        onBadgeClick={handleBadgeClick}
        onTooltipClose={handleTooltipClose}
      />
      <ExtensionDrawer
        step={step} target={target}
        badgeType={badgeType} titleText={titleText} bodyText={bodyText} refined={refined}
        onBadgeTypeChange={setBadgeType}
        onTitleChange={setTitleText}
        onBodyChange={setBodyText}
        onRefine={handleRefine}
        onStartSelect={() => setStep("selecting")}
        onPlaceBadge={handlePlaceBadge}
        onReset={handleReset}
      />
    </div>
  );
}
