import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

/* ── Types ─────────────────────────────────────────────── */

/**
 * A single discriminated-union object replaces all individual mode/query/field
 * state variables. Every transition sets the ENTIRE state atomically, so the
 * rendered dropdown always matches what the bar label shows.
 */
type UIState =
  | { step: "idle" }
  | { step: "pickingField"; fieldQuery: string }
  | { step: "pickingValues"; field: string; valueQuery: string; tempValues: string[] }
  | { step: "editing"; filterIdx: number; valueQuery: string; tempValues: string[] };

interface ActiveFilter { field: string; values: string[] }

interface Row {
  id: number; rule: string; tags: string[];
  author: string; activity: string; alerting: boolean;
  severity: string; status: string; hostname: string;
}

/* ── Static data ────────────────────────────────────────── */

const FIELDS = ["Hostname", "Status", "Severity", "Owner", "Rule name"];

const FIELD_VALUES: Record<string, string[]> = {
  Hostname:    ["abu", "amazon.com", "atlassian.com", "azure.com", "allrecipes.com"],
  Status:      ["Open", "Closed", "In progress", "Draft"],
  Severity:    ["High", "Medium", "Low", "Informational"],
  Owner:       ["Maya Cohen", "Daniel Levy", "Alex Chen", "Priya Shah"],
  "Rule name": ["Suspicious login activity", "Data exfiltration attempt", "Unusual admin behavior", "Malware detection rule", "Failed authentication spike"],
};

const FIELD_TO_KEY: Record<string, keyof Row> = {
  Hostname: "hostname", Status: "status", Severity: "severity",
  Owner: "author", "Rule name": "rule",
};

const ROWS: Row[] = [
  { id:1,  rule:"Suspicious login activity",   tags:["endpoint","windows"],  author:"Maya Cohen",  activity:"2h ago",  alerting:true,  severity:"High",          status:"Open",        hostname:"abu" },
  { id:2,  rule:"Data exfiltration attempt",    tags:["network","identity"],  author:"Daniel Levy", activity:"4h ago",  alerting:true,  severity:"High",          status:"Open",        hostname:"amazon.com" },
  { id:3,  rule:"Unusual admin behavior",       tags:["identity","cloud"],    author:"Maya Cohen",  activity:"6h ago",  alerting:false, severity:"Medium",        status:"In progress", hostname:"atlassian.com" },
  { id:4,  rule:"Malware detection rule",       tags:["network"],             author:"Alex Chen",   activity:"8h ago",  alerting:true,  severity:"High",          status:"Open",        hostname:"abu" },
  { id:5,  rule:"Failed authentication spike",  tags:["endpoint","identity"], author:"Priya Shah",  activity:"12h ago", alerting:true,  severity:"High",          status:"Open",        hostname:"azure.com" },
  { id:6,  rule:"Data exfiltration attempt",    tags:["endpoint","file"],     author:"Daniel Levy", activity:"1d ago",  alerting:false, severity:"High",          status:"Closed",      hostname:"allrecipes.com" },
  { id:7,  rule:"Suspicious login activity",    tags:["email","identity"],    author:"Alex Chen",   activity:"1d ago",  alerting:true,  severity:"Medium",        status:"Open",        hostname:"abu" },
  { id:8,  rule:"Malware detection rule",       tags:["web","database"],      author:"Priya Shah",  activity:"2d ago",  alerting:false, severity:"Low",           status:"Draft",       hostname:"amazon.com" },
  { id:9,  rule:"Unusual admin behavior",       tags:["identity","network"],  author:"Maya Cohen",  activity:"2d ago",  alerting:true,  severity:"Medium",        status:"In progress", hostname:"atlassian.com" },
  { id:10, rule:"Failed authentication spike",  tags:["endpoint","web"],      author:"Daniel Levy", activity:"3d ago",  alerting:false, severity:"Informational", status:"Draft",       hostname:"abu" },
];

const SEV: Record<string, { bg: string; text: string }> = {
  High:          { bg:"#FEF3C7", text:"#92400E" },
  Medium:        { bg:"#FEF9C3", text:"#854D0E" },
  Low:           { bg:"#DCFCE7", text:"#166534" },
  Informational: { bg:"#EFF6FF", text:"#1E40AF" },
};
const STA: Record<string, { bg: string; text: string }> = {
  Open:          { bg:"#DCFCE7", text:"#166534" },
  Closed:        { bg:"#FEE2E2", text:"#991B1B" },
  "In progress": { bg:"#EFF6FF", text:"#1D4ED8" },
  Draft:         { bg:"#F3F4F6", text:"#9CA3AF" },
};

