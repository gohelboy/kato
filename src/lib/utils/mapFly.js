import { fromLonLat } from "ol/proj";

/**
 * Animate the map view to a kato's coordinates.
 */
export function flyToKato(map, kato, { zoom = 16, duration = 500 } = {}) {
  if (!map || !kato) return;

  const lng = parseFloat(kato.longitude);
  const lat = parseFloat(kato.latitude);

  if (Number.isNaN(lng) || Number.isNaN(lat)) return;

  map.getView().animate({
    center: fromLonLat([lng, lat]),
    zoom,
    duration,
  });
}
