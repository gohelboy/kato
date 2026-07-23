import { LISTING_STATUS } from "@/lib/constants/listings";

function getAvailableListings(listings = []) {
  return listings.filter(
    (listing) =>
      !listing.status || listing.status === LISTING_STATUS.AVAILABLE
  );
}

/**
 * Filter katos by search query (fish name, kato name, owner name).
 */
export function filterKatos(katos, { query = "" } = {}) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return katos;
  }

  return katos.filter((kato) => {
    const listings = kato.listings || [];
    const availableListings = getAvailableListings(listings);
    const katoName = (kato.katoName || kato.kato_name || "").toLowerCase();
    const ownerName = (kato.ownerName || kato.owner_name || "").toLowerCase();

    const matchesKato =
      katoName.includes(normalizedQuery) || ownerName.includes(normalizedQuery);
    const matchesFish = availableListings.some((listing) =>
      (listing.fishName || listing.fish_name || "")
        .toLowerCase()
        .includes(normalizedQuery)
    );

    return matchesKato || matchesFish;
  });
}

export { getAvailableListings };
