import { useEffect, useState } from "react";
import { layout } from "@/theme/tokens";

/** Responsive helper mirroring the original site's breakpoints (mobile < 768px, tablet < 1024px). */
export function useBreakpoint() {
  const [width, setWidth] = useState(() => (typeof window !== "undefined" ? window.innerWidth : 1200));
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handler, { passive: true });
    return () => window.removeEventListener("resize", handler);
  }, []);
  return { isMobile: width <= layout.mobileMax, isTablet: width <= layout.tabletMax, width };
}
