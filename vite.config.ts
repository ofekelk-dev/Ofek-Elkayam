import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import fs from "node:fs";
import { siteConfig } from "./site.config";
import { PROJECTS, workPage } from "./src/content/projects";

interface RouteMeta {
  path: string;
  title: string;
  description: string;
  image: string;
}

/** Every public page. Each gets its own HTML file with the right SEO tags. */
const routes: RouteMeta[] = [
  { path: "/", title: siteConfig.title, description: siteConfig.description, image: "/og/default.jpg" },
  { path: "/work", title: workPage.seoTitle, description: workPage.seoDescription, image: "/og/default.jpg" },
  ...PROJECTS.map((p) => ({
    path: `/work/${p.slug}`,
    title: `${p.title} — ${siteConfig.title}`,
    description: p.seoDescription,
    image: `/og/${p.slug}.jpg`,
  })),
];

const escape = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function seoTags(route: RouteMeta, { notFound = false } = {}) {
  const url = `${siteConfig.url}${route.path === "/" ? "/" : route.path}`;
  const image = `${siteConfig.url}${route.image}`;
  const robots = siteConfig.allowIndexing && !notFound ? "index, follow" : "noindex, nofollow";
  return [
    `<title>${escape(route.title)}</title>`,
    `<meta name="description" content="${escape(route.description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    notFound ? "" : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escape(siteConfig.title)}" />`,
    `<meta property="og:title" content="${escape(route.title)}" />`,
    `<meta property="og:description" content="${escape(route.description)}" />`,
    notFound ? "" : `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ]
    .filter(Boolean)
    .join("\n    ");
}

const SEO_BLOCK = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;

/**
 * Writes SEO-ready HTML for each route (dist/work/<slug>/index.html, …),
 * a 404.html, sitemap.xml and robots.txt. The page content itself is still
 * rendered by React in the browser.
 */
function staticSeo(): Plugin {
  let outDir = "dist";
  return {
    name: "static-seo",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html) {
      return html.replace(SEO_BLOCK, seoTags(routes[0]));
    },
    closeBundle() {
      const indexPath = path.join(outDir, "index.html");
      if (!fs.existsSync(indexPath)) return;
      const shell = fs.readFileSync(indexPath, "utf8");
      const headRe = /<title>[\s\S]*?<meta name="twitter:image"[^>]*>/;

      for (const route of routes.slice(1)) {
        const file = path.join(outDir, route.path, "index.html");
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, shell.replace(headRe, seoTags(route)));
      }
      fs.writeFileSync(
        path.join(outDir, "404.html"),
        shell.replace(
          headRe,
          seoTags(
            { path: "/404", title: `Page not found — ${siteConfig.title}`, description: siteConfig.description, image: "/og/default.jpg" },
            { notFound: true },
          ),
        ),
      );

      const sitemap = [
        `<?xml version="1.0" encoding="UTF-8"?>`,
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
        ...routes.map((r) => `  <url><loc>${siteConfig.url}${r.path === "/" ? "/" : r.path}</loc></url>`),
        `</urlset>`,
        ``,
      ].join("\n");
      fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemap);
      fs.writeFileSync(
        path.join(outDir, "robots.txt"),
        siteConfig.allowIndexing
          ? `User-agent: *\nAllow: /\n\nSitemap: ${siteConfig.url}/sitemap.xml\n`
          : `User-agent: *\nDisallow: /\n`,
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticSeo()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  build: {
    // Broad browser support (incl. older managed/corporate browsers).
    target: ["es2019", "chrome87", "edge88", "firefox78", "safari14"],
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom", "react-router"],
          motion: ["motion/react"],
        },
      },
    },
  },
});
