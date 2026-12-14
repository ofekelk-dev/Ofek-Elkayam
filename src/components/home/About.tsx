import { motion } from "motion/react";
import { about } from "@/content/home";

export function About() {
  return (
    <section id="about" style={{ padding: "120px 40px", background: "#F8F7F4" }}>
      <div style={{ maxWidth: "1160px", margin: "0 auto" }}>

        {/* Section label */}
        <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: "72px" }}>
          <span style={{ fontSize: "0.7rem", color: "#aaa", letterSpacing: "0.12em", fontWeight: 500 }}>{about.number}</span>
          <h2 style={{
            fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
            fontWeight: 400,
            color: "#111",
            letterSpacing: "0",
            fontFamily: "'Google Sans', sans-serif",
          }}>
            {about.heading}
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start" }}>

          {/* Left — pull quote */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            style={{
              fontSize: "clamp(1.15rem, 2vw, 1.55rem)",
              fontWeight: 300,
              lineHeight: 1.65,
              color: "#222",
              letterSpacing: "-0.015em",
              fontFamily: "'Google Sans', sans-serif",
              margin: 0,
            }}
          >
            {about.lead}
          </motion.p>

          {/* Right — secondary copy */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.4, 0, 0.2, 1] }}
            style={{
              fontSize: "1rem",
              color: "#666",
              lineHeight: 1.82,
              fontWeight: 300,
              margin: 0,
              paddingTop: "4px",
            }}
          >
            {about.secondary}
          </motion.p>

        </div>

        {/* Subtle divider */}
        <div style={{ height: "1px", background: "rgba(0,0,0,0.07)", marginTop: "80px" }} />

      </div>
    </section>
  );
}
