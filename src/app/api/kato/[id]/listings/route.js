import {
  createErrorResponse,
  createSuccessResponse,
  createValidationErrorResponse,
} from "@/lib/utils/api";
import { fishListingSchema } from "@/lib/validations/fishListing";
import { getKatoById } from "@/services/katoService";
import {
  createFishListing,
  getListingsByKatoId,
} from "@/services/fishListingService";
import { z } from "zod";

export async function GET(_request, { params }) {
  try {
    const { id } = await params;

    const kato = await getKatoById(id);
    if (!kato) {
      return createErrorResponse(new Error("Kato not found"), 404);
    }

    const listings = await getListingsByKatoId(id);
    return createSuccessResponse(listings);
  } catch (error) {
    console.error("Error fetching fish listings:", error);
    return createErrorResponse(error);
  }
}

export async function POST(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();

    const kato = await getKatoById(id);
    if (!kato) {
      return createErrorResponse(new Error("Kato not found"), 404);
    }

    const validated = fishListingSchema.parse({
      ...body,
      pricePerKg: parseFloat(body.pricePerKg),
    });

    const listing = await createFishListing(id, validated);
    return createSuccessResponse(listing, "Fish listing created successfully", 201);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return createValidationErrorResponse(error.errors);
    }

    console.error("Error creating fish listing:", error);
    return createErrorResponse(error);
  }
}
