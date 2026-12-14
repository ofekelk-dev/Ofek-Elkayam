import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { LOOP_NODE, SECOPS_DARK as T, STEP_COLORS } from "./theme";

/* ── Interactive demo ─────────────────────────────────────
   Styled after the Google SecOps "new dark" theme: near-black
   neutrals, a 3×2 Step Selection grid (incl. AI Agents), and
   light-bodied nodes on the canvas.
   ─────────────────────────────────────────────────────── */

type Phase = "initial" | "loopAdded" | "actionAdded" | "running";
const TABS = ["Triggers", "Actions", "Flow", "Blocks", "Loops", "AI Agents"] as const;
type Tab = (typeof TABS)[number];

interface Placed {
  name: string;
  kind: "action" | "agent";
}

/* Category icons (simplified line icons, 18px) */
function TabIcon({ tab, color }: { tab: Tab; color: string }) {
  const p = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (tab) {
    case "Triggers":
      return (<svg {...p}><path d="M12 3l9 9-9 9-9-9z" /><path d="M12 8l4 4-4 4-4-4z" /></svg>);
    case "Actions":
      return (<svg {...p}><path d="M5 4l14 8-14 8z" /><path d="M9 12l2 2 4-4" /></svg>);
    case "Flow":
      return (<svg {...p}><rect x="3" y="9" width="6" height="6" rx="1" /><rect x="15" y="3" width="6" height="6" rx="1" /><rect x="15" y="15" width="6" height="6" rx="1" /><path d="M9 12h3v-6h3M12 12v6h3" /></svg>);
    case "Blocks":
      return (<svg {...p}><rect x="3" y="9" width="18" height="11" rx="1.5" /><path d="M7 9V6h4v3M13 9V6h4v3" /></svg>);
    case "Loops":
      return (<svg {...p}><path d="M7 7h9a4 4 0 010 8H9" /><path d="M11 18l-3-3 3-3" /><path d="M7 7a4 4 0 00-1 7.5" /></svg>);
    case "AI Agents":
      return <SparkleIcon color={color} size={18} />;
  }
}

function SparkleIcon({ color, size = 14 }: { color: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M9 7l3.5 5L9 17l-3.5-5z" />
      <path d="M17 3l1.4 2.6L21 7l-2.6 1.4L17 11l-1.4-2.6L13 7l2.6-1.4z" />
      <circle cx="16" cy="18" r="2" />
    </svg>
  );
}

