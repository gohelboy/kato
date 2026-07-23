export function getGoogleMapsNavigateUrl(latitude, longitude) {
  const lat = parseFloat(latitude);
  const lng = parseFloat(longitude);

  if (Number.isNaN(lat) || Number.isNaN(lng)) {
    return null;
  }

  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}
