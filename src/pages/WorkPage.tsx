import { ProjectList } from "@/components/home/SelectedWork";
import { Footer } from "@/components/layout/Footer";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { usePageMeta } from "@/hooks/usePageMeta";
import { workPage } from "@/content/projects";

export default function WorkPage() {
  const { isMobile } = useBreakpoint();
  usePageMeta({ title: workPage.seoTitle, description: workPage.seoDescription, path: "/work" });

  return (
    <>
      <main style={{ padding: isMobile ? "112px 20px 72px" : "160px 40px 96px", background: "#FFFFFF" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <header style={{ marginBottom: isMobile ? "36px" : "56px" }}>
            <p
              style={{
                color: "#aaa",
                letterSpacing: "0.12em",
                fontWeight: 500,
                marginBottom: "16px",
              }}
            >
              {workPage.eyebrow}
            </p>
            <h1
              style={{
                fontSize: "clamp(2.4rem, 5vw, 4rem)",
                fontWeight: 400,
                color: "#131416",
                letterSpacing: "0",
                lineHeight: 1.05,
                maxWidth: "620px",
              }}
            >
              {workPage.heading}
            </h1>
          </header>

          <ProjectList />
        </div>
      </main>
      <Footer />
    </>
  );
}