/** Row in the Step Selection results list: colored icon block + name. */
function ResultRow({
  label, color, icon, state, onClick, badge, variant = "default",
}: {
  label: string; color: string; icon: ReactNode;
  state: "idle" | "clickable" | "selected"; onClick?: () => void; badge?: string;
  variant?: "default" | "agent";
}) {
  const clickable = state === "clickable";
  const selected = state === "selected";
  const agent = variant === "agent";
  return (
    <button
      onClick={clickable ? onClick : undefined}
      style={{
        width: "100%", display: "flex", alignItems: "stretch", textAlign: "left",
        marginBottom: 6, padding: 0, overflow: "hidden",
        background: agent ? "#2B2B3A" : selected ? `${color}1F` : T.surface,
        border: `1px solid ${selected || clickable ? color : agent ? "rgba(168,170,250,0.45)" : T.border}`,
        borderRadius: 6, cursor: clickable ? "pointer" : "default",
        fontFamily: "inherit", transition: "background 0.15s, border-color 0.15s",
        opacity: state === "idle" && !agent ? 0.75 : 1,
      }}
    >
      {!agent && (
        <span style={{ width: 30, flexShrink: 0, background: `${color}D0`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {icon}
        </span>
      )}
      <span style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", minWidth: 0 }}>
        {agent && <SparkleIcon color={T.text} size={13} />}
        <span style={{ fontSize: "0.7rem", fontWeight: 500, color: T.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{label}</span>
        {badge && (
          <span style={{ marginLeft: "auto", fontSize: "0.5rem", fontWeight: 700, color, border: `1px solid ${color}80`, padding: "1px 6px", borderRadius: 999, whiteSpace: "nowrap" }}>
            {badge}
          </span>
        )}
      </span>
    </button>
  );
}

/** Canvas node: colored header strip + light body, fixed 1.75:1 like the product canvas. */
function Node({ title, body, color, agent = false }: { title: string; body: string; color: string; agent?: boolean }) {
  return (
    <div style={{ width: 150, height: 86, borderRadius: 6, overflow: "hidden", border: `1.5px solid ${color}`, boxShadow: "0 2px 10px rgba(0,0,0,0.35)", flexShrink: 0, display: "flex", flexDirection: "column", background: T.cardBody }}>
      <div style={{ background: color, height: 21, flexShrink: 0, padding: "0 7px", display: "flex", alignItems: "center", gap: 5 }}>
        {agent ? (
          <SparkleIcon color="#fff" size={10} />
        ) : (
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" aria-hidden="true"><path d="M7 7h9a4 4 0 010 8H9" /><path d="M11 18l-3-3 3-3" /></svg>
        )}
        <span style={{ flex: 1, fontSize: "0.56rem", fontWeight: 600, color: "#fff", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{title}</span>
        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.5" /></svg>
      </div>
      <div style={{ flex: 1, position: "relative", padding: "6px 8px 0" }}>
        <p style={{ fontSize: "0.52rem", color: T.cardText, margin: 0, lineHeight: 1.4, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{body}</p>
        <span aria-hidden="true" style={{ position: "absolute", right: 7, bottom: 4, fontSize: "0.5rem", fontWeight: 700, color: T.cardText, opacity: 0.6 }}>A</span>
      </div>
    </div>
  );
}

function Connector({ accent = false }: { accent?: boolean }) {
  const c = accent ? `${LOOP_NODE}B0` : "rgba(255,255,255,0.35)";
  return (
    <div style={{ display: "flex", alignItems: "center", flexShrink: 0, padding: "0 2px" }}>
      <div style={{ width: 10, height: 1.5, background: c }} />
      <span style={{ width: 7, height: 7, borderRadius: "50%", border: `1.5px solid ${T.primary}`, background: T.canvas, flexShrink: 0 }} />
      <div style={{ width: 10, height: 1.5, background: c }} />
    </div>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <span style={{ width: 26, height: 14, borderRadius: 999, background: on ? T.primary : "#4A4A50", position: "relative", display: "inline-block", flexShrink: 0, transition: "background 0.2s" }}>
      <span style={{ position: "absolute", top: 2, left: on ? 14 : 2, width: 10, height: 10, borderRadius: "50%", background: on ? T.onPrimary : "#C8C8CC", transition: "left 0.2s" }} />
    </span>
  );
}

const ACTIONS = [
  { name: "Enrich IP", desc: "Look up threat intel for an IP" },
  { name: "Create Ticket", desc: "Open a case for analyst remediation" },
  { name: "Run Query", desc: "Execute a UDM search query" },
  { name: "Send Alert", desc: "Notify a user or channel" },
];

const SECOPS_AGENTS = [
  "Analyze and Structure Output",
  "Ask SecOps Agent",
  "Chronicle - Run Threat Hunt",
  "Enrichment Agent",
  "Triage and Investigation Agent",
];

const EXTERNAL_AGENT_GROUPS = ["Anthropic Claude Agents", "Google Cloud Vertex AI Agents"];

const GENERIC_PANEL: Partial<Record<Tab, string[]>> = {
  Triggers: ["Alert created", "Rule match", "Scheduled", "Manual trigger"],
  Flow: ["If / Else", "Condition", "Parallel", "Wait"],
  Blocks: ["HTTP request", "Code block", "Transform data", "Extract fields"],
};

const HINT: Record<Phase, string> = {
  initial: "Open Loops → click For Each Loop to add it to the canvas",
  loopAdded: "Switch to Actions or AI Agents → click a step to place it inside the loop",
  actionAdded: "Click Run Simulator to execute the playbook",
  running: "Simulator running",
};

/** Interactive prototype: add a For Each loop, place an action or AI agent inside, and run the simulator. */
export function PlaybookLoopsDemo() {
  const { isMobile } = useBreakpoint();
  const [phase, setPhase] = useState<Phase>("initial");
  const [activeTab, setActiveTab] = useState<Tab>("Loops");
  const [placed, setPlaced] = useState<Placed | null>(null);
  const [agentsOpen, setAgentsOpen] = useState(true);

  const canRun = phase === "actionAdded";
  const placing = phase === "loopAdded";

  function place(step: Placed) {
    setPlaced(step);
    setPhase("actionAdded");
  }

  function reset() {
    setPhase("initial");
    setActiveTab("Loops");
    setPlaced(null);
  }

  const sectionLabel = (text: string) => (
    <p style={{ fontSize: "0.64rem", color: T.textMuted, fontWeight: 500, margin: "2px 0 8px" }}>{text}</p>
  );

  const resultCount: Record<Tab, number> = {
    Triggers: 4, Actions: ACTIONS.length, Flow: 4, Blocks: 4, Loops: 1, "AI Agents": SECOPS_AGENTS.length,
  };

  return (
    <div className="product-demo" style={{
      display: "flex", flexDirection: isMobile ? "column" : "row",
      borderRadius: 20, overflow: "hidden",
      border: "1px solid rgba(0,0,0,0.12)",
      boxShadow: "0 16px 60px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.05)",
      fontFamily: "'Google Sans', 'Inter', sans-serif",
      background: T.canvas,
    }}>

      {/* ── LEFT: Step Selection Panel ── */}
      <div style={{
        width: isMobile ? "100%" : 268, flexShrink: 0,
        background: T.panel,
        borderRight: isMobile ? "none" : `1px solid ${T.border}`,
        borderBottom: isMobile ? `1px solid ${T.border}` : "none",
        display: "flex", flexDirection: "column",
        maxHeight: isMobile ? 420 : undefined,
        overflow: "hidden",
      }}>
        <div style={{ padding: "14px 14px 0", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <p style={{ fontSize: "0.8rem", color: T.text, fontWeight: 600, margin: 0 }}>Step Selection</p>
            <span aria-hidden="true" style={{ color: T.textMuted, fontSize: "0.8rem", lineHeight: 1 }}>✕</span>
          </div>

          {/* 3×2 category grid */}
          <div role="tablist" aria-label="Step categories" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 6 }}>
            {TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4,
                    padding: "9px 4px", borderRadius: 7,
                    background: isActive ? T.surfaceHover : T.surface,
                    border: `1.5px solid ${isActive ? "rgba(255,255,255,0.85)" : T.border}`,
                    cursor: "pointer", fontFamily: "inherit", transition: "border-color 0.15s, background 0.15s",
                  }}
                >
                  <TabIcon tab={tab} color={STEP_COLORS[tab]} />
                  <span style={{ fontSize: "0.62rem", fontWeight: 600, color: T.text, whiteSpace: "nowrap" }}>{tab}</span>
                </button>
              );
            })}
          </div>

          {/* Search */}
          <div style={{ display: "flex", alignItems: "center", gap: 7, padding: "10px 2px 7px", borderBottom: `1px solid ${T.border}`, marginTop: 6 }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={T.textMuted} strokeWidth="2.4" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
            <span style={{ fontSize: "0.66rem", color: T.textFaint }}>Search...</span>
          </div>
        </div>

        {/* Results */}
        <div style={{ flex: 1, overflowY: "auto", padding: "10px 14px 14px" }}>
          {sectionLabel(`${resultCount[activeTab]} ${resultCount[activeTab] === 1 ? "Result" : "Results"} found`)}

          {activeTab === "Loops" && (() => {
            const isAdded = phase !== "initial";
            return (
              <ResultRow
                label="For Each Loop"
                color={STEP_COLORS.Loops}
                icon={<TabIcon tab="Loops" color="#fff" />}
                state={isAdded ? "selected" : "clickable"}
                badge={isAdded ? "ON CANVAS" : "NEW"}
                onClick={() => { setPhase("loopAdded"); setActiveTab("Actions"); }}
              />
            );
          })()}

          {activeTab === "Actions" && (
            <>
              {placing && (
                <p style={{ fontSize: "0.62rem", color: T.success, margin: "0 0 8px" }}>Click an action to place it inside the loop</p>
              )}
              {ACTIONS.map((a) => {
                const isSelected = placed?.name === a.name;
                return (
                  <ResultRow
                    key={a.name}
                    label={a.name}
                    color={STEP_COLORS.Actions}
                    icon={<TabIcon tab="Actions" color={T.onPrimary} />}
                    state={isSelected ? "selected" : placing ? "clickable" : "idle"}
                    badge={isSelected ? "ON CANVAS" : undefined}
                    onClick={() => place({ name: a.name, kind: "action" })}
                  />
                );
              })}
            </>
          )}

          {activeTab === "AI Agents" && (
            <>
              <p style={{ fontSize: "0.7rem", color: T.text, fontWeight: 600, margin: "4px 0 8px" }}>Built-in Google SecOps</p>
              <button
                onClick={() => setAgentsOpen((o) => !o)}
                aria-expanded={agentsOpen}
                style={{ width: "100%", display: "flex", alignItems: "center", gap: 8, padding: "4px 0 8px", background: "transparent", border: "none", cursor: "pointer", fontFamily: "inherit" }}
              >
                <SparkleIcon color={T.text} size={16} />
                <span style={{ fontSize: "0.72rem", color: T.text, fontWeight: 500, flex: 1, textAlign: "left" }}>Google SecOps AI Agents</span>
                <span aria-hidden="true" style={{ color: T.textMuted, fontSize: "0.7rem", transform: agentsOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>⌄</span>
              </button>
              {agentsOpen && SECOPS_AGENTS.map((name) => {
                const isSelected = placed?.name === name;
                return (
                  <ResultRow
                    key={name}
                    variant="agent"
                    label={name}
                    color="#A8AAFA"
                    icon={null}
                    state={isSelected ? "selected" : placing ? "clickable" : "idle"}
                    badge={isSelected ? "ON CANVAS" : undefined}
                    onClick={() => place({ name, kind: "agent" })}
                  />
                );
              })}
              <div style={{ borderTop: `1px solid ${T.border}`, marginTop: 10, paddingTop: 10 }}>
                <p style={{ fontSize: "0.66rem", color: T.textMuted, fontWeight: 500, margin: "0 0 4px" }}>Connected External Agents</p>
                {EXTERNAL_AGENT_GROUPS.map((g) => (
                  <div key={g} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderBottom: `1px solid ${T.hairline}` }}>
                    <SparkleIcon color={T.textMuted} size={14} />
                    <span style={{ fontSize: "0.68rem", color: T.text, flex: 1 }}>{g}</span>
                    <span aria-hidden="true" style={{ color: T.textMuted, fontSize: "0.7rem" }}>⌄</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {(activeTab === "Triggers" || activeTab === "Flow" || activeTab === "Blocks") &&
            (GENERIC_PANEL[activeTab] || []).map((name) => (
              <ResultRow key={name} label={name} color={STEP_COLORS[activeTab]} icon={<TabIcon tab={activeTab} color="#1C1C1F" />} state="idle" />
            ))}
        </div>
      </div>

      {/* ── RIGHT: Canvas ── */}
      <div style={{ flex: 1, minWidth: 0, background: T.canvas, display: "flex", flexDirection: "column", overflow: "hidden", minHeight: isMobile ? 380 : 480 }}>

        {/* Top bar */}
        <div style={{ height: 48, padding: "0 14px", borderBottom: `1px solid ${T.hairline}`, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexShrink: 0, background: T.panel }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
            <Toggle on />
            <span style={{ color: T.text, fontSize: "0.76rem", fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>GCP Anomalous Access</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.62rem", color: T.textMuted }}>
              Simulator <Toggle on={phase === "running"} />
            </span>
            <AnimatePresence>
              {canRun && (
                <motion.button
                  key="run-btn"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  onClick={() => setPhase("running")}
                  style={{
                    padding: "5px 12px", borderRadius: 999, border: "none",
                    background: T.primary, color: T.onPrimary, fontSize: "0.66rem", fontWeight: 600,
                    cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap",
                  }}
                >Run Simulator</motion.button>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Instruction bar */}
        {phase !== "running" && (
          <div style={{ padding: "6px 14px", borderBottom: `1px solid ${T.hairline}`, flexShrink: 0 }}>
            <p style={{ fontSize: "0.64rem", color: T.textMuted, margin: 0 }}>{HINT[phase]}</p>
          </div>
        )}

        <AnimatePresence>
          {phase === "running" && (
            <motion.div
              key="sim-banner"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 7, padding: "6px 14px", flexShrink: 0, background: "rgba(168,199,250,0.08)", borderBottom: "1px solid rgba(168,199,250,0.16)" }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: T.primary, flexShrink: 0 }} />
              <span style={{ fontSize: "0.68rem", color: T.primary, fontWeight: 500 }}>Simulator is on</span>
            </motion.div>
          )}
        </AnimatePresence>

        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Canvas flow */}
          <div style={{
            flex: 1, overflow: "auto", display: "flex", alignItems: "center", justifyContent: "flex-start", padding: "18px 20px",
            backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "18px 18px",
          }}>
            {phase === "initial" ? (
              <div style={{ margin: "auto", textAlign: "center" }}>
                <p style={{ fontSize: "0.75rem", color: T.textFaint, margin: 0, lineHeight: 1.7 }}>
                  Click <strong style={{ color: T.textMuted, fontWeight: 600 }}>For Each Loop</strong> in the panel<br />to start building
                </p>
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "center", minWidth: "max-content", margin: "0 auto" }}>
                <div style={{ display: "flex", alignItems: "center", border: `1px dashed ${LOOP_NODE}70`, borderRadius: 12, padding: "12px 12px", background: `${LOOP_NODE}0A` }}>
                  <Node title="For Each Loop_1_Start" body="Iterate over an array of entities, events or list items." color={LOOP_NODE} />
                  <Connector accent />
                  {phase === "loopAdded" || !placed ? (
                    <div style={{
                      width: 150, height: 86, border: "1.5px dashed rgba(255,255,255,0.55)", borderRadius: 6,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: T.text, fontSize: "0.6rem", fontWeight: 600, background: T.canvas,
                    }}>
                      Drag a step over here
                    </div>
                  ) : (
                    <motion.div key="placed-step" initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.22 }}>
                      <Node
                        title={placed.name}
                        body={placed.kind === "agent" ? "AI agent step · runs for each item" : (ACTIONS.find((a) => a.name === placed.name)?.desc ?? "")}
                        color={placed.kind === "agent" ? "#6F72C9" : "#4F7FD0"}
                        agent={placed.kind === "agent"}
                      />
                    </motion.div>
                  )}
                  <Connector accent />
                  <Node title="For Each Loop_1_End" body="Returns the results of the loop." color={LOOP_NODE} />
                </div>
              </div>
            )}
          </div>

          {/* Simulator panel */}
          <AnimatePresence>
            {phase === "running" && (
              <motion.div
                key="simulator-panel"
                initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
                transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                style={{ background: T.panel, borderTop: `1px solid ${T.border}`, padding: "14px 18px", flexShrink: 0, maxHeight: "52%", overflowY: "auto" }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                  <div>
                    <p style={{ fontSize: "0.6rem", color: T.textFaint, margin: "0 0 2px" }}>Playbook simulator</p>
                    <p style={{ fontSize: "0.76rem", fontWeight: 500, color: T.text, margin: 0 }}>GCP Anomalous Access</p>
                  </div>
                  <button onClick={reset} style={{ padding: "5px 12px", borderRadius: 999, border: `1px solid ${T.border}`, background: "transparent", fontSize: "0.62rem", color: T.textMuted, cursor: "pointer", fontFamily: "inherit" }}>
                    Reset demo
                  </button>
                </div>
                {[
                  { label: "Trigger: Alert received", indent: 0, time: "0.1s" },
                  { label: "For Each Loop  ·  2 iterations", indent: 0, time: "0.8s" },
                  { label: `↳  Iteration 1  —  ${placed?.name ?? ""}`, indent: 1, time: "0.3s" },
                  { label: `↳  Iteration 2  —  ${placed?.name ?? ""}`, indent: 1, time: "0.4s" },
                ].map((row, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, paddingLeft: row.indent * 14 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: T.success, flexShrink: 0 }} />
                    <span style={{ fontSize: "0.66rem", color: T.textMuted, flex: 1 }}>{row.label}</span>
                    <span style={{ fontSize: "0.58rem", color: T.textFaint, fontFamily: "monospace" }}>{row.time}</span>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
