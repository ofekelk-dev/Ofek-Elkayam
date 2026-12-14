import { motion } from "motion/react";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { experience } from "@/content/home";

const items = experience.items;

export function Experience() {
  const { isMobile } = useBreakpoint();

  return (
    <section id="experience" style={{ padding: isMobile ? "72px 20px" : "120px 40px", background: "#F8F7F4" }}>
      <div style={{ maxWidth: "1160px", margin: "0 auto" }}>

        <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: isMobile ? "40px" : "72px" }}>
          <span style={{ fontSize: "0.7rem", color: "#aaa", letterSpacing: "0.12em", fontWeight: 500 }}>{experience.number}</span>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 400, color: "#111", letterSpacing: "0", fontFamily: "'Google Sans', sans-serif" }}>
            {experience.heading}
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.4, 0, 0.2, 1] }}
              style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr" : "280px 1fr",
                gap: isMobile ? "6px" : "40px",
                alignItems: "start",
                padding: isMobile ? "24px 0" : "32px 0",
                borderTop: "1px solid rgba(0,0,0,0.07)",
              }}
            >
              <div>
                <div style={{ fontSize: "0.95rem", fontWeight: 500, color: "#131416", letterSpacing: "-0.01em", fontFamily: "'Google Sans', sans-serif", marginBottom: item.org ? "2px" : 0 }}>
                  {item.role}
                </div>
                {item.org && (
                  <div style={{ fontSize: "0.8rem", color: "#999", fontWeight: 400 }}>{item.org}</div>
                )}
              </div>
              <div style={{ fontSize: "0.93rem", color: "#666", lineHeight: 1.72, fontWeight: 300, paddingTop: isMobile ? "0" : "2px" }}>
                {item.detail}
              </div>
            </motion.div>
          ))}
          <div style={{ borderTop: "1px solid rgba(0,0,0,0.07)" }} />
        </div>

      </div>
    </section>
  );
}
