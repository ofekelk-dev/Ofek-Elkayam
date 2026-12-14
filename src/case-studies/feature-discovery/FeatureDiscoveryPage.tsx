import { useState, type ReactNode } from "react";
import { Link } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { usePageMeta } from "@/hooks/usePageMeta";
import { Lightbox } from "@/components/ui/Lightbox";
import { Img } from "@/components/ui/Img";
import { FadeIn as BaseFadeIn } from "@/components/ui/FadeIn";
import FeatureDiscoveryDemo from "./FeatureDiscoveryDemo";
import { getProject, PROJECTS } from "@/content/projects";
import featureDiscoveryCover from "@/assets/feature-discovery/campaign-overview.webp";
import featureDiscoverySystem from "@/assets/feature-discovery/system-overview.webp";
import featureDiscoveryDashboard from "@/assets/feature-discovery/dashboard.webp";
import featureDiscoveryWalkthrough from "@/assets/feature-discovery/walkthrough.mp4";
import flowArrow from "@/assets/feature-discovery/flow-arrow.svg";

const P = getProject("feature-discovery-management-platform");
const PREV = PROJECTS[P.id - 1];
const NEXT = PROJECTS[P.id + 1];
const ACCENT = "#EA8040";
const ACCENT_DARK = "#C2620A";
const ACCENT_LIGHT = "#FDE8D4";

/** This case study uses a slightly shorter fade than the others. */
function FadeIn({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <BaseFadeIn delay={delay} y={22} duration={0.65}>
      {children}
    </BaseFadeIn>
  );
}

function SectionLabel({ n, label }: { n: string; label: string }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "32px" }}>
      <span style={{ color: ACCENT_DARK, letterSpacing: "0.12em", fontWeight: 600 }}>{n}</span>
      <span style={{ color: "#777", letterSpacing: "0.08em", fontWeight: 500, textTransform: "uppercase" }}>
        {label}
      </span>
    </div>
  );
}

function ChaosVisual() {
  const requests = Array.from({ length: 5 }, (_, index) => index + 1);

  return (
    <div
      style={{
        background: ACCENT_LIGHT,
        borderRadius: "18px",
        border: "1px solid rgba(234,128,64,0.18)",
        padding: "34px",
      }}
    >
      <p style={{ color: ACCENT_DARK, letterSpacing: "0.1em", fontWeight: 600, margin: "0 0 24px" }}>
        INCOMING REQUESTS
      </p>
      <div style={{ display: "grid", gap: "10px" }}>
        {requests.map((owner, index) => (
          <div
            key={owner}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "13px 15px",
              background: "rgba(255,255,255,0.78)",
              border: "1px solid rgba(234,128,64,0.22)",
              borderRadius: "10px",
            }}
          >
            <span
              style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: ACCENT_DARK,
                background: "rgba(234,128,64,0.12)",
                fontWeight: 600,
                flexShrink: 0,
              }}
            >
              {index + 1}
            </span>
            <span style={{ color: "#303030", fontWeight: 500 }}>UX feature request</span>
            <span style={{ color: "#777", marginLeft: "auto" }}>Owner {owner}</span>
          </div>
        ))}
      </div>
      <div
        style={{
          marginTop: "18px",
          paddingTop: "18px",
          borderTop: "1px solid rgba(194,98,10,0.18)",
          color: "#7A3B0A",
          lineHeight: 1.55,
        }}
      >
        Separate requests were creating the same communication problem again and again.
      </div>
    </div>
  );
}

