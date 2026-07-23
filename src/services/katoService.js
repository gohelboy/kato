import { fishListings, katos } from "@/db/schema";
import { db } from "@/lib/db";
import { eq, desc, count } from "drizzle-orm";

/**
 * Get all katos with pagination
 */
export async function getAllKatos({ limit = 100, offset = 0 } = {}) {
  const allKatos = await db
    .select()
    .from(katos)
    .orderBy(desc(katos.createdAt))
    .limit(limit)
    .offset(offset);

  const [totalResult] = await db.select({ count: count() }).from(katos);

  return {
    data: allKatos,
    count: totalResult.count,
  };
}

/**
 * Get all katos with nested fish listings (for map search)
 */
export async function getKatosWithListings({ limit = 100, offset = 0 } = {}) {
  const { data: katoList, count } = await getAllKatos({ limit, offset });
  const allListings = await db
    .select()
    .from(fishListings)
    .orderBy(desc(fishListings.createdAt));

  const listingsByKatoId = allListings.reduce((acc, listing) => {
    if (!acc[listing.katoId]) {
      acc[listing.katoId] = [];
    }
    acc[listing.katoId].push(listing);
    return acc;
  }, {});

  const data = katoList.map((kato) => ({
    ...kato,
    listings: listingsByKatoId[kato.id] || [],
  }));

  return { data, count };
}

/**
 * Get a single kato by ID
 */
export async function getKatoById(id) {
  const [kato] = await db.select().from(katos).where(eq(katos.id, id)).limit(1);

  return kato;
}

/**
 * Create a new kato
 */
export async function createKato(katoData) {
  const [newKato] = await db
    .insert(katos)
    .values({
      katoName: katoData.katoName,
      ownerName: katoData.ownerName,
      contactNumber: katoData.contactNumber,
      latitude: katoData.latitude,
      longitude: katoData.longitude,
      isOpen: katoData.isOpen ?? true,
    })
    .returning();

  return newKato;
}

/**
 * Update an existing kato
 */
export async function updateKato(id, updateData) {
  const [updatedKato] = await db
    .update(katos)
    .set({
      ...updateData,
      updatedAt: new Date(),
    })
    .where(eq(katos.id, id))
    .returning();

  return updatedKato;
}

/**
 * Delete a kato
 */
export async function deleteKato(id) {
  const [deletedKato] = await db
    .delete(katos)
    .where(eq(katos.id, id))
    .returning();

  return deletedKato;
}
