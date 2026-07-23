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

function removeMarkersLayer(map, markersLayerRef) {
  if (markersLayerRef.current && map) {
    map.removeLayer(markersLayerRef.current);
    markersLayerRef.current = null;
  }
}

export function useMarkers(
  mapInstanceRef,
  katos,
  isMapReady = false,
  { refitKey = null } = {}
) {
  const markersLayerRef = useRef(null);
  const hasInitialFitRef = useRef(false);
  const lastRefitKeyRef = useRef(null);

  useEffect(() => {
    const map = mapInstanceRef?.current;
    if (!isMapReady || !map) {
      return;
    }

    if (!katos.length) {
      removeMarkersLayer(map, markersLayerRef);
      return;
    }

    removeMarkersLayer(map, markersLayerRef);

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
          name: kato.katoName || kato.kato_name,
        });

        feature.setStyle(
          createKatoMarkerStyle(kato.katoName || kato.kato_name, {
            isOpen: kato.isOpen !== false,
          })
        );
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
    const shouldRefitForSearch =
      refitKey && refitKey !== lastRefitKeyRef.current;
    const shouldInitialFit = !hasInitialFitRef.current;

    if (
      !isEmpty(extent) &&
      (shouldInitialFit || shouldRefitForSearch)
    ) {
      map.getView().fit(extent, {
        padding: [140, 80, 80, 80],
        maxZoom: Math.min(DEFAULT_MAX_ZOOM, 17),
        duration: 400,
      });
      hasInitialFitRef.current = true;
      if (refitKey) {
        lastRefitKeyRef.current = refitKey;
      }
    }

    return () => {
      removeMarkersLayer(map, markersLayerRef);
    };
  }, [mapInstanceRef, katos, isMapReady, refitKey]);

  return markersLayerRef;
}
