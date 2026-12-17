import { z } from "zod";
import { CITIES } from "@/types";
export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email"),
  password: z.string().min(6, "Minimum 6 characters"),
});

export const propertySchema = z.object({
  area: z.coerce.number().positive("Area must be greater than 0").max(1000, "Area too large"),
  city: z.enum(CITIES, { message: "Select a valid city" }),
  room: z.coerce.number().int("Rooms must be a whole number").min(1, "At least 1 room").max(50),
  price: z.coerce.number().positive("Price must be greater than 0"),
  slug: z.string().trim().min(1),
});    

export const imageSchema = z
  .instanceof(File, { message: "Image is required" })
  .refine((f) => f.size > 0, "Image is required")
  .refine((f) => f.size <= 5 * 1024 * 1024, "Image must be under 5 MB")
  .refine((f) => f.type.startsWith("image/"), "File must be an image");