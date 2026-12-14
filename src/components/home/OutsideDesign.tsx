import outsideVideo from "@/assets/home/outside-of-work.mp4";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { outsideOfWork } from "@/content/home";

export function OutsideDesign() {
  const { isMobile } = useBreakpoint();

  return (
    <section style={{ padding: isMobile ? "72px 20px" : "120px 40px", background: "#FFFFFF" }}>
      <div style={{ maxWidth: "1160px", margin: "0 auto" }}>

        <div style={{ display: "flex", alignItems: "baseline", gap: "16px", marginBottom: isMobile ? "40px" : "72px" }}>
          <span style={{ fontSize: "0.7rem", color: "#aaa", letterSpacing: "0.12em", fontWeight: 500 }}>{outsideOfWork.number}</span>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 400, color: "#111", letterSpacing: "0", fontFamily: "'Google Sans', sans-serif" }}>
            {outsideOfWork.heading}
          </h2>
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
          gap: isMobile ? "32px" : "80px",
          alignItems: "center",
        }}>

          {/* Text */}
          <div style={{ maxWidth: isMobile ? "100%" : undefined }}>
            <p style={{
              fontSize: "clamp(1.4rem, 2.4vw, 2rem)",
              fontWeight: 300, lineHeight: 1.55, color: "#222",
              letterSpacing: "-0.02em", marginBottom: "28px",
              fontFamily: "'Google Sans', sans-serif",
            }}>
              {outsideOfWork.lead}
            </p>
            <p style={{ fontSize: "1rem", color: "#777", lineHeight: 1.78, fontWeight: 300 }}>
              {outsideOfWork.secondary}
            </p>
          </div>

          {/* Video */}
          <div style={{
            background: "linear-gradient(135deg, #F0EDE8 0%, #E8E4DD 100%)",
            borderRadius: "24px",
            height: isMobile ? "240px" : "320px",
            border: "1px solid rgba(0,0,0,0.05)",
            overflow: "hidden",
            position: "relative",
          }}>
            <video
              src={outsideVideo}
              autoPlay loop muted playsInline controls
              preload="metadata"
              aria-label="Outside of work video"
              style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", inset: 0 }}
            />
          </div>

        </div>
      </div>
    </section>
  );
}
