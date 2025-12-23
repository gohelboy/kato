import { useEffect, useRef } from "react";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import { Feature } from "ol";
import { Point } from "ol/geom";
import { fromLonLat } from "ol/proj";
import { Style, Fill, Stroke, Text } from "ol/style";
import { MARKER_STYLES } from "@/lib/constants/markers";

/**
 * Custom hook for managing map markers
 */
export function useMarkers(mapInstanceRef, katos) {
  const markersLayerRef = useRef(null);

  useEffect(() => {
    const map = mapInstanceRef?.current;
    if (!map || !katos.length) {
      return;
    }

    // Remove existing markers layer if present
    if (markersLayerRef.current) {
      map.removeLayer(markersLayerRef.current);
      markersLayerRef.current = null;
    }

    // Create features for each kato
    const features = katos
      .map((kato) => {
        const lng = parseFloat(kato.longitude);
        const lat = parseFloat(kato.latitude);

        if (isNaN(lng) || isNaN(lat)) {
          console.warn("Invalid coordinates for kato:", kato);
          return null;
        }

        const feature = new Feature({
          geometry: new Point(fromLonLat([lng, lat])),
          kato: kato,
        });

        // Create style for marker with fish emoji and label
        // Use an array of styles to have both the emoji and the label
        feature.setStyle([
          new Style({
            text: new Text({
              text: "🦐",
              offsetY: 0,
              font: "bold 32px sans-serif",
              scale: 1,
            }),
          }),
          new Style({
            text: new Text({
              text: kato.katoName || "Kato",
              offsetY: -28,
              fill: new Fill({ color: MARKER_STYLES.TEXT_FILL_COLOR }),
              stroke: new Stroke({
                color: MARKER_STYLES.TEXT_STROKE_COLOR,
                width: MARKER_STYLES.TEXT_STROKE_WIDTH,
              }),
              font: MARKER_STYLES.TEXT_FONT,
              scale: MARKER_STYLES.TEXT_SCALE,
            }),
          }),
        ]);

        return feature;
      })
      .filter(Boolean);

    if (features.length === 0) {
      return;
    }

    // Create vector source and layer
    const vectorSource = new VectorSource({
      features: features,
    });

    const vectorLayer = new VectorLayer({
      source: vectorSource,
      zIndex: MARKER_STYLES.Z_INDEX,
    });

    markersLayerRef.current = vectorLayer;
    map.addLayer(vectorLayer);

    return () => {
      if (markersLayerRef.current && map) {
        map.removeLayer(markersLayerRef.current);
        markersLayerRef.current = null;
      }
    };
  }, [mapInstanceRef, katos]);

  return markersLayerRef;
}
