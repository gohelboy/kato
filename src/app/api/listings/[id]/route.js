import {
  createErrorResponse,
  createSuccessResponse,
  createValidationErrorResponse,
} from "@/lib/utils/api";
import { fishListingUpdateSchema } from "@/lib/validations/fishListing";
import {
  deleteFishListing,
  getListingById,
  updateFishListing,
} from "@/services/fishListingService";
import { z } from "zod";

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();

    const validated = fishListingUpdateSchema.parse({
      ...body,
      pricePerKg:
        body.pricePerKg !== undefined
          ? parseFloat(body.pricePerKg)
          : undefined,
    });

    const updates = {};
    if (validated.fishName) updates.fishName = validated.fishName;
    if (validated.pricePerKg !== undefined) {
      updates.pricePerKg = validated.pricePerKg;
    }
    if (validated.status) updates.status = validated.status;

    if (Object.keys(updates).length === 0) {
      return createErrorResponse(new Error("No fields to update"), 400);
    }

    const updatedListing = await updateFishListing(id, updates);
    if (!updatedListing) {
      return createErrorResponse(new Error("Fish listing not found"), 404);
    }

    return createSuccessResponse(
      updatedListing,
      "Fish listing updated successfully"
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return createValidationErrorResponse(error.errors);
    }

    console.error("Error updating fish listing:", error);
    return createErrorResponse(error);
  }
}

export async function DELETE(_request, { params }) {
  try {
    const { id } = await params;

    const existing = await getListingById(id);
    if (!existing) {
      return createErrorResponse(new Error("Fish listing not found"), 404);
    }

    await deleteFishListing(id);
    return createSuccessResponse(null, "Fish listing deleted successfully");
  } catch (error) {
    console.error("Error deleting fish listing:", error);
    return createErrorResponse(error);
  }
}
