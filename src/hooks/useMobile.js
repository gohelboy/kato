import { useEffect, useState } from "react";

const MOBILE_BREAKPOINT = 768;

/**
 * Mobile-first breakpoint detection.
 * Defaults to mobile to avoid desktop UI flash on phones.
 */
export function useMobile() {
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);

    const update = () => setIsMobile(mql.matches);
    update();

    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  return isMobile;
}