function AnnouncementCollage({ isMobile }: { isMobile: boolean }) {
  const cardStyle: React.CSSProperties = {
    position: "absolute",
    background: "#FFFFFF",
    border: "1px solid #DAD7D1",
    borderRadius: "10px",
    boxShadow: "0 12px 30px rgba(37, 31, 25, 0.12)",
    color: "#292724",
  };

  return (
    <div
      aria-label="A collection of separate, inconsistent announcement UI components"
      style={{
        position: "relative",
        minHeight: isMobile ? "390px" : "430px",
        overflow: "hidden",
        borderRadius: "18px",
        border: "1px solid #E2DFD9",
        background: "#F1EFEA",
      }}
    >
      <div style={{ ...cardStyle, top: "9%", left: "6%", right: "6%", padding: isMobile ? "15px" : "18px 20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: ACCENT, flexShrink: 0 }} />
          <strong style={{ fontWeight: 600 }}>New capability available</strong>
          <span style={{ marginLeft: "auto", color: "#8B8882" }}>Dismiss</span>
        </div>
      </div>

      <div style={{ ...cardStyle, top: "30%", left: "8%", width: isMobile ? "62%" : "52%", padding: "18px" }}>
        <span
          style={{
            display: "inline-block",
            padding: "3px 8px",
            marginBottom: "12px",
            borderRadius: "999px",
            background: ACCENT_LIGHT,
            color: ACCENT_DARK,
            fontWeight: 600,
          }}
        >
          NEW
        </span>
        <strong style={{ display: "block", marginBottom: "8px", fontWeight: 600 }}>Explore this feature</strong>
        <span style={{ color: "#74706A", lineHeight: 1.5 }}>A callout attached to a product area.</span>
      </div>

      <div
        style={{
          ...cardStyle,
          top: isMobile ? "50%" : "43%",
          right: "7%",
          width: isMobile ? "47%" : "39%",
          padding: "16px",
          transform: "rotate(2deg)",
        }}
      >
        <div style={{ height: 7, width: "45%", borderRadius: 4, background: "#D8D5CF", marginBottom: 12 }} />
        <div style={{ height: 7, width: "82%", borderRadius: 4, background: "#E8E5DF", marginBottom: 8 }} />
        <div style={{ height: 7, width: "65%", borderRadius: 4, background: "#E8E5DF" }} />
      </div>

      <div
        style={{
          ...cardStyle,
          left: isMobile ? "9%" : "15%",
          bottom: "8%",
          width: isMobile ? "56%" : "46%",
          padding: "16px 18px",
          transform: "rotate(-2deg)",
        }}
      >
        <span style={{ color: ACCENT_DARK, fontWeight: 600 }}>What’s new</span>
        <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
          {[78, 58].map((width) => (
            <div key={width} style={{ height: 7, width: `${width}%`, borderRadius: 4, background: "#E6E2DB" }} />
          ))}
        </div>
      </div>

      <span
        style={{
          position: "absolute",
          right: "11%",
          bottom: "13%",
          padding: "6px 10px",
          borderRadius: "999px",
          background: ACCENT,
          color: "#FFFFFF",
          fontWeight: 600,
          boxShadow: "0 8px 20px rgba(194, 98, 10, 0.24)",
        }}
      >
        New
      </span>
    </div>
  );
}

function PatternFrameworkVisual({ isMobile }: { isMobile: boolean }) {
  const panelStyle: React.CSSProperties = {
    minWidth: 0,
    border: "1px solid #E0DDD7",
    borderRadius: "14px",
    background: "#FFFFFF",
    padding: isMobile ? "18px" : "22px",
  };

  return (
    <div
      className="ba-visual"
      style={{
        borderRadius: "18px",
        border: "1px solid #E2DFD9",
        background: "#F1EFEA",
        padding: isMobile ? "18px" : "24px",
      }}
    >
      <div
        className="ba-grid"
        style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 1fr) auto minmax(0, 1fr)",
          gap: isMobile ? "16px" : "18px",
          alignItems: "stretch",
        }}
      >
        <div style={panelStyle}>
          <span style={{ color: "#8B8882", letterSpacing: "0.1em", fontWeight: 600 }}>BEFORE</span>
          <strong style={{ display: "block", margin: "10px 0 18px", lineHeight: 1.4 }}>
            Designers solve similar problems independently
          </strong>
          <div style={{ display: "grid", gap: "10px" }}>
            {["Banner", "Tooltip", "Callout"].map((item, index) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "9px",
                  width: `${100 - index * 9}%`,
                  padding: "10px 12px",
                  border: "1px solid #E5E2DC",
                  borderRadius: index === 1 ? "999px" : index === 2 ? "4px" : "9px",
                  background: index === 1 ? "#F7F5F1" : "#FFFFFF",
                }}
              >
                <span style={{ width: 8, height: 8, borderRadius: index === 2 ? 1 : "50%", background: "#B9B5AE" }} />
                <span style={{ color: "#5E5A54" }}>{item}</span>
              </div>
            ))}
          </div>
          <p style={{ color: "#7A756E", lineHeight: 1.45, margin: "16px 0 0" }}>
            Design-system components, inconsistent outcomes
          </p>
        </div>

        <div
          className="ba-arrow"
          aria-hidden="true"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: isMobile ? "rotate(90deg)" : undefined,
          }}
        >
          <ArrowRight size={24} color={ACCENT} />
        </div>

        <div style={{ ...panelStyle, borderColor: "rgba(234,128,64,0.42)" }}>
          <span style={{ color: ACCENT_DARK, letterSpacing: "0.1em", fontWeight: 600 }}>AFTER</span>
          <strong style={{ display: "block", margin: "10px 0 18px", lineHeight: 1.4 }}>
            One shared communication framework
          </strong>
          <div style={{ display: "grid", gap: "10px" }}>
            {["UX guidelines", "Design examples file"].map((item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "12px",
                  borderRadius: "9px",
                  border: "1px solid rgba(234,128,64,0.28)",
                  background: ACCENT_LIGHT,
                  color: "#61320E",
                  fontWeight: 500,
                }}
              >
                <span style={{ width: 9, height: 9, borderRadius: "50%", background: ACCENT, flexShrink: 0 }} />
                {item}
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: "14px",
              padding: "11px 12px",
              borderRadius: "9px",
              background: ACCENT,
              color: "#FFFFFF",
              textAlign: "center",
              fontWeight: 600,
            }}
          >
            Consistent solutions
          </div>
        </div>
      </div>
    </div>
  );
}

