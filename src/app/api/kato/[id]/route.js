import { NextResponse } from "next/server";
import { z } from "zod";
import { katoUpdateSchema } from "@/lib/validations/kato";
import { getKatoById, updateKato, deleteKato } from "@/services/katoService";
import {
  createSuccessResponse,
  createErrorResponse,
  createValidationErrorResponse,
} from "@/lib/utils/api";

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    const kato = await getKatoById(id);

    if (!kato) {
      return createErrorResponse(new Error("Kato not found"), 404);
    }

    return createSuccessResponse(kato);
  } catch (error) {
    console.error("Error fetching Kato:", error);
    return createErrorResponse(error);
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();

    const validated = katoUpdateSchema.parse({
      ...body,
      latitude: body.latitude ? parseFloat(body.latitude) : undefined,
      longitude: body.longitude ? parseFloat(body.longitude) : undefined,
    });

    // Build update object (only include provided fields)
    const updates = {};
    if (validated.katoName) updates.katoName = validated.katoName;
    if (validated.ownerName) updates.ownerName = validated.ownerName;
    if (validated.contactNumber)
      updates.contactNumber = validated.contactNumber;
    if (validated.latitude !== undefined) updates.latitude = validated.latitude;
    if (validated.longitude !== undefined)
      updates.longitude = validated.longitude;
    if (validated.isOpen !== undefined) updates.isOpen = validated.isOpen;

    if (Object.keys(updates).length === 0) {
      return createErrorResponse(new Error("No fields to update"), 400);
    }

    const updatedKato = await updateKato(id, updates);

    if (!updatedKato) {
      return createErrorResponse(new Error("Kato not found"), 404);
    }

    return createSuccessResponse(updatedKato, "Kato updated successfully");
  } catch (error) {
    if (error instanceof z.ZodError) {
      return createValidationErrorResponse(error.errors);
    }

    console.error("Error updating Kato:", error);
    return createErrorResponse(error);
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    const deletedKato = await deleteKato(id);

    if (!deletedKato) {
      return createErrorResponse(new Error("Kato not found"), 404);
    }

    return createSuccessResponse(null, "Kato deleted successfully");
  } catch (error) {
    console.error("Error deleting Kato:", error);
    return createErrorResponse(error);
  }
}