/* ── Shared UI atoms ────────────────────────────────────── */

function Checkbox({ checked }: { checked: boolean }) {
  return (
    <div style={{
      width:14, height:14, borderRadius:3, flexShrink:0,
      border:`1.5px solid ${checked ? "#7C3AED" : "#D1D5DB"}`,
      background: checked ? "#7C3AED" : "transparent",
      display:"flex", alignItems:"center", justifyContent:"center",
      transition:"all 0.15s",
    }}>
      {checked && (
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
          <path d="M1 4l2 2 4-3" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
    </div>
  );
}

function DropdownShell({ children, width=260 }: { children: React.ReactNode; width?: number }) {
  return (
    <motion.div
      initial={{ opacity:0, y:-8, scale:0.97 }}
      animate={{ opacity:1, y:0, scale:1 }}
      exit={{ opacity:0, y:-6, scale:0.98 }}
      transition={{ duration:0.17, ease:[0.4,0,0.2,1] }}
      style={{
        position:"absolute", top:"calc(100% + 4px)", left:44, zIndex:200,
        background:"#fff", borderRadius:10,
        border:"1px solid rgba(0,0,0,0.10)",
        boxShadow:"0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)",
        width, overflow:"hidden",
      }}
    >
      {children}
    </motion.div>
  );
}

function SearchBox({ value, onChange, placeholder, autoFocus=false }: {
  value: string; onChange: (v: string) => void;
  placeholder: string; autoFocus?: boolean;
}) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:6, background:"#F9FAFB", borderRadius:6, padding:"5px 8px", border:"1px solid rgba(0,0,0,0.07)" }}>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" style={{flexShrink:0}}>
        <circle cx="11" cy="11" r="7" stroke="#9CA3AF" strokeWidth="2"/>
        <path d="M21 21l-3-3" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round"/>
      </svg>
      <input
        autoFocus={autoFocus}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{border:"none",outline:"none",background:"transparent",fontSize:"0.75rem",color:"#131416",flex:1,minWidth:0}}
      />
    </div>
  );
}

function DropdownFooter({ onCancel, onApply, disabled, onClear }: {
  onCancel:()=>void; onApply:()=>void; disabled?:boolean; onClear?:()=>void;
}) {
  return (
    <div style={{ padding:"8px 12px", borderTop:"1px solid rgba(0,0,0,0.06)", display:"flex", alignItems:"center", gap:6, background:"#FAFAFA" }}>
      {onClear && (
        <button onClick={onClear}
          style={{ padding:"5px 10px", borderRadius:6, border:"none", background:"transparent", fontSize:"0.7rem", color:"#EF4444", cursor:"pointer", fontFamily:"inherit", marginRight:"auto" }}
          onMouseEnter={e=>(e.currentTarget.style.background="#FEF2F2")}
          onMouseLeave={e=>(e.currentTarget.style.background="transparent")}
        >Clear</button>
      )}
      <button onClick={onCancel}
        style={{ padding:"5px 14px", borderRadius:6, border:"1px solid rgba(0,0,0,0.12)", background:"transparent", fontSize:"0.73rem", color:"#555", cursor:"pointer", fontFamily:"inherit" }}
        onMouseEnter={e=>(e.currentTarget.style.background="#F3F4F6")}
        onMouseLeave={e=>(e.currentTarget.style.background="transparent")}
      >Cancel</button>
      <button onClick={onApply} disabled={!!disabled}
        style={{ padding:"5px 16px", borderRadius:6, border:"none", background:disabled?"#E5E7EB":"#7C3AED", color:disabled?"#9CA3AF":"#fff", fontSize:"0.73rem", cursor:disabled?"default":"pointer", fontFamily:"inherit", fontWeight:500, transition:"background 0.15s" }}
        onMouseEnter={e=>{ if(!disabled)(e.currentTarget.style.background="#6D28D9"); }}
        onMouseLeave={e=>{ if(!disabled)(e.currentTarget.style.background="#7C3AED"); }}
      >Apply</button>
    </div>
  );
}

