import { z } from "zod";
import { LISTING_STATUS } from "@/lib/constants/listings";

const listingStatusSchema = z.enum([
  LISTING_STATUS.AVAILABLE,
  LISTING_STATUS.SOLD,
]);

export const fishListingSchema = z.object({
  fishName: z.string().min(1, "Fish name is required"),
  pricePerKg: z.number().positive("Price must be greater than 0"),
  status: listingStatusSchema.optional(),
});

export const fishListingUpdateSchema = z.object({
  fishName: z.string().min(1).optional(),
  pricePerKg: z.number().positive().optional(),
  status: listingStatusSchema.optional(),
});
