export function mapKato(row) {
  if (!row) return null;

  return {
    id: row.id,
    katoName: row.kato_name,
    ownerName: row.owner_name,
    contactNumber: row.contact_number,
    latitude: row.latitude,
    longitude: row.longitude,
    isOpen: row.is_open,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function mapKatoInsert(data) {
  return {
    kato_name: data.katoName,
    owner_name: data.ownerName,
    contact_number: data.contactNumber,
    latitude: data.latitude,
    longitude: data.longitude,
    is_open: data.isOpen ?? true,
  };
}

export function mapKatoUpdate(data) {
  const update = {};

  if (data.katoName !== undefined) update.kato_name = data.katoName;
  if (data.ownerName !== undefined) update.owner_name = data.ownerName;
  if (data.contactNumber !== undefined) update.contact_number = data.contactNumber;
  if (data.latitude !== undefined) update.latitude = data.latitude;
  if (data.longitude !== undefined) update.longitude = data.longitude;
  if (data.isOpen !== undefined) update.is_open = data.isOpen;

  update.updated_at = new Date().toISOString();
  return update;
}

export function mapFishListing(row) {
  if (!row) return null;

  return {
    id: row.id,
    katoId: row.kato_id,
    fishName: row.fish_name,
    pricePerKg: row.price_per_kg,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function mapFishListingInsert(katoId, data) {
  return {
    kato_id: katoId,
    fish_name: data.fishName,
    price_per_kg: data.pricePerKg,
    status: data.status || "available",
  };
}

export function mapFishListingUpdate(data) {
  const update = {};

  if (data.fishName !== undefined) update.fish_name = data.fishName;
  if (data.pricePerKg !== undefined) update.price_per_kg = data.pricePerKg;
  if (data.status !== undefined) update.status = data.status;

  update.updated_at = new Date().toISOString();
  return update;
}
