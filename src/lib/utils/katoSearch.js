import { LISTING_STATUS } from "@/lib/constants/listings";

function getAvailableListings(listings = []) {
  return listings.filter(
    (listing) =>
      !listing.status || listing.status === LISTING_STATUS.AVAILABLE,
  );
}

export function filterKatos(katos, { query = "" } = {}) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return katos;
  }

  return katos.filter((kato) => {
    const availableListings = getAvailableListings(kato.listings || []);
    const katoName = (kato.katoName || "").toLowerCase();
    const ownerName = (kato.ownerName || "").toLowerCase();

    const matchesKato =
      katoName.includes(normalizedQuery) || ownerName.includes(normalizedQuery);
    const matchesFish = availableListings.some((listing) =>
      (listing.fishName || "").toLowerCase().includes(normalizedQuery),
    );

    return matchesKato || matchesFish;
  });
}
