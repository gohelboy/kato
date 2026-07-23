import { Fill, Icon, Stroke, Style, Text } from "ol/style";

export const MARKER_STYLES = {
  PIN_COLOR: "#1e6b8a",
  CLOSED_PIN_COLOR: "#94a3b8",
  PIN_STROKE: "#ffffff",
  FISH_SCALE: 1,
  PIN_SCALE: 0.85,
  PICKER_PIN_SCALE: 0.75,
  TEXT_OFFSET_Y: -36,
  TEXT_FILL_COLOR: "#0f172a",
  TEXT_STROKE_COLOR: "#ffffff",
  TEXT_STROKE_WIDTH: 3,
  TEXT_FONT: "600 13px var(--font-geist-sans), system-ui, sans-serif",
  TEXT_SCALE: 1,
  Z_INDEX: 1000,
  HIT_TOLERANCE: 12,
};

const PIN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="48" viewBox="0 0 36 48">
  <path d="M18 0C10.82 0 5 5.82 5 13c0 9.75 13 33 13 33s13-23.25 13-33C31 5.82 25.18 0 18 0z" fill="${MARKER_STYLES.PIN_COLOR}" stroke="${MARKER_STYLES.PIN_STROKE}" stroke-width="2"/>
  <circle cx="18" cy="13" r="5.5" fill="${MARKER_STYLES.PIN_STROKE}"/>
</svg>`;

const FISH_SVG = (fillColor) => `<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44">
  <circle cx="22" cy="22" r="20" fill="${fillColor}" stroke="${MARKER_STYLES.PIN_STROKE}" stroke-width="2.5"/>
  <path fill="${MARKER_STYLES.PIN_STROKE}" d="M12 22c0-5 4.5-9 10-9 3.2 0 6 1.4 7.8 3.6l5.2-2.8v12.4l-5.2-2.8C28 25.6 25.2 27 22 27c-5.5 0-10-4-10-5z"/>
  <circle cx="17" cy="20" r="1.8" fill="${fillColor}"/>
</svg>`;

export function getFishIconSrc(isOpen = true) {
  const color = isOpen
    ? MARKER_STYLES.PIN_COLOR
    : MARKER_STYLES.CLOSED_PIN_COLOR;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(FISH_SVG(color))}`;
}

export const KATO_FISH_ICON_SRC = getFishIconSrc(true);
export const KATO_PIN_ICON_SRC = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(PIN_SVG)}`;

export function createPinIconStyle(scale = MARKER_STYLES.PIN_SCALE) {
  return new Style({
    image: new Icon({
      src: KATO_PIN_ICON_SRC,
      scale,
      anchor: [0.5, 1],
      anchorXUnits: "fraction",
      anchorYUnits: "fraction",
    }),
  });
}

export function createFishIconStyle(
  scale = MARKER_STYLES.FISH_SCALE,
  isOpen = true
) {
  return new Style({
    image: new Icon({
      src: getFishIconSrc(isOpen),
      scale: isOpen ? scale : scale * 0.92,
      opacity: isOpen ? 1 : 0.85,
      anchor: [0.5, 0.5],
      anchorXUnits: "fraction",
      anchorYUnits: "fraction",
    }),
  });
}

export function createKatoMarkerStyle(
  katoName,
  { showLabel = true, isOpen = true } = {}
) {
  const styles = [createFishIconStyle(MARKER_STYLES.FISH_SCALE, isOpen)];

  if (showLabel && katoName) {
    styles.push(
      new Style({
        text: new Text({
          text: isOpen ? katoName : `${katoName} (Closed)`,
          offsetY: MARKER_STYLES.TEXT_OFFSET_Y,
          fill: new Fill({
            color: isOpen
              ? MARKER_STYLES.TEXT_FILL_COLOR
              : MARKER_STYLES.CLOSED_PIN_COLOR,
          }),
          stroke: new Stroke({
            color: MARKER_STYLES.TEXT_STROKE_COLOR,
            width: MARKER_STYLES.TEXT_STROKE_WIDTH,
          }),
          font: MARKER_STYLES.TEXT_FONT,
          scale: MARKER_STYLES.TEXT_SCALE,
        }),
      }),
    );
  }

  return styles;
}
