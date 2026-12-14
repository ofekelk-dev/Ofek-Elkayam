import { motion } from "motion/react";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { peerFeedback } from "@/content/home";

const quotes = peerFeedback.quotes;

function Card({ quote, index, noRotate }: { quote: (typeof quotes)[number]; index: number; noRotate?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.09, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      style={{
        background: "rgba(255,255,255,0.82)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        border: "1px solid rgba(0,0,0,0.07)",
        borderRadius: "14px",
        padding: "28px 28px 24px",
        boxShadow: "0 2px 16px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.04)",
        transform: noRotate ? "none" : `rotate(${quote.rotate})`,
        cursor: "default",
        display: "flex",
        flexDirection: "column" as const,
        gap: "16px",
      }}
    >
      <div style={{ width: 6, height: 6, borderRadius: "50%", background: quote.accent, boxShadow: `0 0 0 3px ${quote.accent}30`, flexShrink: 0 }} />
      <p style={{ fontSize: "0.95rem", fontWeight: 400, color: "#1A1A1A", lineHeight: 1.65, letterSpacing: "-0.01em", margin: 0, fontFamily: "'Google Sans', sans-serif" }}>
        "{quote.text}"
      </p>
      <span style={{ fontSize: "0.68rem", color: "#aaa", fontWeight: 400, letterSpacing: "0.04em" }}>
        {quote.label}
      </span>
    </motion.div>
  );
}

export function PeerFeedback() {
  const { isMobile } = useBreakpoint();

  return (
    <section style={{ padding: isMobile ? "72px 20px" : "120px 40px", background: "#FFFFFF" }}>
      <div style={{ maxWidth: "1160px", margin: "0 auto" }}>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          style={{ marginBottom: isMobile ? "36px" : "72px" }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: "14px" }}>
            <span style={{ fontSize: "0.7rem", color: "#aaa", letterSpacing: "0.12em", fontWeight: 500 }}>{peerFeedback.number}</span>
            <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 400, color: "#111", letterSpacing: "0", fontFamily: "'Google Sans', sans-serif", margin: 0 }}>
              {peerFeedback.heading}
            </h2>
          </div>
          <p style={{ fontSize: "0.88rem", color: "#aaa", fontWeight: 300, marginLeft: "calc(0.7rem + 16px + 4px)", letterSpacing: "0.01em" }}>
            {peerFeedback.intro}
          </p>
        </motion.div>

        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr 1fr" : "1fr 1fr 1fr",
          gap: isMobile ? "12px" : "20px",
          alignItems: "stretch",
        }}>
          {quotes.map((quote, i) => (
            <Card key={i} quote={quote} index={i} noRotate={isMobile} />
          ))}
        </div>
      </div>
    </section>
  );
}