function WalkthroughPlaceholder() {
  return (
    <figure style={{ margin: 0 }}>
      <figcaption style={{ color: ACCENT_DARK, letterSpacing: "0.1em", fontWeight: 600, margin: "0 0 10px" }}>
        INTERACTIVE PROTOTYPE · EXPLORE THE EXPERIENCE
      </figcaption>
      <p style={{ color: "#444", fontWeight: 500, lineHeight: 1.55, margin: "0 0 20px" }}>
        Try a simplified, interactive version of the experience. Select a target element, configure a badge, and preview
        how users would discover the feature in context.
      </p>
      <FeatureDiscoveryDemo />
    </figure>
  );
}

function PlatformFlowVisual({ isMobile }: { isMobile: boolean }) {
  const steps = [
    "1. Review campaigns",
    "2. Create campaign",
    "3. Choose method",
    "4. Configure content",
    "5. Target element",
    "6. Request approval",
  ];

  return (
    <div
      aria-label="PM campaign creation flow from campaign review to approval request"
      style={{
        width: "100%",
        padding: isMobile ? "28px 22px" : "36px 32px",
        borderRadius: "20px",
        border: "1px solid rgba(234,128,64,0.12)",
        background: "#FDE8D4",
      }}
    >
      <p
        style={{
          color: ACCENT_DARK,
          fontFamily: "'Google Sans', sans-serif",
          fontSize: "9.52px",
          fontWeight: 500,
          lineHeight: "14.28px",
          letterSpacing: "0.952px",
          margin: 0,
        }}
      >
        PM CAMPAIGN CREATION FLOW
      </p>
      <div
        style={{
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          alignItems: "center",
          gap: "8px",
          width: "100%",
          paddingTop: "24px",
        }}
      >
        {steps.map((step, index) => (
          <div
            key={step}
            style={{
              display: "contents",
            }}
          >
            <div
              style={{
                width: isMobile ? "100%" : "auto",
                flex: isMobile ? undefined : index === steps.length - 1 ? "0 0 auto" : "1 1 auto",
                padding: "8px 14px",
                borderRadius: "8px",
                border: index === steps.length - 1 ? "1px solid #FF8B00" : "1px solid rgba(234,128,64,0.3)",
                background: index === steps.length - 1 ? "#FF8B00" : "rgba(255,255,255,0.82)",
                color: index === steps.length - 1 ? "#FFFFFF" : "#131416",
                fontFamily: "'Google Sans', sans-serif",
                fontSize: "10.5px",
                fontWeight: index === steps.length - 1 ? 500 : 400,
                lineHeight: "15.75px",
                textAlign: isMobile ? "left" : "center",
                whiteSpace: isMobile ? "normal" : "nowrap",
              }}
            >
              {step}
            </div>
            {index < steps.length - 1 && (
              <img
                src={flowArrow}
                alt=""
                width="14"
                height="10"
                aria-hidden="true"
                style={{
                  display: "block",
                  flexShrink: 0,
                  transform: isMobile ? "rotate(90deg)" : undefined,
                }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function Artifact({
  src,
  alt,
  onOpen,
}: {
  src: string;
  alt: string;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open image: ${alt}`}
      style={{
        width: "100%",
        display: "block",
        padding: 0,
        border: 0,
        borderRadius: "16px",
        overflow: "hidden",
        background: "#F3E7DC",
        boxShadow: "0 14px 46px #0000001A, 0 2px 8px #0000000D",
        cursor: "zoom-in",
      }}
    >
      <Img
        src={src}
        alt={alt}
        style={{ width: "100%", height: "auto", objectFit: "contain", display: "block" }}
      />
    </button>
  );
}

function Stage({
  number,
  label,
  title,
  takeaway,
  children,
  visual,
  belowContent,
  singleColumn = false,
  background,
  isMobile,
}: {
  number: string;
  label: string;
  title: string;
  takeaway: string;
  children: ReactNode;
  visual: ReactNode;
  belowContent?: ReactNode;
  singleColumn?: boolean;
  background: string;
  isMobile: boolean;
}) {
  return (
    <section style={{ padding: isMobile ? "64px 20px" : "92px 40px", background }}>
      <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
        <FadeIn>
          <SectionLabel n={number} label={label} />
        </FadeIn>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: singleColumn || isMobile ? "1fr" : "minmax(0, 2fr) minmax(0, 3fr)",
            gap: singleColumn ? "40px" : isMobile ? "34px" : "72px",
            alignItems: "start",
          }}
        >
          <div>
            <FadeIn delay={0.05}>
              <h2
                style={{
                  fontSize: "clamp(1.55rem, 2.7vw, 2.25rem)",
                  fontWeight: 400,
                  lineHeight: 1.22,
                  letterSpacing: "0",
                  color: "#0D0D0D",
                  marginBottom: "22px",
                }}
              >
                {title}
              </h2>
              <p
                style={{
                  color: ACCENT_DARK,
                  fontWeight: 500,
                  lineHeight: 1.55,
                  paddingLeft: "16px",
                  borderLeft: `3px solid ${ACCENT}`,
                  marginBottom: "24px",
                }}
              >
                {takeaway}
              </p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div style={{ color: "#444", fontWeight: 300, lineHeight: 1.65 }}>{children}</div>
            </FadeIn>
          </div>
          <FadeIn delay={0.15}>{visual}</FadeIn>
        </div>
        {belowContent && (
          <FadeIn delay={0.2}>
            <div style={{ width: "100%", marginTop: isMobile ? "34px" : "48px" }}>
              {belowContent}
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  );
}

export default function FeatureDiscoveryPage() {
  const { isMobile, isTablet } = useBreakpoint();
  // Text + visual rows stack below desktop width (<1024px) so neither column gets squeezed.
  const stack = isTablet;
  usePageMeta({ title: `${P.title} — Ofek Elkayam`, description: P.seoDescription, path: `/work/${P.slug}` });
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  return (
    <article style={{ background: "#FFFFFF", color: "#131416" }}>
      <section style={{ padding: isMobile ? "104px 20px 64px" : "140px 40px 92px" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: isMobile ? "38px" : "52px" }}>
              <Link
                to="/work"
                style={{ color: "#777", textDecoration: "none", display: "flex", alignItems: "center", gap: "6px" }}
              >
                <ArrowLeft size={14} /> Work
              </Link>
              <span style={{ color: "#ddd" }}>/</span>
              <span style={{ color: "#999" }}>Feature Discovery</span>
            </div>
          </FadeIn>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: stack ? "1fr" : "minmax(0, 1fr) minmax(0, 1fr)",
              gap: isMobile ? "38px" : stack ? "48px" : "72px",
              alignItems: "center",
            }}
          >
            <div>
              <FadeIn delay={0.05}>
                <p style={{ color: ACCENT_DARK, letterSpacing: "0.12em", fontWeight: 600, marginBottom: "20px" }}>
                  {P.title}
                </p>
              </FadeIn>
              <FadeIn delay={0.1}>
                <h1
                  style={{
                    fontSize: "clamp(2.35rem, 4.4vw, 3.65rem)",
                    fontWeight: 500,
                    lineHeight: 1.03,
                    letterSpacing: "0",
                    color: "#0D0D0D",
                    maxWidth: "790px",
                    marginBottom: "28px",
                  }}
                >
                  {P.headline}
                </h1>
              </FadeIn>
              <FadeIn delay={0.15}>
                <p style={{ fontSize: "1.15rem", color: "#555", lineHeight: 1.65, fontWeight: 300, maxWidth: "720px" }}>
                  I identified a repeated feature-communication problem, initiated the project, secured leadership support,
                  assembled a cross-functional team, and led the initiative from the first system decision through the
                  working platform.
                </p>
              </FadeIn>
            </div>

            <FadeIn delay={0.2}>
              <Artifact
                src={featureDiscoveryDashboard}
                alt="Feature Discovery Management Platform dashboard homepage"
                onOpen={() =>
                  setLightbox({
                    src: featureDiscoveryDashboard,
                    alt: "Feature Discovery Management Platform dashboard homepage",
                  })
                }
              />
            </FadeIn>
          </div>
        </div>
      </section>

      <section style={{ padding: isMobile ? "40px 20px" : "56px 40px", background: "#FFFFFF" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "repeat(2, minmax(0, 1fr))" : "repeat(4, 1fr)",
                borderTop: "1px solid rgba(0,0,0,0.08)",
                borderBottom: "1px solid rgba(0,0,0,0.08)",
              }}
            >
              {[
                ["Role", "Lead UX Designer · Initiative lead"],
                ["Timeline", "8 months"],
                ["Team", "Product · Design · Engineering"],
                ["Scope", "Strategy · UX system · Platform workflow"],
              ].map(([label, value], index) => (
                <div
                  key={label}
                  style={{
                    padding: isMobile ? "22px 16px" : "26px 24px",
                    borderLeft: index % (isMobile ? 2 : 4) === 0 ? "none" : "1px solid rgba(0,0,0,0.08)",
                    borderTop: isMobile && index > 1 ? "1px solid rgba(0,0,0,0.08)" : "none",
                  }}
                >
                  <p style={{ color: "#999", letterSpacing: "0.1em", fontWeight: 500, marginBottom: "8px" }}>
                    {label.toUpperCase()}
                  </p>
                  <p style={{ color: "#131416", lineHeight: 1.5, fontWeight: 400 }}>{value}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section style={{ padding: isMobile ? "50px 20px" : "68px 40px", background: ACCENT_LIGHT }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn>
            <p
              style={{
                fontSize: "clamp(1.45rem, 3vw, 2.35rem)",
                lineHeight: 1.32,
                letterSpacing: "-0.025em",
                color: "#44220B",
                maxWidth: "900px",
                margin: 0,
              }}
            >
              Fragmented feature communication evolved into a shared system connecting internal workflows with a clearer
              customer experience.
            </p>
          </FadeIn>
        </div>
      </section>

      <Stage
        number="01"
        label="Chaos"
        title="The requests were symptoms of one system problem."
        takeaway="Feature communication was fragmented for both the teams producing it and the customers receiving it."
        background="#FFFFFF"
        isMobile={isMobile}
        visual={<ChaosVisual />}
      >
        <p style={{ margin: 0 }}>
          Internally, the work was repetitive and difficult to govern. In the product, users encountered inconsistent
          patterns and timing, making new capabilities harder to notice and understand.
        </p>
      </Stage>

      <section style={{ padding: isMobile ? "64px 20px" : "92px 40px", background: "#F8F7F4" }}>
        <div
          style={{
            maxWidth: "1160px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: stack ? "1fr" : "minmax(0, 2fr) minmax(0, 3fr)",
            gap: isMobile ? "34px" : stack ? "48px" : "72px",
            alignItems: "center",
          }}
        >
          <FadeIn>
            <div>
              <h2
                style={{
                  fontSize: "clamp(1.55rem, 2.7vw, 2.25rem)",
                  fontWeight: 400,
                  lineHeight: 1.22,
                  letterSpacing: "0",
                  color: "#0D0D0D",
                  marginBottom: "22px",
                }}
              >
                10+ ways to communicate. No consistent experience.
              </h2>
              <p style={{ color: "#444", fontWeight: 300, lineHeight: 1.65, margin: 0 }}>
                Feature announcements used over 10 different patterns, with inconsistent behavior, placement, and timing.
                This made new capabilities harder to discover and understand.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <AnnouncementCollage isMobile={isMobile} />
          </FadeIn>
        </div>
      </section>

      <Stage
        number="02"
        label="Unified UX Pattern"
        title="One shared communication framework replaced fragmented, individually designed solutions."
        takeaway="The system defined which pattern to use, when to use it, and how it should behave."
        background="#FFFFFF"
        isMobile={isMobile}
        visual={<PatternFrameworkVisual isMobile={isMobile} />}
        belowContent={
          <Img zoomable className="rounded-[16px]"
            src={featureDiscoverySystem}
            alt="Google SecOps Feature Discovery system overview, component system, and usage guidelines"
            style={{ width: "100%", height: "auto", objectFit: "contain", display: "block" }}
          />
        }
      >
        <p style={{ margin: "0 0 16px" }}>
          I reframed the incoming requests as one feature-adoption opportunity and proposed a reusable UX framework
          instead of another isolated component.
        </p>
        <p style={{ margin: 0 }}>
          Shared components, UX guidelines, and writing rules made the experience more predictable across the product.
        </p>
      </Stage>

      <Stage
        number="03"
        label="Automated Workflow"
        title="The UX pattern became an operating workflow."
        takeaway="A shared platform connected Product, Design, and Engineering around one governed process."
        background="#FFFFFF"
        isMobile={isMobile}
        visual={
          <Artifact
            src={featureDiscoveryDashboard}
            alt="Feature Discovery Management Platform dashboard homepage"
            onOpen={() =>
              setLightbox({
                src: featureDiscoveryDashboard,
                alt: "Feature Discovery Management Platform dashboard homepage",
              })
            }
          />
        }
        belowContent={
          <div>
            <div style={{ marginBottom: isMobile ? "24px" : "32px" }}>
              <PlatformFlowVisual isMobile={isTablet} />
            </div>
            <Img zoomable
              src={featureDiscoveryCover}
              alt="Feature Discovery platform campaign management overview"
              style={{ width: "100%", height: "auto", objectFit: "contain", display: "block" }}
            />
          </div>
        }
      >
        <p style={{ margin: "0 0 16px" }}>
          After securing leadership support, I brought together Product, Design, and Engineering to turn the framework
          into a centralized workflow. I led the experience from campaign setup and pattern selection through content,
          targeting, review, and approval.
        </p>
        <p style={{ margin: 0 }}>
          The platform shifted repeated coordination into a scalable process: teams could work from approved patterns,
          make responsibilities explicit, and reduce the need to rebuild the same communication flow for every launch.
        </p>
      </Stage>

      <Stage
        number="04"
        label="Clearer Feature Communication"
        title="Internal structure created a clearer customer experience."
        takeaway="Consistent in-product communication helped users discover capabilities in context."
        background="#F8F7F4"
        isMobile={isMobile}
        singleColumn
        visual={
          <div style={{ width: "100%" }}>
            <video
              src={featureDiscoveryWalkthrough}
              autoPlay
              muted
              playsInline
              controls
              preload="metadata"
              aria-label="Feature Discovery Management Platform walkthrough"
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                borderRadius: "16px",
                background: "#111",
                marginBottom: isMobile ? "40px" : "56px",
              }}
            />
            <WalkthroughPlaceholder />
          </div>
        }
      >
        <div style={{ maxWidth: "620px" }}>
          <p style={{ margin: "0 0 14px" }}>
            The value of the internal workflow was visible in the product.
          </p>
          <p style={{ margin: "0 0 14px" }}>
            Communication appeared through familiar patterns, near the capability it explained.
          </p>
          <p style={{ margin: 0 }}>
            This created a clearer relationship between the message and the user’s task.
          </p>
        </div>
      </Stage>

      <section style={{ padding: isMobile ? "68px 20px" : "96px 40px", background: "#FFFFFF" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <FadeIn>
            <SectionLabel n="05" label="Impact" />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
                gap: "1px",
                background: "#00000017",
                borderTop: "1px solid #00000017",
                borderBottom: "1px solid #00000017",
              }}
            >
              {[
                {
                  label: "Business",
                  text: "A scalable approach to feature communication and adoption that could support new launches without creating a new system each time.",
                },
                {
                  label: "Internal Teams",
                  text: "More efficient workflows, less repetitive work, and clearer alignment across Product, Design, and Engineering.",
                },
                {
                  label: "End Users",
                  text: "Clearer, more consistent feature discovery and communication within the product experience.",
                },
              ].map((item, index) => (
                <div
                  key={item.label}
                  style={{
                    background: index === 1 ? "#F8F7F4" : "#FFFFFF",
                    padding: isMobile ? "28px 24px" : "34px 30px",
                  }}
                >
                  <span style={{ display: "block", color: ACCENT_DARK, fontWeight: 600, letterSpacing: "0.08em", marginBottom: "14px" }}>
                    {item.label}
                  </span>
                  <p style={{ color: "#444", lineHeight: 1.6, fontWeight: 300, margin: 0 }}>{item.text}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: isMobile ? "44px" : "56px", paddingTop: isMobile ? "28px" : "36px", borderTop: "1px solid #00000017" }}>
              <div style={{
                display: "flex",
                flexDirection: isMobile ? "column" : "row",
                alignItems: isMobile ? "flex-start" : "baseline",
                justifyContent: "space-between",
                gap: "8px",
                marginBottom: "22px",
              }}>
                <p style={{ color: ACCENT_DARK, fontWeight: 600, letterSpacing: "0.1em", margin: 0 }}>
                  FROM MANUAL TO SELF-SERVICE
                </p>
                <span style={{ color: "#999", fontWeight: 300 }}>
                  Approximate per announcement
                </span>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: isMobile ? "1fr" : "repeat(3, minmax(0, 1fr))",
                  gap: "14px",
                }}
              >
                {[
                  { label: "Teams Feature Announcement effort", before: "Weeks of work", after: "Minutes" },
                  { label: "UX designer effort", before: "Days of work", after: "Zero time required per announcement" },
                  { label: "Engineering effort", before: "Days of work", after: "Zero time required per announcement" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "14px",
                      padding: "20px",
                      border: "1px solid #00000014",
                      borderRadius: "14px",
                      background: "#FFFFFF",
                    }}
                  >
                    <span style={{ color: "#333", fontWeight: 500 }}>{item.label}</span>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "9px" }}>
                      <span style={{ color: "#888", fontWeight: 300, lineHeight: 1.45 }}>{item.before}</span>
                      <ArrowRight size={16} color={ACCENT} aria-hidden="true" style={{ transform: "rotate(90deg)" }} />
                      <span style={{
                        color: ACCENT_DARK,
                        background: ACCENT_LIGHT,
                        borderRadius: "9px",
                        padding: "8px 10px",
                        fontWeight: 600,
                        lineHeight: 1.4,
                      }}>
                        {item.after}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section style={{ padding: isMobile ? "48px 20px" : "72px 40px", background: "#F8F7F4", borderTop: "1px solid rgba(0,0,0,0.07)" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              alignItems: isMobile ? "stretch" : "center",
              justifyContent: "space-between",
              gap: "20px",
            }}
          >
            <Link
              to={`/work/${PREV.slug}`}
              style={{
                color: "#444",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "16px 0",
              }}
            >
              <ArrowLeft size={16} />
              <span>
                <span style={{ display: "block", color: "#999", letterSpacing: "0.08em", marginBottom: "3px" }}>PREVIOUS</span>
                {PREV.title}
              </span>
            </Link>
            <Link to="/work" style={{ color: "#777", textDecoration: "none", textAlign: "center" }}>
              All projects
            </Link>
            <Link
              to={`/work/${NEXT.slug}`}
              style={{
                color: "#444",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                gap: "12px",
                padding: "16px 0",
                textAlign: "right",
              }}
            >
              <span>
                <span style={{ display: "block", color: "#999", letterSpacing: "0.08em", marginBottom: "3px" }}>NEXT</span>
                {NEXT.title}
              </span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <Lightbox
        src={lightbox?.src ?? ""}
        alt={lightbox?.alt ?? ""}
        open={lightbox !== null}
        onClose={() => setLightbox(null)}
      />
    </article>
  );
}
