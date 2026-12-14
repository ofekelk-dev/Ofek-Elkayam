import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { Navigation } from "./Navigation";
import { colors, fonts, motion as motionTokens } from "@/theme/tokens";

/**
 * Scrolls to the top on route change. If the URL has a hash (e.g. "/#contact"
 * from a link on another page), scrolls to that section once it has rendered.
 */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    const timer = window.setInterval(() => {
      const el = document.getElementById(id);
      if (el || ++tries > 40) {
        window.clearInterval(timer);
        el?.scrollIntoView({ behavior: "smooth" });
      }
    }, 50);
    return () => window.clearInterval(timer);
  }, [pathname, hash]);
  return null;
}

/** Warm the case-study chunks once the browser is idle, so navigation feels instant. */
function usePrefetchCaseStudies() {
  useEffect(() => {
    const load = () => {
      void import("@/case-studies/unified-filters/UnifiedFiltersPage");
      void import("@/case-studies/feature-discovery/FeatureDiscoveryPage");
      void import("@/case-studies/playbook-loops/PlaybookLoopsPage");
    };
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(load);
    else window.setTimeout(load, 2000);
  }, []);
}

export function RootLayout() {
  const location = useLocation();
  usePrefetchCaseStudies();

  return (
    <div
      className="portfolio-shell"
      style={{
        minHeight: "100vh",
        background: colors.white,
        fontFamily: fonts.shell,
        color: colors.ink,
      }}
    >
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <ScrollManager />
      <Navigation />
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          id="main-content"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.42, ease: motionTokens.ease }}
        >
          <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
            <Outlet />
          </Suspense>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
