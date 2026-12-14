import { useState } from "react";
import { motion } from "motion/react";
import lecturePhoto from "@/assets/home/lecture-product-experts.jpg";
import { Lightbox } from "@/components/ui/Lightbox";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { teaching } from "@/content/home";

export function Teaching() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const { isMobile } = useBreakpoint();

  return (
    <section id="teaching" style={{ padding: isMobile ? "72px 20px" : "120px 40px", background: "#FFFFFF" }}>
      <div style={{ maxWidth: "1160px", margin: "0 auto" }}>

        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap: isMobile ? "32px" : "72px",
          alignItems: "start",
        }}>

          {/* Text side */}
          <div style={{
            maxWidth: isMobile ? "100%" : undefined,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "24px",
          }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "16px" }}>
              <span style={{ fontSize: "0.7rem", color: "#aaa", letterSpacing: "0.12em", fontWeight: 500 }}>{teaching.number}</span>
              <h2 style={{
                fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
                fontWeight: 400, color: "#111",
                letterSpacing: "0",
                fontFamily: "'Google Sans', sans-serif",
                margin: 0,
              }}>
                {teaching.heading}
              </h2>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
              style={{
                fontSize: "clamp(1.05rem, 1.8vw, 1.4rem)",
                fontWeight: 300, lineHeight: 1.7, color: "#222",
                letterSpacing: "-0.01em",
                fontFamily: "'Google Sans', sans-serif",
                margin: 0,
              }}
            >
              {teaching.lead}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
              style={{ fontSize: "1rem", color: "#777", lineHeight: 1.82, fontWeight: 300, margin: 0 }}
            >
              {teaching.secondary}
            </motion.p>
          </div>

          {/* Photo side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            onClick={() => setLightboxOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setLightboxOpen(true);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`Open image: ${teaching.photoAlt}`}
            style={{
              borderRadius: "20px", overflow: "hidden",
              aspectRatio: "4/3",
              boxShadow: "0 8px 48px rgba(0,0,0,0.1), 0 2px 8px rgba(0,0,0,0.05)",
              position: "relative",
              border: "1px solid rgba(0,0,0,0.06)",
              cursor: "zoom-in",
            }}
          >
            <img
              src={lecturePhoto}
              alt={teaching.photoAlt}
              loading="lazy"
              decoding="async"
              width={1600}
              height={1200}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }}
            />
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.08))",
              pointerEvents: "none",
            }} />
          </motion.div>
          <Lightbox src={lecturePhoto} alt={teaching.photoAlt} open={lightboxOpen} onClose={() => setLightboxOpen(false)} />

        </div>
      </div>
    </section>
  );
}
