import { z } from "zod";

// Quick quote schema (simplified form for hero section)
export const quickQuoteSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Name must be at least 2 characters" })
    .max(100),

  phone: z
    .string()
    .min(10, { message: "Please enter a valid phone number" })
    .max(20),

  email: z.string().email({ message: "Please enter a valid email" }).optional(),

  projectType: z.enum(["siding", "general_contracting", "not_sure"]),

  message: z.string().max(500).optional(),

  // Honeypot
  company: z.string().max(0).optional(),
});

export type QuickQuoteData = z.infer<typeof quickQuoteSchema>;

// Callback request schema
export const callbackRequestSchema = z.object({
  name: z.string().min(2).max(100),
  phone: z.string().min(10).max(20),
  preferredTime: z.enum(["morning", "afternoon", "evening", "anytime"]),
  language: z.enum(["en", "es"]).default("en"),
});

export type CallbackRequestData = z.infer<typeof callbackRequestSchema>;
