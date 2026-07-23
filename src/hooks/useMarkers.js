import { useEffect, useRef } from "react";
import VectorLayer from "ol/layer/Vector";
import VectorSource from "ol/source/Vector";
import { Feature } from "ol";
import { Point } from "ol/geom";
import { fromLonLat } from "ol/proj";
import { isEmpty } from "ol/extent";
import { DEFAULT_MAX_ZOOM } from "@/lib/constants/map";
import {
  createKatoMarkerStyle,
  MARKER_STYLES,
} from "@/lib/constants/markers";

export function useMarkers(mapInstanceRef, katos, isMapReady = false) {
  const markersLayerRef = useRef(null);
  const hasFitToMarkersRef = useRef(false);

  useEffect(() => {
    const map = mapInstanceRef?.current;
    if (!isMapReady || !map || !katos.length) {
      return;
    }

    if (markersLayerRef.current) {
      map.removeLayer(markersLayerRef.current);
      markersLayerRef.current = null;
    }

    const features = katos
      .map((kato) => {
        const lng = parseFloat(kato.longitude);
        const lat = parseFloat(kato.latitude);

        if (Number.isNaN(lng) || Number.isNaN(lat)) {
          return null;
        }

        const feature = new Feature({
          geometry: new Point(fromLonLat([lng, lat])),
          kato,
          name: kato.katoName,
        });

        feature.setStyle(createKatoMarkerStyle(kato.katoName));
        return feature;
      })
      .filter(Boolean);

    if (features.length === 0) {
      return;
    }

    const vectorSource = new VectorSource({ features });

    const vectorLayer = new VectorLayer({
      source: vectorSource,
      zIndex: MARKER_STYLES.Z_INDEX,
    });

    markersLayerRef.current = vectorLayer;
    map.addLayer(vectorLayer);

    const extent = vectorSource.getExtent();
    if (!hasFitToMarkersRef.current && !isEmpty(extent)) {
      map.getView().fit(extent, {
        padding: [80, 80, 80, 80],
        maxZoom: Math.min(DEFAULT_MAX_ZOOM, 17),
        duration: 400,
      });
      hasFitToMarkersRef.current = true;
    }

    return () => {
      if (markersLayerRef.current && map) {
        map.removeLayer(markersLayerRef.current);
        markersLayerRef.current = null;
      }
    };
  }, [mapInstanceRef, katos, isMapReady]);

  return markersLayerRef;
}
