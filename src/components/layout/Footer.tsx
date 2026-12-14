import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { footer, site } from "@/content/site";

const EMAIL = site.email;

/** Contact footer: copy-email button, LinkedIn and CV links. Shown on the homepage and /work. */
export function Footer() {
  const { isMobile } = useBreakpoint();
  const [emailCopied, setEmailCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  const copyEmail = async () => {
    let copied = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = EMAIL;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand("copy");
        textarea.remove();
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setEmailCopied(true);
      if (resetTimer.current) clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => setEmailCopied(false), 2000);
    }
  };

  return (
    <footer id="contact" style={{ background: "#F8F7F4", padding: isMobile ? "64px 20px 48px" : "100px 40px 60px" }}>
      <div style={{ maxWidth: "1160px", margin: "0 auto" }}>

        {/* CTA block */}
        <div style={{ borderTop: "1px solid rgba(0,0,0,0.08)", paddingTop: isMobile ? "48px" : "64px", marginBottom: isMobile ? "48px" : "64px" }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr auto",
            alignItems: isMobile ? "flex-start" : "end",
            gap: isMobile ? "28px" : "40px",
          }}>
            <div>
              <p style={{ fontSize: "0.7rem", color: "#aaa", letterSpacing: "0.12em", fontWeight: 500, marginBottom: "16px" }}>
                {footer.eyebrow}
              </p>
              <h2 style={{
                fontSize: isMobile ? "clamp(2rem, 8vw, 3rem)" : "clamp(2rem, 5vw, 3.8rem)",
                fontWeight: 400, lineHeight: 1.1,
                letterSpacing: "0", color: "#111",
                fontFamily: "'Google Sans', sans-serif",
              }}>
                {footer.heading}
              </h2>
            </div>

            {/* CTA buttons */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: isMobile ? "flex-start" : "flex-end" }}>
              <button
                type="button"
                onClick={copyEmail}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "10px",
                  background: "#111", color: "#fff",
                  fontSize: "0.9rem", fontWeight: 500,
                  padding: isMobile ? "16px 28px" : "14px 24px",
                  border: "none", borderRadius: "999px", textDecoration: "none",
                  transition: "background 0.2s, transform 0.2s",
                  whiteSpace: "nowrap", letterSpacing: "-0.01em",
                  cursor: "pointer", fontFamily: "inherit",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "#333"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#111"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <span aria-live="polite">{emailCopied ? footer.ctaCopiedLabel : footer.ctaLabel}</span>
                {emailCopied ? <Check size={15} aria-hidden="true" /> : <ArrowUpRight size={15} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          paddingTop: "24px", borderTop: "1px solid #EBEBEB",
          flexWrap: "wrap", gap: "12px",
        }}>
          <span style={{ fontSize: "0.82rem", color: "#aaa", fontWeight: 300 }}>
            {site.copyright}
          </span>
          <div style={{ display: "flex", gap: "24px" }}>
            {[
              { label: footer.linkedInLabel, href: site.linkedInUrl },
              { label: footer.cvLabel, href: site.cvUrl },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: "0.82rem", color: "#888", textDecoration: "none", fontWeight: 300, transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#111")}
                onMouseLeave={e => (e.currentTarget.style.color = "#888")}
              >
                {label}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
