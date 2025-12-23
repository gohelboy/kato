import Map from "ol/Map";
import View from "ol/View";
import { defaults as defaultControls } from "ol/control";
import TileLayer from "ol/layer/Tile";
import { fromLonLat } from "ol/proj";
import XYZ from "ol/source/XYZ";
import { useEffect, useRef, useState } from "react";

// Static configuration kept outside the hook to avoid re-creation
const MAP_CENTER = fromLonLat([70.383044, 20.907235]);
const DEFAULT_ZOOM = 19;
const DEFAULT_MAX_ZOOM = 21; // Higher value = more zoom in allowed
const DEFAULT_MIN_ZOOM = 15; // Lower value = less zoom out allowed

const MAP_LAYERS = {
  SATELLITE: {
    name: "satellite",
    url: "https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}",
    maxZoom: DEFAULT_MAX_ZOOM,
  },
  STREET: {
    name: "street",
    url: "https://{a-c}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    maxZoom: DEFAULT_MAX_ZOOM,
  },
};

const MAP_CONTROLS_OPTIONS = {
  zoom: true,
  rotate: false,
  attribution: true,
  fullscreen: false,
  zoomSlider: false,
};

export function useMap(mapRef) {
  const [baseLayer, setBaseLayer] = useState(MAP_LAYERS.SATELLITE.name);
  const [isLoading, setIsLoading] = useState(true);

  const mapInstanceRef = useRef(null);
  const satelliteLayerRef = useRef(null);
  const streetLayerRef = useRef(null);

  // Initialize map (run once when ref is ready)
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    setIsLoading(true);

    // Create satellite tile layer
    const satelliteLayer = new TileLayer({
      source: new XYZ({
        url: MAP_LAYERS.SATELLITE.url,
        maxZoom: DEFAULT_MAX_ZOOM,
        minZoom: DEFAULT_MIN_ZOOM,
        transition: 250,
      }),
      visible: true,
      properties: { name: MAP_LAYERS.SATELLITE.name },
      preload: 1,
    });
    satelliteLayerRef.current = satelliteLayer;

    // Create street tile layer
    const streetLayer = new TileLayer({
      source: new XYZ({
        url: MAP_LAYERS.STREET.url,
        maxZoom: DEFAULT_MAX_ZOOM,
        minZoom: DEFAULT_MIN_ZOOM,
        transition: 250,
      }),
      visible: false,
      properties: { name: MAP_LAYERS.STREET.name },
      preload: 1,
    });
    streetLayerRef.current = streetLayer;

    // Create map
    const map = new Map({
      target: mapRef.current,
      layers: [satelliteLayer, streetLayer],
      view: new View({
        center: MAP_CENTER,
        zoom: DEFAULT_ZOOM,
        maxZoom: DEFAULT_MAX_ZOOM,
        minZoom: DEFAULT_MIN_ZOOM,
      }),
      controls: defaultControls(MAP_CONTROLS_OPTIONS),
    });

    mapInstanceRef.current = map;

    // Mark as loaded after map is ready
    map.once("rendercomplete", () => {
      setIsLoading(false);
    });

    // Fallback: set loading to false after a short delay
    const timeoutId = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => {
      clearTimeout(timeoutId);
      map.setTarget(null);
      mapInstanceRef.current = null;
    };
  }, [mapRef]);

  // Toggle base layer visibility
  useEffect(() => {
    const satellite = satelliteLayerRef.current;
    const street = streetLayerRef.current;

    if (!satellite || !street) return;

    if (baseLayer === MAP_LAYERS.SATELLITE.name) {
      satellite.setVisible(true);
      street.setVisible(false);
    } else if (baseLayer === MAP_LAYERS.STREET.name) {
      satellite.setVisible(false);
      street.setVisible(true);
    }
  }, [baseLayer]);

  return {
    mapInstance: mapInstanceRef.current,
    mapInstanceRef,
    satelliteLayerRef,
    streetLayerRef,
    baseLayer,
    setBaseLayer,
    isLoading,
  };
}
