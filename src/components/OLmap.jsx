"use client";

import { useMap } from "@/hooks/useMap";
import { useKatos } from "@/hooks/useKatos";
import { useMarkers } from "@/hooks/useMarkers";
import { useMapClick } from "@/hooks/useMapClick";
import { useMobile } from "@/hooks/useMobile";
import { useDoubleTapZoom } from "@/hooks/useDoubleTapZoom";
import { useRef, useState, useCallback, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import "ol/ol.css";
import {
  MapLayerFab,
  MapLayerToggle,
  MapStyleSheet,
} from "@/components/map/MapControls";
import { KatoDrawer } from "@/components/map/KatoDrawer";
import { MapSearchBar } from "@/components/map/MapSearchBar";
import { LoadingOverlay } from "@/components/map/LoadingOverlay";
import { filterKatos } from "@/lib/utils/katoSearch";
import { flyToKato } from "@/lib/utils/mapFly";

const OLmap = () => {
  const mapEl = useRef(null);
  const deepLinkHandledRef = useRef(false);
  const searchParams = useSearchParams();
  const { mapInstanceRef, baseLayer, setBaseLayer, isLoading, isMapReady } =
    useMap(mapEl);
  const { katos, isLoading: isKatosLoading } = useKatos();
  const isMobile = useMobile();
  const [showStyleSheet, setShowStyleSheet] = useState(false);
  const [selectedKato, setSelectedKato] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredKatos = useMemo(
    () => filterKatos(katos, { query: searchQuery }),
    [katos, searchQuery]
  );

  const handleClearSearch = useCallback(() => {
    setSearchQuery("");
  }, []);

  const searchRefitKey = useMemo(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) return null;
    return trimmed.toLowerCase();
  }, [searchQuery]);

  useMarkers(mapInstanceRef, filteredKatos, isMapReady, {
    refitKey: searchRefitKey,
  });

  const handleMarkerClick = useCallback(
    (kato) => {
      setSelectedKato(kato);
      setDrawerOpen(true);
      if (mapInstanceRef.current) {
        flyToKato(mapInstanceRef.current, kato);
      }
    },
    [mapInstanceRef]
  );

  useMapClick(mapInstanceRef, handleMarkerClick);
  useDoubleTapZoom(mapEl);

  useEffect(() => {
    const katoId = searchParams.get("kato");
    if (!katoId || !katos.length || !isMapReady || deepLinkHandledRef.current) {
      return;
    }

    const kato = katos.find((item) => item.id === katoId);
    if (!kato) return;

    deepLinkHandledRef.current = true;
    setSelectedKato(kato);
    setDrawerOpen(true);

    if (mapInstanceRef.current) {
      flyToKato(mapInstanceRef.current, kato);
    }
  }, [searchParams, katos, isMapReady, mapInstanceRef]);

  const handleDrawerClose = useCallback((open) => {
    setDrawerOpen(open);
    if (!open) {
      setSelectedKato(null);
    }
  }, []);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="shrink-0 border-b border-border bg-card/95 px-3 py-2 backdrop-blur-md">
        <div className="mx-auto flex max-w-lg items-center gap-2">
          <MapSearchBar
            embedded
            className="flex-1"
            query={searchQuery}
            onQueryChange={setSearchQuery}
            onClear={handleClearSearch}
            resultCount={filteredKatos.length}
            totalCount={katos.length}
            isLoading={isKatosLoading}
          />
          {!isMobile && (
            <MapLayerToggle
              baseLayer={baseLayer}
              onLayerChange={setBaseLayer}
            />
          )}
        </div>
      </div>

      <div className="map-shell relative min-h-0 flex-1 overflow-hidden bg-slate-100">
        <LoadingOverlay isLoading={isLoading} />

        {isMobile && (
          <MapLayerFab
            onClick={() => setShowStyleSheet(true)}
            className="absolute bottom-4 right-4 z-20"
          />
        )}

        <MapStyleSheet
          baseLayer={baseLayer}
          onLayerChange={setBaseLayer}
          open={showStyleSheet}
          onClose={() => setShowStyleSheet(false)}
        />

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
