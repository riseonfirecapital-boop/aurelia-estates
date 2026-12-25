import { z } from "zod";

export const TIME_SLOTS = ["Morning", "Afternoon", "Evening"] as const;

export const viewingRequestSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{7,20}$/, "Please enter a valid phone number"),
  propertySlug: z.string().trim().min(1, "Please choose a residence").max(80),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a date"),
  preferredTime: z.enum(TIME_SLOTS, { message: "Please choose a time" }),
  message: z.string().trim().max(1000),
  // Hidden field a person leaves empty.
  trap: z.string().max(200),
});

export type ViewingRequestInput = z.infer<typeof viewingRequestSchema>;
