import { fishListings } from "@/db/schema";
import { db } from "@/lib/db";
import { desc, eq } from "drizzle-orm";

export async function getAllListings() {
  return db
    .select()
    .from(fishListings)
    .orderBy(desc(fishListings.createdAt));
}

export async function getListingsByKatoId(katoId) {
  return db
    .select()
    .from(fishListings)
    .where(eq(fishListings.katoId, katoId))
    .orderBy(desc(fishListings.createdAt));
}

export async function getListingById(id) {
  const [listing] = await db
    .select()
    .from(fishListings)
    .where(eq(fishListings.id, id))
    .limit(1);

  return listing;
}

export async function createFishListing(katoId, listingData) {
  const [listing] = await db
    .insert(fishListings)
    .values({
      katoId,
      fishName: listingData.fishName,
      pricePerKg: listingData.pricePerKg,
      status: listingData.status || "available",
    })
    .returning();

  return listing;
}

export async function updateFishListing(id, updateData) {
  const [listing] = await db
    .update(fishListings)
    .set({
      ...updateData,
      updatedAt: new Date(),
    })
    .where(eq(fishListings.id, id))
    .returning();

  return listing;
}

export async function deleteFishListing(id) {
  const [listing] = await db
    .delete(fishListings)
    .where(eq(fishListings.id, id))
    .returning();

  return listing;
}
