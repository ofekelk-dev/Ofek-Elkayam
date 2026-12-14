import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { PROJECTS } from "@/content/projects";
import { PROJECT_IMAGES } from "@/content/projectImages";
import { selectedWork } from "@/content/home";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { Img } from "@/components/ui/Img";

/** List of project cards. `homepage` switches between the homepage and /work layouts. */
export function ProjectList({
  showDemoCallouts = true,
  homepage = false,
}: {
  showDemoCallouts?: boolean;
  homepage?: boolean;
}) {
  const { isMobile } = useBreakpoint();

  return (
    <div>
      {PROJECTS.map((project, index) => {
        const image = PROJECT_IMAGES[project.slug];

        return (
          <section
            key={project.slug}
            aria-labelledby={`project-${project.slug}`}
            style={{
              width: "100%",
              padding: isMobile ? "44px 0" : "64px 0",
              borderBottom: homepage && index === PROJECTS.length - 1 ? "1px solid #00000014" : "none",
            }}
          >
            <Link
              to={`/work/${project.slug}`}
              style={{ color: "#131416", textDecoration: "none", display: "block" }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: isMobile ? "minmax(0, 1fr)" : "minmax(0, 2fr) minmax(0, 3fr)",
                  gap: isMobile ? "30px" : "56px",
                  alignItems: "center",
                }}
              >
                <div style={{
                  minWidth: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: "20px",
                  textAlign: "left",
                }}>
                  {homepage ? (
                    <span style={{ fontWeight: 600, letterSpacing: "0.08em", color: project.accent }}>
                      {project.title}
                    </span>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "6px" }}>
                      <>
                        <span style={{ fontWeight: 600, letterSpacing: "0.14em", color: project.accent }}>
                          {project.title}
                        </span>
                        <span style={{ color: "#777", fontWeight: 300 }}>
                          {project.roleLabel}
                        </span>
                      </>
                    </div>
                  )}

                  <h3
                    id={`project-${project.slug}`}
                    style={{
                      fontSize: isMobile ? "clamp(1.65rem, 7vw, 2.2rem)" : "clamp(1.75rem, 2.8vw, 2.5rem)",
                      fontWeight: 500,
                      lineHeight: 1.12,
                      letterSpacing: "0",
                      color: "#0D0D0D",
                      margin: 0,
                    }}
                  >
                    {project.headline}
                  </h3>

                  {homepage && (
                    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px" }}>
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            color: project.accent,
                            background: `${project.accentLight}35`,
                            border: `1px solid ${project.accentLight}80`,
                            borderRadius: "999px",
                            padding: "5px 10px",
                            fontWeight: 500,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <p
                    style={{
                      fontSize: "1.08rem",
                      color: "#444",
                      lineHeight: 1.65,
                      fontWeight: 300,
                      margin: 0,
                      maxWidth: "480px",
                    }}
                  >
                    {homepage ? project.homepageDescription : project.impact}
                  </p>

                  {!homepage && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
                      {project.workTags.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            color: project.accent,
                            background: `${project.accentLight}35`,
                            border: `1px solid ${project.accentLight}80`,
                            borderRadius: "999px",
                            padding: "5px 10px",
                            fontWeight: 500,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {!homepage && (
                    <div style={{ maxWidth: "490px" }}>
                      <span
                        style={{
                          display: "block",
                          color: project.accent,
                          fontWeight: 600,
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          marginBottom: "7px",
                        }}
                      >
                        Audience · Challenge · Impact
                      </span>
                      <p style={{ color: "#555", lineHeight: 1.58, fontWeight: 300, margin: 0 }}>
                        {project.summary}
                      </p>
                    </div>
                  )}

                  {showDemoCallouts && project.demoCallout && (
                    <span style={{ color: project.accent, fontStyle: "italic", fontWeight: 300 }}>
                      {project.demoCallout}
                    </span>
                  )}
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "7px",
                      color: project.accent,
                      fontWeight: 500,
                    }}
                  >
                    View case study <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </div>

                <div
                  style={{
                    minWidth: 0,
                    background: homepage ? "#FFFFFF" : project.visualBg,
                    borderRadius: isMobile ? "14px" : "18px",
                    overflow: "hidden",
                    border: "1px solid #EBEBEB",
                    aspectRatio: "16 / 10",
                    position: "relative",
                    transition: "transform 0.3s ease",
                  }}
                  onMouseEnter={(event) => {
                    event.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  {homepage ? (
                    <>
                      <div
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          inset: 0,
                          background: project.accent,
                          opacity: 0.08,
                        }}
                      />
                      <Img
                        src={image.secondarySrc}
                        alt={image.secondaryAlt}
                        style={{
                          position: "absolute",
                          width: isMobile ? "78%" : "76%",
                          height: "auto",
                          top: isMobile ? "12%" : "10%",
                          left: isMobile ? "7%" : "7%",
                          display: "block",
                          borderRadius: isMobile ? "7px" : "9px",
                          border: "1px solid #FFFFFF",
                          boxShadow: "0 10px 24px #00000014",
                        }}
                      />
                      <Img
                        src={image.src}
                        alt={image.alt}
                        style={{
                          position: "absolute",
                          width: isMobile ? "80%" : "78%",
                          height: "auto",
                          right: isMobile ? "6%" : "6%",
                          bottom: isMobile ? "10%" : "9%",
                          display: "block",
                          borderRadius: isMobile ? "7px" : "9px",
                          border: "1px solid #FFFFFF",
                          boxShadow: "0 12px 28px #0000001F",
                        }}
                      />
                    </>
                  ) : (
                    <Img
                      src={image.src}
                      alt={image.alt}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        objectPosition: "center",
                        display: "block",
                      }}
                    />
                  )}
                </div>
              </div>
            </Link>
          </section>
        );
      })}
    </div>
  );
}

export function SelectedWork() {
  const { isMobile } = useBreakpoint();

  return (
    <section id="work" style={{ padding: isMobile ? "80px 20px" : "120px 40px", background: "#FFFFFF" }}>
      <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            alignItems: isMobile ? "flex-start" : "baseline",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: "space-between",
            marginBottom: isMobile ? "28px" : "40px",
            gap: "14px",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: "16px" }}>
            <span style={{ color: "#aaa", letterSpacing: "0.12em", fontWeight: 500 }}>{selectedWork.number}</span>
            <div>
              <h2
                style={{
                  fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
                  fontWeight: 400,
                  color: "#131416",
                  letterSpacing: "0",
                  margin: 0,
                }}
              >
                {selectedWork.heading}
              </h2>
            </div>
          </div>
          <Link
            to="/work"
            style={{
              color: "#666",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "5px",
              whiteSpace: "nowrap",
            }}
          >
            {selectedWork.viewAllLabel} <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <ProjectList showDemoCallouts={false} homepage />
      </div>
    </section>
  );
}
