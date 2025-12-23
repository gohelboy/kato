import { fromLonLat } from "ol/proj";

export const MAP_CENTER = fromLonLat([70.383044, 20.907235]);
export const DEFAULT_ZOOM = 21;
export const DEFAULT_MAX_ZOOM = 21;
export const DEFAULT_MIN_ZOOM = 3;

export const MAP_LAYERS = {
  SATELLITE: {
    name: "satellite",
    url: "https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}",
  },
  STREET: {
    name: "street",
    url: "https://{a-c}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  },
};

export const MAP_CONTROLS_OPTIONS = {
  zoom: true,
  rotate: false,
  attribution: true,
  fullscreen: false,
  zoomSlider: false,
};
