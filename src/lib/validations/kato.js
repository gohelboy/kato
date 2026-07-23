import { z } from "zod";

export const katoSchema = z.object({
  katoName: z.string().min(1, "Kato name is required"),
  ownerName: z.string().min(1, "Owner name is required"),
  contactNumber: z
    .string()
    .min(10, "Contact number must be at least 10 digits"),
  latitude: z.number().min(-90).max(90, "Latitude must be between -90 and 90"),
  longitude: z
    .number()
    .min(-180)
    .max(180, "Longitude must be between -180 and 180"),
  isOpen: z.boolean().optional(),
});

export const katoUpdateSchema = z.object({
  katoName: z.string().min(1).optional(),
  ownerName: z.string().min(1).optional(),
  contactNumber: z.string().min(10).optional(),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  isOpen: z.boolean().optional(),
});
