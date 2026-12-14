import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { navAnchors, site } from "@/content/site";
import { PROJECTS } from "@/content/projects";
import { colors, layout } from "@/theme/tokens";

const NAV_LINKS = navAnchors;

const WORK_LINKS = PROJECTS.map((p) => ({ label: p.title, to: `/work/${p.slug}` }));

function scrollToSection(anchor: string) {
  document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" });
}

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const [mobileWorkOpen, setMobileWorkOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const { isMobile } = useBreakpoint();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setWorkOpen(false);
    setMobileWorkOpen(false);
  }, [location.pathname]);

  function handleAnchorClick(e: React.MouseEvent, anchor: string) {
    setMenuOpen(false);
    e.preventDefault();
    if (isHome) scrollToSection(anchor);
    else navigate({ pathname: "/", hash: `#${anchor}` });
  }

  const glassy = scrolled || !isHome || menuOpen || workOpen;

  return (
    <>
      <nav
        aria-label="Primary navigation"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          transition: "background 0.35s ease, border-color 0.35s ease",
          background: glassy ? "rgba(255,255,255,0.94)" : "transparent",
          backdropFilter: glassy ? "blur(16px)" : "none",
          WebkitBackdropFilter: glassy ? "blur(16px)" : "none",
          borderBottom: `1px solid ${glassy ? "rgba(0,0,0,0.07)" : "transparent"}`,
        }}
      >
        <div
          style={{
            maxWidth: layout.nav,
            margin: "0 auto",
            padding: isMobile ? "0 20px" : "0 40px",
            height: layout.navHeight,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Link
            to="/"
            style={{
              fontSize: "1.05rem",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: colors.ink,
              textDecoration: "none",
              flexShrink: 0,
            }}
          >
            {site.name}
          </Link>

          {isMobile ? (
            <button
              onClick={() => setMenuOpen((open) => !open)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "10px",
                color: "#131416",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <line x1="4" y1="4" x2="16" y2="16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <line x1="16" y1="4" x2="4" y2="16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                  <line x1="3" y1="7" x2="19" y2="7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <line x1="3" y1="11" x2="19" y2="11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <line x1="3" y1="15" x2="19" y2="15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              )}
            </button>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: "36px" }}>
              <div
                style={{ position: "relative", height: "68px", display: "flex", alignItems: "center" }}
                onMouseEnter={() => setWorkOpen(true)}
                onMouseLeave={() => setWorkOpen(false)}
                onFocus={() => setWorkOpen(true)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) setWorkOpen(false);
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
                  <Link
                    to="/work"
                    style={{ color: location.pathname.startsWith("/work") ? "#131416" : "#666", textDecoration: "none", transition: "color 0.2s" }}
                  >
                    Work
                  </Link>
                  <button
                    onClick={() => setWorkOpen((open) => !open)}
                    aria-label="Toggle work menu"
                    aria-expanded={workOpen}
                    style={{ border: 0, background: "transparent", color: "#777", cursor: "pointer", padding: "7px 2px", display: "flex" }}
                  >
                    <ChevronDown size={14} style={{ transform: workOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s ease" }} />
                  </button>
                </div>
                <AnimatePresence>
                  {workOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
                      style={{
                        position: "absolute",
                        top: "58px",
                        left: "-18px",
                        width: "300px",
                        padding: "8px",
                        borderRadius: "14px",
                        background: "rgba(255,255,255,0.98)",
                        border: "1px solid rgba(0,0,0,0.08)",
                        boxShadow: "0 18px 48px rgba(0,0,0,0.11)",
                      }}
                    >
                      {WORK_LINKS.map((item, index) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                            padding: "11px 12px",
                            borderRadius: "9px",
                            color: "#444",
                            textDecoration: "none",
                            transition: "background 0.18s ease, color 0.18s ease",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = "#F8F7F4";
                            e.currentTarget.style.color = "#131416";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "transparent";
                            e.currentTarget.style.color = "#444";
                          }}
                        >
                          <span style={{ color: "#aaa", fontSize: "0.7rem", letterSpacing: "0.08em" }}>0{index + 1}</span>
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {NAV_LINKS.map(({ label, anchor }) => (
                <a
                  key={label}
                  href={isHome ? `#${anchor}` : `/#${anchor}`}
                  onClick={(e) => handleAnchorClick(e, anchor)}
                  style={{ color: "#666", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#131416")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#666")}
                >
                  {label}
                </a>
              ))}
            </div>
          )}
        </div>

        <AnimatePresence>
          {isMobile && menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
              style={{
                background: "rgba(255,255,255,0.98)",
                borderBottom: "1px solid rgba(0,0,0,0.07)",
                padding: "8px 20px 20px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
                <Link to="/work" style={{ flex: 1, color: "#333", textDecoration: "none", padding: "13px 0" }}>
                  Work
                </Link>
                <button
                  onClick={() => setMobileWorkOpen((open) => !open)}
                  aria-label="Toggle work projects"
                  aria-expanded={mobileWorkOpen}
                  style={{ border: 0, background: "transparent", color: "#666", padding: "12px", display: "flex" }}
                >
                  <ChevronDown size={17} style={{ transform: mobileWorkOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s ease" }} />
                </button>
              </div>
              <AnimatePresence initial={false}>
                {mobileWorkOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    style={{ overflow: "hidden", borderBottom: "1px solid rgba(0,0,0,0.06)" }}
                  >
                    {WORK_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        style={{ display: "block", color: "#666", textDecoration: "none", padding: "11px 14px", fontSize: "0.95rem" }}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
              {NAV_LINKS.map(({ label, anchor }) => (
                <a
                  key={label}
                  href={isHome ? `#${anchor}` : `/#${anchor}`}
                  onClick={(e) => handleAnchorClick(e, anchor)}
                  style={{ color: "#444", textDecoration: "none", padding: "13px 0", borderBottom: "1px solid rgba(0,0,0,0.05)", display: "block" }}
                >
                  {label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <style>{`
        @media (max-width: 767px) {
          body { overflow-x: hidden; }
        }
      `}</style>
    </>
  );
}