/* ── Main component ─────────────────────────────────────── */

/** Interactive prototype of the Unified Filters bar (type-to-filter, chips, multi-select). */
export default function FilterDemo() {
  const [ui, setUI] = useState<UIState>({ step: "idle" });
  const [filters, setFilters] = useState<ActiveFilter[]>([]);
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  /* Close on outside click */
  useEffect(() => {
    function onOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setUI({ step: "idle" });
      }
    }
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  /* ── Derived from UIState ─────────────────── */

  // Field dropdown
  const fieldQuery = ui.step === "pickingField" ? ui.fieldQuery : "";
  const visibleFields = FIELDS.filter(f =>
    f.toLowerCase().includes(fieldQuery.toLowerCase())
  );

  // Value dropdown (new filter)
  const chosenField = ui.step === "pickingValues" ? ui.field : "";
  const chosenFieldOptions = FIELD_VALUES[chosenField] ?? [];
  const valueQuery = ui.step === "pickingValues" ? ui.valueQuery : "";
  const visibleValues = chosenFieldOptions.filter(v =>
    v.toLowerCase().includes(valueQuery.toLowerCase())
  );
  const tempValues = (ui.step === "pickingValues" || ui.step === "editing") ? ui.tempValues : [];

  // Edit popover
  const editFilter = ui.step === "editing" ? filters[ui.filterIdx] : null;
  const editOptions = editFilter ? (FIELD_VALUES[editFilter.field] ?? []) : [];
  const editQuery = ui.step === "editing" ? ui.valueQuery : "";
  const visibleEditOptions = editOptions.filter(v =>
    v.toLowerCase().includes(editQuery.toLowerCase())
  );

  // Table
  function rowMatchesAll(row: Row) {
    return filters.every(f => {
      const key = FIELD_TO_KEY[f.field];
      return !key || f.values.includes(row[key] as string);
    });
  }
  const visibleRows = filters.length > 0 ? ROWS.filter(rowMatchesAll) : ROWS;

  function chipLabel(f: ActiveFilter) {
    return f.values.length > 1
      ? `${f.field} = ${f.values[0]} +${f.values.length - 1} more`
      : `${f.field} = ${f.values[0]}`;
  }

  /* ── Atomic state transitions ─────────────── */

  // STEP 1: User types in the main input → search field names
  function onFieldQueryChange(e: React.ChangeEvent<HTMLInputElement>) {
    setUI({ step: "pickingField", fieldQuery: e.target.value });
  }
  function onInputFocus() {
    if (ui.step === "idle") setUI({ step: "pickingField", fieldQuery: "" });
  }

  // STEP 2: User clicks a field → switch to value-picking mode (completely replaces state)
  function pickField(fieldName: string) {
    const existing = filters.find(f => f.field === fieldName);
    setUI({
      step: "pickingValues",
      field: fieldName,
      valueQuery: "",
      tempValues: existing ? [...existing.values] : [],
    });
  }

  // Value search (inside the value dropdown only)
  function onValueQueryChange(q: string) {
    if (ui.step !== "pickingValues") return;
    setUI({ step: "pickingValues", field: ui.field, valueQuery: q, tempValues: ui.tempValues });
  }

  // Toggle a value checkbox
  function toggleValue(v: string) {
    if (ui.step === "pickingValues") {
      const next = ui.tempValues.includes(v)
        ? ui.tempValues.filter(x => x !== v)
        : [...ui.tempValues, v];
      setUI({ step: "pickingValues", field: ui.field, valueQuery: ui.valueQuery, tempValues: next });
    } else if (ui.step === "editing") {
      const next = ui.tempValues.includes(v)
        ? ui.tempValues.filter(x => x !== v)
        : [...ui.tempValues, v];
      setUI({ step: "editing", filterIdx: ui.filterIdx, valueQuery: ui.valueQuery, tempValues: next });
    }
  }

  // Apply new filter
  function applyFilter() {
    if (ui.step !== "pickingValues" || ui.tempValues.length === 0) return;
    const { field, tempValues: vals } = ui;
    setFilters(prev => {
      const idx = prev.findIndex(f => f.field === field);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { field, values: vals };
        return next;
      }
      return [...prev, { field, values: vals }];
    });
    setUI({ step: "idle" });
  }

  // Open edit popover for a chip
  function openEdit(i: number) {
    setUI({ step: "editing", filterIdx: i, valueQuery: "", tempValues: [...filters[i].values] });
  }

  // Edit search
  function onEditQueryChange(q: string) {
    if (ui.step !== "editing") return;
    setUI({ step: "editing", filterIdx: ui.filterIdx, valueQuery: q, tempValues: ui.tempValues });
  }

  // Apply edit
  function applyEdit() {
    if (ui.step !== "editing" || ui.tempValues.length === 0) return;
    const { filterIdx, tempValues: vals } = ui;
    setFilters(prev => {
      const next = [...prev];
      next[filterIdx] = { ...next[filterIdx], values: vals };
      return next;
    });
    setUI({ step: "idle" });
  }

  function clearEditValues() {
    if (ui.step !== "editing") return;
    setUI({ step: "editing", filterIdx: ui.filterIdx, valueQuery: ui.valueQuery, tempValues: [] });
  }

  function removeFilter(i: number) {
    setFilters(prev => prev.filter((_, j) => j !== i));
    if (ui.step === "editing" && ui.filterIdx === i) setUI({ step: "idle" });
  }

  function clearAll() {
    setFilters([]);
    setUI({ step: "idle" });
  }

  /* ── Render ─────────────────────────────────────────────── */
  return (
    <div className="product-demo" ref={containerRef} style={{
      borderRadius:20, overflow:"hidden",
      border:"1px solid rgba(124,58,237,0.14)",
      boxShadow:"0 12px 60px rgba(0,0,0,0.10), 0 2px 8px rgba(0,0,0,0.05)",
      fontFamily:"'Google Sans', 'Inter', sans-serif",
      userSelect:"none", fontSize:13,
    }}>

      {/* ── Top product bar ── */}
      <div style={{ background:"#0D1117", height:52, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 16px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          <span style={{ color:"#fff", fontSize:"0.82rem", fontWeight:500 }}>Google SecOps</span>
          <div style={{ width:1, height:14, background:"rgba(255,255,255,0.18)", margin:"0 2px" }}/>
          <span style={{ color:"rgba(255,255,255,0.42)", fontSize:"0.68rem", letterSpacing:"0.1em" }}>PRODUCT AREA</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:6 }}>
          {[
            <path key="b" d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>,
            <path key="g" d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>,
          ].map((p, i) => (
            <div key={i} style={{ width:28, height:28, borderRadius:6, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="rgba(255,255,255,0.45)">{p}</svg>
            </div>
          ))}
          <div style={{ width:28, height:28, borderRadius:"50%", background:"#B9BAFD", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.65rem", fontWeight:700, color:"#4338CA" }}>OE</div>
        </div>
      </div>

      {/* ── Content ── */}
      <div style={{ background:"#FFFFFF" }}>

        {/* ── Filter bar ── */}
        <div style={{ position:"relative", borderBottom:"1px solid rgba(0,0,0,0.07)", background:"#FAFAFA" }}>
          <div style={{ display:"flex", alignItems:"center", minHeight:48, padding:"6px 14px", gap:8, flexWrap:"wrap" }}>

            {/* Funnel */}
            <svg width="15" height="15" viewBox="0 0 24 24" style={{flexShrink:0}}>
              <path d="M4.25 5.61C6.57 8.59 10 13 10 13v6c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-6s3.43-4.41 5.75-7.39A1 1 0 0 0 18.95 4H5.04a1 1 0 0 0-.79 1.61z"
                fill={filters.length > 0 || ui.step !== "idle" ? "#7C3AED" : "#9CA3AF"}/>
            </svg>

            {/* Active chips */}
            <AnimatePresence mode="popLayout">
              {filters.map((f, i) => (
                <motion.div key={`${f.field}-${i}`}
                  initial={{ opacity:0, scale:0.85, x:-6 }}
                  animate={{ opacity:1, scale:1, x:0 }}
                  exit={{ opacity:0, scale:0.85, x:-4 }}
                  transition={{ duration:0.22, ease:[0.34,1.56,0.64,1] }}
                  style={{ display:"flex", alignItems:"stretch", flexShrink:0 }}
                >
                  <div onClick={() => openEdit(i)}
                    style={{
                      display:"inline-flex", alignItems:"center",
                      background: ui.step === "editing" && ui.filterIdx === i ? "#DDD6F0" : "#EDE9F6",
                      border:"1px solid #B9BAFD", borderRight:"none",
                      borderRadius:"6px 0 0 6px", padding:"3px 10px",
                      fontSize:"0.73rem", fontWeight:500, color:"#4338CA",
                      cursor:"pointer", whiteSpace:"nowrap", transition:"background 0.12s",
                    }}
                    onMouseEnter={e=>(e.currentTarget.style.background="#DDD6F0")}
                    onMouseLeave={e=>(e.currentTarget.style.background=ui.step==="editing"&&(ui as any).filterIdx===i?"#DDD6F0":"#EDE9F6")}
                  >
                    {chipLabel(f)}
                  </div>
                  <div onClick={() => removeFilter(i)}
                    style={{
                      display:"flex", alignItems:"center", justifyContent:"center",
                      background:"#EDE9F6", border:"1px solid #B9BAFD", borderLeft:"none",
                      borderRadius:"0 6px 6px 0", padding:"3px 7px",
                      cursor:"pointer", color:"#7C3AED", transition:"background 0.12s",
                    }}
                    onMouseEnter={e=>(e.currentTarget.style.background="#C4B5F0")}
                    onMouseLeave={e=>(e.currentTarget.style.background="#EDE9F6")}
                  >
                    <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
                      <path d="M1 1l7 7M8 1L1 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                    </svg>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/*
              "FieldName =" label — only rendered in pickingValues step.
              The main input is unmounted when this shows, so it cannot
              steal focus or intercept onChange events.
            */}
            {ui.step === "pickingValues" && (
              <span style={{ fontSize:"0.75rem", fontWeight:600, color:"#4338CA", whiteSpace:"nowrap", flexShrink:0 }}>
                {ui.field} =
              </span>
            )}

            {/*
              Main text input — only rendered in idle / pickingField steps.
              Its onChange writes ONLY to fieldQuery inside UIState.
              It has zero interaction with value search or selected field.
            */}
            {(ui.step === "idle" || ui.step === "pickingField") && (
              <input
                value={fieldQuery}
                onChange={onFieldQueryChange}
                onFocus={onInputFocus}
                placeholder={filters.length > 0 ? "Add filter…" : "Type to filter…"}
                style={{
                  border:"none", outline:"none", background:"transparent",
                  fontSize:"0.78rem",
                  color: fieldQuery ? "#131416" : "#9CA3AF",
                  flex:1, minWidth:120, cursor:"text",
                }}
              />
            )}

            {/* Clear all — shown in idle when filters exist */}
            <AnimatePresence>
              {filters.length > 0 && ui.step === "idle" && (
                <motion.button
                  initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
                  transition={{ duration:0.15 }}
                  onClick={clearAll}
                  style={{ border:"none", background:"transparent", fontSize:"0.72rem", color:"#9CA3AF", cursor:"pointer", padding:"2px 6px", borderRadius:4, fontFamily:"inherit", flexShrink:0, transition:"color 0.15s" }}
                  onMouseEnter={e=>(e.currentTarget.style.color="#EF4444")}
                  onMouseLeave={e=>(e.currentTarget.style.color="#9CA3AF")}
                >Clear all</motion.button>
              )}
            </AnimatePresence>

            {/* Right icons */}
            <div style={{ display:"flex", alignItems:"center", gap:1, flexShrink:0, marginLeft:"auto" }}>
              {[
                <svg key="s" width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="#9CA3AF" strokeWidth="2"/><path d="M21 21l-3-3" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round"/></svg>,
                <svg key="c" width="14" height="14" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1" stroke="#9CA3AF" strokeWidth="1.5"/><rect x="14" y="3" width="7" height="7" rx="1" stroke="#9CA3AF" strokeWidth="1.5"/><rect x="3" y="14" width="7" height="7" rx="1" stroke="#9CA3AF" strokeWidth="1.5"/><rect x="14" y="14" width="7" height="7" rx="1" stroke="#9CA3AF" strokeWidth="1.5"/></svg>,
                <svg key="e" width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/></svg>,
              ].map((icon, i) => (
                <div key={i}
                  style={{ width:28, height:28, borderRadius:4, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", transition:"background 0.1s" }}
                  onMouseEnter={e=>(e.currentTarget.style.background="#F3F4F6")}
                  onMouseLeave={e=>(e.currentTarget.style.background="transparent")}
                >{icon}</div>
              ))}
            </div>
          </div>

          {/* ── STEP 1: Field suggestions dropdown ── */}
          <AnimatePresence>
            {ui.step === "pickingField" && (
              <DropdownShell width={224}>
                <div style={{ padding:"6px 8px 4px" }}>
                  <p style={{ fontSize:"0.62rem", color:"#aaa", letterSpacing:"0.09em", padding:"2px 6px", fontWeight:600 }}>FILTER BY FIELD</p>
                </div>
                {visibleFields.length === 0 ? (
                  <div style={{ padding:"10px 14px", fontSize:"0.78rem", color:"#aaa" }}>No fields match</div>
                ) : visibleFields.map((f, i) => {
                  const isActive = filters.some(af => af.field === f);
                  const isHovered = i === 0 && !fieldQuery;
                  return (
                    <div key={f}
                      onClick={() => pickField(f)}
                      style={{
                        padding:"8px 14px", fontSize:"0.8rem", color:"#131416",
                        cursor:"pointer", display:"flex", alignItems:"center", gap:10,
                        background: isHovered ? "#F5F3FF" : "transparent",
                        transition:"background 0.1s",
                      }}
                      onMouseEnter={e=>(e.currentTarget.style.background="#F5F3FF")}
                      onMouseLeave={e=>(e.currentTarget.style.background=isHovered?"#F5F3FF":"transparent")}
                    >
                      <div style={{ width:6, height:6, borderRadius:"50%", background:isActive?"#7C3AED":"#E5E7EB", flexShrink:0 }}/>
                      <span style={{ flex:1 }}>{f}</span>
                      {isActive
                        ? <span style={{ fontSize:"0.62rem", color:"#B9BAFD", fontWeight:500 }}>active</span>
                        : <span style={{ fontSize:"0.62rem", color:"#D1D5DB" }}>
                            {["string","enum","enum","string","string"][FIELDS.indexOf(f)]}
                          </span>
                      }
                    </div>
                  );
                })}
                <div style={{ height:6 }}/>
              </DropdownShell>
            )}
          </AnimatePresence>

          {/* ── STEP 2: Value selection dropdown ── */}
          <AnimatePresence>
            {ui.step === "pickingValues" && (
              <DropdownShell width={280}>
                <div style={{ padding:"10px 12px 8px", borderBottom:"1px solid rgba(0,0,0,0.06)" }}>
                  <p style={{ fontSize:"0.72rem", color:"#131416", fontWeight:600, marginBottom:8 }}>
                    Select {ui.field} values
                  </p>
                  <SearchBox
                    autoFocus
                    value={valueQuery}
                    onChange={onValueQueryChange}
                    placeholder={`Search ${ui.field.toLowerCase()} values…`}
                  />
                </div>
                <div style={{ padding:"4px 0", maxHeight:220, overflowY:"auto" }}>
                  {/* Select all */}
                  <div
                    onClick={() => {
                      const allSelected = tempValues.length === chosenFieldOptions.length;
                      const next = allSelected ? [] : [...chosenFieldOptions];
                      setUI({ step:"pickingValues", field:ui.field, valueQuery:ui.valueQuery, tempValues:next });
                    }}
                    style={{ padding:"7px 12px", display:"flex", alignItems:"center", gap:8, cursor:"pointer", transition:"background 0.1s" }}
                    onMouseEnter={e=>(e.currentTarget.style.background="#F5F3FF")}
                    onMouseLeave={e=>(e.currentTarget.style.background="transparent")}
                  >
                    <Checkbox checked={chosenFieldOptions.length > 0 && tempValues.length === chosenFieldOptions.length}/>
                    <span style={{ fontSize:"0.78rem", color:"#555" }}>Select all</span>
                  </div>
                  {visibleValues.length === 0 ? (
                    <div style={{ padding:"10px 14px", fontSize:"0.75rem", color:"#aaa" }}>No values match</div>
                  ) : visibleValues.map(v => (
                    <div key={v} onClick={() => toggleValue(v)}
                      style={{ padding:"7px 12px", display:"flex", alignItems:"center", gap:8, cursor:"pointer", transition:"background 0.1s" }}
                      onMouseEnter={e=>(e.currentTarget.style.background="#F5F3FF")}
                      onMouseLeave={e=>(e.currentTarget.style.background="transparent")}
                    >
                      <Checkbox checked={tempValues.includes(v)}/>
                      <span style={{ fontSize:"0.78rem", color:"#131416" }}>{v}</span>
                    </div>
                  ))}
                </div>
                <DropdownFooter
                  onCancel={() => setUI({ step:"idle" })}
                  onApply={applyFilter}
                  disabled={tempValues.length === 0}
                />
              </DropdownShell>
            )}
          </AnimatePresence>

          {/* ── Edit popover ── */}
          <AnimatePresence>
            {ui.step === "editing" && editFilter && (
              <DropdownShell width={292}>
                <div style={{ padding:"10px 12px 8px", borderBottom:"1px solid rgba(0,0,0,0.06)" }}>
                  <p style={{ fontSize:"0.72rem", color:"#131416", fontWeight:600, marginBottom:8 }}>
                    Values for {editFilter.field}
                  </p>
                  <div style={{ display:"inline-flex", alignItems:"center", gap:5, background:"#F0EBF8", borderRadius:5, padding:"3px 9px", fontSize:"0.7rem", color:"#7C3AED", fontWeight:500, marginBottom:8 }}>
                    = equals
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <path d="M1 2.5l3 3 3-3" stroke="#7C3AED" strokeWidth="1.3" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <SearchBox
                    value={editQuery}
                    onChange={onEditQueryChange}
                    placeholder={`Search ${editFilter.field.toLowerCase()} values…`}
                  />
                </div>
                <div style={{ padding:"4px 0", maxHeight:200, overflowY:"auto" }}>
                  {visibleEditOptions.map(v => (
                    <div key={v} onClick={() => toggleValue(v)}
                      style={{
                        padding:"7px 12px", display:"flex", alignItems:"center", gap:8,
                        cursor:"pointer",
                        background: tempValues.includes(v) ? "#FAF8FF" : "transparent",
                        transition:"background 0.1s",
                      }}
                      onMouseEnter={e=>(e.currentTarget.style.background="#F5F3FF")}
                      onMouseLeave={e=>(e.currentTarget.style.background=tempValues.includes(v)?"#FAF8FF":"transparent")}
                    >
                      <Checkbox checked={tempValues.includes(v)}/>
                      <span style={{ fontSize:"0.78rem", color:"#131416" }}>{v}</span>
                    </div>
                  ))}
                </div>
                <DropdownFooter
                  onClear={clearEditValues}
                  onCancel={() => setUI({ step:"idle" })}
                  onApply={applyEdit}
                  disabled={tempValues.length === 0}
                />
              </DropdownShell>
            )}
          </AnimatePresence>
        </div>

        {/* ── Filter indicator ── */}
        <AnimatePresence>
          {filters.length > 0 && (
            <motion.div
              initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:"auto" }}
              exit={{ opacity:0, height:0 }} transition={{ duration:0.2 }}
              style={{ overflow:"hidden" }}
            >
              <div style={{ background:"#F5F3FF", borderBottom:"1px solid #E0D9F5", padding:"6px 16px", display:"flex", alignItems:"center", gap:8 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="9" stroke="#7C3AED" strokeWidth="2"/>
                  <path d="M12 8v4M12 16h.01" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <span style={{ fontSize:"0.7rem", color:"#7C3AED" }}>
                  Showing {visibleRows.length} of {ROWS.length} rules — {filters.map(chipLabel).join(", ")}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Table ── */}
        <div style={{ overflowX: "auto" }}>
         <div style={{ minWidth: 680 }}>
          {/* Header */}
          <div style={{
            display:"grid", gridTemplateColumns:"2.4fr 1fr 1fr 0.8fr 0.75fr 0.85fr 0.85fr",
            padding:"0 16px", height:36, alignItems:"center",
            background:"#F9FAFB", borderBottom:"1px solid rgba(0,0,0,0.07)",
          }}>
            {["Rule name","Tags","Author","Activity","Alerting","Severity","Status"].map(col => (
              <div key={col} style={{ fontSize:"0.62rem", fontWeight:600, color:"#6B7280", letterSpacing:"0.06em", textTransform:"uppercase" as const }}>{col}</div>
            ))}
          </div>

          {/* Rows */}
          <div style={{ overflowY:"auto", maxHeight:350 }}>
            <AnimatePresence mode="popLayout">
              {visibleRows.map(row => (
                <motion.div key={row.id} layout
                  initial={{ opacity:0, y:-8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-4 }}
                  transition={{ duration:0.22, ease:[0.4,0,0.2,1], layout:{ duration:0.25 } }}
                  style={{
                    display:"grid", gridTemplateColumns:"2.4fr 1fr 1fr 0.8fr 0.75fr 0.85fr 0.85fr",
                    padding:"0 16px", height:44, alignItems:"center",
                    borderBottom:"1px solid rgba(0,0,0,0.04)",
                    background: hoveredRow === row.id ? "#FAF8FF" : "transparent",
                    cursor:"default", transition:"background 0.1s",
                  }}
                  onMouseEnter={() => setHoveredRow(row.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                >
                  <div style={{ fontSize:"0.78rem", color:"#131416", fontWeight:500, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", paddingRight:12 }}>{row.rule}</div>
                  <div style={{ display:"flex", gap:4, alignItems:"center" }}>
                    <span style={{ fontSize:"0.62rem", color:"#6B7280", background:"#F3F4F6", padding:"1px 6px", borderRadius:4 }}>{row.tags[0]}</span>
                    {row.tags.length > 1 && <span style={{ fontSize:"0.62rem", color:"#9CA3AF" }}>+{row.tags.length-1}</span>}
                  </div>
                  <div style={{ fontSize:"0.74rem", color:"#555", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{row.author}</div>
                  <div style={{ fontSize:"0.72rem", color:"#888" }}>{row.activity}</div>
                  <div style={{ paddingLeft:6 }}>
                    <div style={{ width:8, height:8, borderRadius:"50%", background:row.alerting?"#22C55E":"#E5E7EB", boxShadow:row.alerting?"0 0 0 3px rgba(34,197,94,0.15)":"none" }}/>
                  </div>
                  <div>
                    <span style={{ fontSize:"0.63rem", fontWeight:600, color:SEV[row.severity]?.text??"#555", background:SEV[row.severity]?.bg??"#F3F4F6", padding:"2px 7px", borderRadius:4 }}>
                      {row.severity}
                    </span>
                  </div>
                  <div>
                    <span style={{ fontSize:"0.63rem", fontWeight:500, color:STA[row.status]?.text??"#555", background:STA[row.status]?.bg??"#F3F4F6", padding:"2px 7px", borderRadius:4 }}>
                      {row.status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Empty state */}
            <AnimatePresence>
              {visibleRows.length === 0 && (
                <motion.div
                  initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
                  transition={{ duration:0.25 }}
                  style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"48px 24px", gap:10 }}
                >
                  <div style={{ width:36, height:36, borderRadius:10, background:"#F0EBF8", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M4.25 5.61C6.57 8.59 10 13 10 13v6c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-6s3.43-4.41 5.75-7.39A1 1 0 0 0 18.95 4H5.04a1 1 0 0 0-.79 1.61z" fill="#B9BAFD"/>
                    </svg>
                  </div>
                  <p style={{ fontSize:"0.82rem", color:"#555", fontWeight:500, margin:0 }}>No results match the current filters.</p>
                  <button onClick={clearAll}
                    style={{ fontSize:"0.72rem", color:"#7C3AED", background:"none", border:"none", cursor:"pointer", fontFamily:"inherit", padding:"2px 0", textDecoration:"underline", textDecorationStyle:"dotted", textUnderlineOffset:2 }}
                  >Clear all filters</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div style={{ padding:"8px 16px", borderTop:"1px solid rgba(0,0,0,0.06)", background:"#FAFAFA", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <span style={{ fontSize:"0.68rem", color:"#9CA3AF" }}>
              {filters.length > 0 ? `${visibleRows.length} of ${ROWS.length} rules` : `${ROWS.length} rules`}
            </span>
            <div style={{ display:"flex", alignItems:"center", gap:4 }}>
              {[1,2,3].map(n => (
                <div key={n} style={{ width:24, height:24, borderRadius:4, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.65rem", color:n===1?"#7C3AED":"#9CA3AF", background:n===1?"#F0EBF8":"transparent", cursor:"pointer", fontWeight:n===1?600:400 }}>{n}</div>
              ))}
              <span style={{ fontSize:"0.65rem", color:"#9CA3AF" }}>…</span>
            </div>
          </div>
         </div>
        </div>
      </div>
    </div>
  );
}
