import {
  createErrorResponse,
  createSuccessResponse,
  createValidationErrorResponse,
} from "@/lib/utils/api";
import { katoSchema } from "@/lib/validations/kato";
import { createKato, getAllKatos, getKatosWithListings } from "@/services/katoService";
import { z } from "zod";

export async function POST(request) {
  try {
    const body = await request.json();

    // Validate input
    const validated = katoSchema.parse({
      ...body,
      latitude: parseFloat(body.latitude),
      longitude: parseFloat(body.longitude),
    });

    // Create kato
    const newKato = await createKato(validated);

    return createSuccessResponse(newKato, "Kato created successfully", 201);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return createValidationErrorResponse(error.errors);
    }

    console.error("Error creating Kato:", error);
    return createErrorResponse(error);
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "100", 10);
    const offset = parseInt(searchParams.get("offset") || "0", 10);
    const includeListings = searchParams.get("includeListings") === "true";

    const { data, count } = includeListings
      ? await getKatosWithListings({ limit, offset })
      : await getAllKatos({ limit, offset });

    return createSuccessResponse({ data, count });
  } catch (error) {
    console.error("Error fetching Katos:", error);
    return createErrorResponse(error);
  }
}
