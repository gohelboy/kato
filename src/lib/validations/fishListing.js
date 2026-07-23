import { z } from "zod";

export const fishListingSchema = z.object({
  fishName: z.string().min(1, "Fish name is required"),
  pricePerKg: z.number().positive("Price must be greater than 0"),
});

export const fishListingUpdateSchema = z.object({
  fishName: z.string().min(1).optional(),
  pricePerKg: z.number().positive().optional(),
});
