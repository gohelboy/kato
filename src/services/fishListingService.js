import { createServerSupabaseClient } from "@/lib/supabase";
import {
  mapFishListing,
  mapFishListingInsert,
  mapFishListingUpdate,
} from "@/lib/mappers";

function getClient() {
  return createServerSupabaseClient();
}

function throwIfError(error, message) {
  if (error) {
    throw new Error(error.message || message);
  }
}

export async function getAllListings() {
  const supabase = getClient();
  const { data, error } = await supabase
    .from("fish_listings")
    .select("*")
    .order("created_at", { ascending: false });

  throwIfError(error, "Failed to fetch listings");
  return (data ?? []).map(mapFishListing);
}

export async function getListingsByKatoId(katoId) {
  const supabase = getClient();
  const { data, error } = await supabase
    .from("fish_listings")
    .select("*")
    .eq("kato_id", katoId)
    .order("created_at", { ascending: false });

  throwIfError(error, "Failed to fetch listings");
  return (data ?? []).map(mapFishListing);
}

export async function getListingById(id) {
  const supabase = getClient();
  const { data, error } = await supabase
    .from("fish_listings")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  throwIfError(error, "Failed to fetch listing");
  return mapFishListing(data);
}

export async function createFishListing(katoId, listingData) {
  const supabase = getClient();
  const { data, error } = await supabase
    .from("fish_listings")
    .insert(mapFishListingInsert(katoId, listingData))
    .select("*")
    .single();

  throwIfError(error, "Failed to create listing");
  return mapFishListing(data);
}

export async function updateFishListing(id, updateData) {
  const supabase = getClient();
  const { data, error } = await supabase
    .from("fish_listings")
    .update(mapFishListingUpdate(updateData))
    .eq("id", id)
    .select("*")
    .single();

  throwIfError(error, "Failed to update listing");
  return mapFishListing(data);
}

export async function deleteFishListing(id) {
  const supabase = getClient();
  const { data, error } = await supabase
    .from("fish_listings")
    .delete()
    .eq("id", id)
    .select("*")
    .single();

  throwIfError(error, "Failed to delete listing");
  return mapFishListing(data);
}
