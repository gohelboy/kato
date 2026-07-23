export function getTelHref(contactNumber) {
  const cleaned = String(contactNumber).replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
}
