import { lazy } from "react";
import { createBrowserRouter, createHashRouter } from "react-router";
import { RootLayout } from "@/components/layout/RootLayout";
import HomePage from "@/pages/HomePage";
import WorkPage from "@/pages/WorkPage";
import NotFoundPage from "@/pages/NotFoundPage";

// Case studies are code-split so the homepage loads only what it needs.
const UnifiedFiltersPage = lazy(() => import("@/case-studies/unified-filters/UnifiedFiltersPage"));
const FeatureDiscoveryPage = lazy(() => import("@/case-studies/feature-discovery/FeatureDiscoveryPage"));
const PlaybookLoopsPage = lazy(() => import("@/case-studies/playbook-loops/PlaybookLoopsPage"));

/**
 * Site routes. When adding a page, also add its path to `routes` in
 * vite.config.ts so it gets its own SEO-ready HTML file and sitemap entry.
 */
// Preview builds (npm run build:preview) use hash URLs so the site works from any folder.
const createRouter = import.meta.env.VITE_ROUTER === "hash" ? createHashRouter : createBrowserRouter;

export const router = createRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "work", Component: WorkPage },
      { path: "work/unified-filters-pattern", Component: UnifiedFiltersPage },
      { path: "work/feature-discovery-management-platform", Component: FeatureDiscoveryPage },
      { path: "work/playbook-loops", Component: PlaybookLoopsPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
