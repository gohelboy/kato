"use client";

import {
  DEFAULT_MAX_ZOOM,
  DEFAULT_MIN_ZOOM,
  MAP_CENTER,
  MAP_LAYERS,
} from "@/lib/constants/map";
import { Feature } from "ol";
import Map from "ol/Map";
import View from "ol/View";
import { defaults as defaultControls } from "ol/control";
import Translate from "ol/interaction/Translate";
import TileLayer from "ol/layer/Tile";
import VectorLayer from "ol/layer/Vector";
import { Point } from "ol/geom";
import { fromLonLat, toLonLat } from "ol/proj";
import VectorSource from "ol/source/Vector";
import XYZ from "ol/source/XYZ";
import { useEffect, useRef, useState } from "react";
import {
  createPinIconStyle,
  MARKER_STYLES,
} from "@/lib/constants/markers";
import "ol/ol.css";

function parseCoordinate(value) {
  if (value === "" || value === null || value === undefined) {
    return null;
  }

  const num = typeof value === "number" ? value : parseFloat(value);
  return Number.isFinite(num) ? num : null;
}

function placeMarker(vectorSource, coordinate) {
  let feature = vectorSource.getFeatures()[0];

  if (!feature) {
    feature = new Feature({ geometry: new Point(coordinate) });
    feature.setStyle(createPinIconStyle(MARKER_STYLES.PICKER_PIN_SCALE));
    vectorSource.addFeature(feature);
  } else {
    feature.getGeometry().setCoordinates(coordinate);
  }

  return feature;
}

export function LocationPicker({
  latitude,
  longitude,
  onLocationChange,
  isActive = true,
  className = "",
}) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerFeatureRef = useRef(null);
  const vectorSourceRef = useRef(null);
  const onLocationChangeRef = useRef(onLocationChange);
  const [isMapReady, setIsMapReady] = useState(false);

  onLocationChangeRef.current = onLocationChange;

  const lat = parseCoordinate(latitude);
  const lng = parseCoordinate(longitude);
  const hasValidCoords = lat !== null && lng !== null;

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) {
      return;
    }

    const vectorSource = new VectorSource();
    vectorSourceRef.current = vectorSource;

    const vectorLayer = new VectorLayer({
      source: vectorSource,
      zIndex: 10,
    });

    const map = new Map({
      target: mapRef.current,
      layers: [
        new TileLayer({
          source: new XYZ({
            url: MAP_LAYERS.SATELLITE.url,
            maxZoom: DEFAULT_MAX_ZOOM,
            minZoom: DEFAULT_MIN_ZOOM,
          }),
        }),
        vectorLayer,
      ],
      view: new View({
        center: MAP_CENTER,
        zoom: 15,
        maxZoom: DEFAULT_MAX_ZOOM,
        minZoom: DEFAULT_MIN_ZOOM,
      }),
      controls: defaultControls({
        zoom: false,
        rotate: false,
        attribution: false,
      }),
    });

    const translate = new Translate({ layers: [vectorLayer] });

    translate.on("translateend", () => {
      const feature = markerFeatureRef.current;
      if (!feature) return;

      const [nextLng, nextLat] = toLonLat(feature.getGeometry().getCoordinates());
      onLocationChangeRef.current(nextLat, nextLng);
    });

    map.on("click", (event) => {
      markerFeatureRef.current = placeMarker(vectorSource, event.coordinate);
      const [nextLng, nextLat] = toLonLat(event.coordinate);
      onLocationChangeRef.current(nextLat, nextLng);
    });

    mapInstanceRef.current = map;
    setIsMapReady(true);

    return () => {
      map.setTarget(null);
      mapInstanceRef.current = null;
      markerFeatureRef.current = null;
      vectorSourceRef.current = null;
      setIsMapReady(false);
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !isActive) return;

    const resize = () => map.updateSize();
    resize();
    const timeoutId = window.setTimeout(resize, 350);

    return () => window.clearTimeout(timeoutId);
  }, [isActive, isMapReady]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    const vectorSource = vectorSourceRef.current;

    if (!isMapReady || !map || !vectorSource || !hasValidCoords) {
      return;
    }

    const coordinate = fromLonLat([lng, lat]);
    markerFeatureRef.current = placeMarker(vectorSource, coordinate);

    map.getView().animate({
      center: coordinate,
      zoom: Math.max(map.getView().getZoom() ?? 15, 16),
      duration: 250,
    });
  }, [isMapReady, lat, lng, hasValidCoords]);

  return (
    <div className={className}>
      <div
        ref={mapRef}
        className="location-picker-map h-52 w-full overflow-hidden rounded-xl border border-border bg-muted touch-none"
        aria-label="Pick location on map"
      />
      <p className="mt-2 text-xs text-muted-foreground">
        {hasValidCoords
          ? "Drag the pin or tap the map to update location"
          : "Tap the map to place a pin"}
      </p>
    </div>
  );
}
