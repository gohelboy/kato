import { useEffect } from "react";

/**
 * Custom hook to disable double-tap zoom on mobile devices
 */
export function useDoubleTapZoom(mapEl) {
  useEffect(() => {
    if (!mapEl.current) return;

    const mapContainer = mapEl.current;
    let lastTap = 0;
    let tapTimeout;

    const handleTouchStart = (e) => {
      const currentTime = new Date().getTime();
      const tapLength = currentTime - lastTap;

      if (tapLength < 300 && tapLength > 0) {
        // Double tap detected
        e.preventDefault();
        clearTimeout(tapTimeout);
      } else {
        tapTimeout = setTimeout(() => {
          // Single tap - do nothing
        }, 300);
      }

      lastTap = currentTime;
    };

    mapContainer.addEventListener("touchstart", handleTouchStart, {
      passive: false,
    });

    mapContainer.style.touchAction = "pan-x pan-y pinch-zoom";

    return () => {
      mapContainer.removeEventListener("touchstart", handleTouchStart);
    };
  }, [mapEl]);
}
