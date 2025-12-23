import { useEffect } from "react";
import { MARKER_STYLES } from "@/lib/constants/markers";

/**
 * Custom hook for handling map click events
 */
export function useMapClick(mapInstanceRef, onMarkerClick) {
  useEffect(() => {
    const map = mapInstanceRef?.current;
    if (!map) return;

    const handleMapClick = (event) => {
      const clickedFeature = map.forEachFeatureAtPixel(
        event.pixel,
        (feature) => feature,
        {
          hitTolerance: MARKER_STYLES.HIT_TOLERANCE,
        }
      );

      if (clickedFeature) {
        const kato = clickedFeature.get("kato");
        if (kato && onMarkerClick) {
          onMarkerClick(kato);
        }
      }
    };

    map.on("click", handleMapClick);

    return () => {
      map.un("click", handleMapClick);
    };
  }, [mapInstanceRef, onMarkerClick]);
}
