"use client";

import { useMap } from "@/hooks/useMap";
import { useKatos } from "@/hooks/useKatos";
import { useMarkers } from "@/hooks/useMarkers";
import { useMapClick } from "@/hooks/useMapClick";
import { useMobile } from "@/hooks/useMobile";
import { useDoubleTapZoom } from "@/hooks/useDoubleTapZoom";
import { useRef, useState, useCallback } from "react";
import "ol/ol.css";
import {
  MapControlsDesktop,
  MapControlsMobile,
} from "@/components/map/MapControls";
import { KatoDrawer } from "@/components/map/KatoDrawer";
import { LoadingOverlay } from "@/components/map/LoadingOverlay";

const OLmap = () => {
  const mapEl = useRef(null);
  const containerRef = useRef(null);
  const { mapInstanceRef, baseLayer, setBaseLayer, isLoading, isMapReady } =
    useMap(mapEl);
  const { katos } = useKatos();
  const isMobile = useMobile();
  const [showBottomSheet, setShowBottomSheet] = useState(false);
  const [selectedKato, setSelectedKato] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Handle markers
  useMarkers(mapInstanceRef, katos, isMapReady);

  // Handle map clicks
  const handleMarkerClick = useCallback((kato) => {
    setSelectedKato(kato);
    setDrawerOpen(true);
  }, []);

  useMapClick(mapInstanceRef, handleMarkerClick);

  // Disable double-tap zoom
  useDoubleTapZoom(mapEl);

  const handleDrawerClose = useCallback((open) => {
    setDrawerOpen(open);
    if (!open) {
      setSelectedKato(null);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-dvh safe-area-inset relative overflow-hidden bg-background"
      style={{
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
        paddingLeft: "env(safe-area-inset-left)",
        paddingRight: "env(safe-area-inset-right)",
      }}
    >
      <div className="relative h-full overflow-hidden bg-slate-100">
        <LoadingOverlay isLoading={isLoading} />

        {!isMobile ? (
          <MapControlsDesktop
            baseLayer={baseLayer}
            onLayerChange={setBaseLayer}
          />
        ) : (
          <MapControlsMobile
            baseLayer={baseLayer}
            onLayerChange={setBaseLayer}
            showBottomSheet={showBottomSheet}
            onToggleBottomSheet={() => setShowBottomSheet(!showBottomSheet)}
          />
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

        <KatoDrawer
          open={drawerOpen}
          onOpenChange={handleDrawerClose}
          kato={selectedKato}
        />
      </div>
    </div>
  );
};

export default OLmap;
