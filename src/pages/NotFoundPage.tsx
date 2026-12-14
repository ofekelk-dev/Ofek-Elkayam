import { Link } from "react-router";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function NotFoundPage() {
  usePageMeta({ title: "Page not found — Ofek Elkayam", description: "This page doesn't exist.", path: "/404" });
  return (
    <section style={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "40px" }}>
      <div style={{ textAlign: "center" }}>
        <p style={{ fontSize: "0.7rem", color: "#aaa", letterSpacing: "0.12em", marginBottom: "16px" }}>404</p>
        <h1 style={{ fontSize: "2.4rem", fontWeight: 400, color: "#131416", letterSpacing: "0", marginBottom: "16px" }}>
          Page not found.
        </h1>
        <Link to="/" style={{ fontSize: "0.9rem", color: "#555", textDecoration: "none" }}>
          ← Back to home
        </Link>
      </div>
    </section>
  );
}
