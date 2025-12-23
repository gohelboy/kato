// Simple OpenLayers map wrapper
"use client";

import { useMap } from "@/hooks/useMap";
import "ol/ol.css";
import { useRef, useEffect, useState } from "react";

const OLmap = () => {
  const mapEl = useRef(null);
  const containerRef = useRef(null);
  const { baseLayer, setBaseLayer, isLoading } = useMap(mapEl);
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Disable double-tap zoom on map container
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
          // Single tap
        }, 300);
      }

      lastTap = currentTime;
    };

    // Prevent iOS double-tap zoom
    mapContainer.addEventListener("touchstart", handleTouchStart, {
      passive: false,
    });

    // CSS-based prevention
    mapContainer.style.touchAction = "pan-x pan-y pinch-zoom";

    return () => {
      mapContainer.removeEventListener("touchstart", handleTouchStart);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-screen safe-area-inset relative overflow-hidden"
      style={{
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
        paddingLeft: "env(safe-area-inset-left)",
        paddingRight: "env(safe-area-inset-right)",
      }}
    >
      <div className="relative h-full overflow-hidden bg-slate-100">
        {/* Loading overlay */}
        {isLoading && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-100/95 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-3">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900"></div>
              <p className="text-sm font-medium text-slate-700">
                Loading map...
              </p>
            </div>
          </div>
        )}

        {/* Desktop: Top-right controls */}
        {!isMobile && (
          <div className="absolute right-4 top-4 z-10 flex items-center gap-2 rounded-full bg-white/90 px-2 py-1 shadow-lg backdrop-blur-md">
            <button
              type="button"
              onClick={() => setBaseLayer("satellite")}
              className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                baseLayer === "satellite"
                  ? "bg-slate-900 text-white shadow-md"
                  : "bg-transparent text-slate-700 hover:bg-slate-100 active:bg-slate-200"
              }`}
            >
              Satellite
            </button>
            <button
              type="button"
              onClick={() => setBaseLayer("street")}
              className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                baseLayer === "street"
                  ? "bg-slate-900 text-white shadow-md"
                  : "bg-transparent text-slate-700 hover:bg-slate-100 active:bg-slate-200"
              }`}
            >
              Street
            </button>
          </div>
        )}

        {/* Mobile: Bottom sheet toggle button */}
        {isMobile && (
          <button
            type="button"
            onClick={() => setShowBottomSheet(!showBottomSheet)}
            className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-lg backdrop-blur-md active:scale-95"
            aria-label="Toggle map controls"
          >
            <svg
              className={`h-6 w-6 text-slate-900 transition-transform ${
                showBottomSheet ? "rotate-180" : ""
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        )}

        {/* Mobile: Bottom sheet */}
        {isMobile && (
          <div
            className={`absolute bottom-0 left-0 right-0 z-20 transform rounded-t-3xl bg-white shadow-2xl transition-transform duration-300 ease-out ${
              showBottomSheet ? "translate-y-0" : "translate-y-full"
            }`}
            style={{
              paddingBottom: "max(1rem, env(safe-area-inset-bottom))",
            }}
          >
            {/* Drag handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="h-1 w-12 rounded-full bg-slate-300"></div>
            </div>

            {/* Controls */}
            <div className="px-4 pb-4">
              <h3 className="mb-4 text-lg font-semibold text-slate-900">
                Map Style
              </h3>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setBaseLayer("satellite");
                    setShowBottomSheet(false);
                  }}
                  className={`flex-1 min-h-[56px] rounded-2xl px-4 py-3 text-base font-semibold transition-all active:scale-95 ${
                    baseLayer === "satellite"
                      ? "bg-slate-900 text-white shadow-md"
                      : "bg-slate-100 text-slate-700 active:bg-slate-200"
                  }`}
                >
                  Satellite
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setBaseLayer("street");
                    setShowBottomSheet(false);
                  }}
                  className={`flex-1 min-h-[56px] rounded-2xl px-4 py-3 text-base font-semibold transition-all active:scale-95 ${
                    baseLayer === "street"
                      ? "bg-slate-900 text-white shadow-md"
                      : "bg-slate-100 text-slate-700 active:bg-slate-200"
                  }`}
                >
                  Street
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Map container */}
        <div
          ref={mapEl}
          className="h-full w-full touch-none"
          style={{
            touchAction: "pan-x pan-y pinch-zoom",
            WebkitTouchCallout: "none",
            WebkitUserSelect: "none",
            userSelect: "none",
          }}
          aria-label="OpenLayers map"
        />
      </div>
    </div>
  );
};

export default OLmap;
