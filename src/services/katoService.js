import { createServerSupabaseClient } from "@/lib/supabase";
import {
  mapKato,
  mapKatoInsert,
  mapKatoUpdate,
} from "@/lib/mappers";

function getClient() {
  return createServerSupabaseClient();
}

function throwIfError(error, message) {
  if (error) {
    throw new Error(error.message || message);
  }
}

export async function getAllKatos({ limit = 100, offset = 0 } = {}) {
  const supabase = getClient();
  const { data, error, count } = await supabase
    .from("katos")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1);

  throwIfError(error, "Failed to fetch katos");

  return {
    data: (data ?? []).map(mapKato),
    count: count ?? 0,
  };
}

export async function getKatosWithListings({ limit = 100, offset = 0 } = {}) {
  const supabase = getClient();
  const { data: katoList, count } = await getAllKatos({ limit, offset });

  const { data: listings, error } = await supabase
    .from("fish_listings")
    .select("*")
    .order("created_at", { ascending: false });

  throwIfError(error, "Failed to fetch fish listings");

  const listingsByKatoId = (listings ?? []).reduce((acc, listing) => {
    const mapped = {
      id: listing.id,
      katoId: listing.kato_id,
      fishName: listing.fish_name,
      pricePerKg: listing.price_per_kg,
      status: listing.status,
      createdAt: listing.created_at,
      updatedAt: listing.updated_at,
    };

    if (!acc[mapped.katoId]) {
      acc[mapped.katoId] = [];
    }

    acc[mapped.katoId].push(mapped);
    return acc;
  }, {});

  const data = katoList.map((kato) => ({
    ...kato,
    listings: listingsByKatoId[kato.id] || [],
  }));

  return { data, count };
}

export async function getKatoById(id) {
  const supabase = getClient();
  const { data, error } = await supabase
    .from("katos")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  throwIfError(error, "Failed to fetch kato");
  return mapKato(data);
}

export async function createKato(katoData) {
  const supabase = getClient();
  const { data, error } = await supabase
    .from("katos")
    .insert(mapKatoInsert(katoData))
    .select("*")
    .single();

  throwIfError(error, "Failed to create kato");
  return mapKato(data);
}

export async function updateKato(id, updateData) {
  const supabase = getClient();
  const { data, error } = await supabase
    .from("katos")
    .update(mapKatoUpdate(updateData))
    .eq("id", id)
    .select("*")
    .single();

  throwIfError(error, "Failed to update kato");
  return mapKato(data);
}

export async function deleteKato(id) {
  const supabase = getClient();
  const { data, error } = await supabase
    .from("katos")
    .delete()
    .eq("id", id)
    .select("*")
    .single();

  throwIfError(error, "Failed to delete kato");
  return mapKato(data);
}
