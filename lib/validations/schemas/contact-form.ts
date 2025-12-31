import { z } from "zod";

// Contact method options
export const contactMethodOptions = ["call", "text", "email"] as const;
export type ContactMethod = (typeof contactMethodOptions)[number];

// Property type options
export const propertyTypeOptions = ["residential", "commercial"] as const;
export type PropertyType = (typeof propertyTypeOptions)[number];

// Project type options
export const projectTypeOptions = [
  "new_siding_installation",
  "siding_repair",
  "siding_replacement",
  "inspection_assessment",
  "general_contracting",
  "other",
] as const;
export type ProjectType = (typeof projectTypeOptions)[number];

// Siding material options
export const sidingMaterialOptions = [
  "vinyl_standard",
  "vinyl_premium_insulated",
  "fiber_cement",
  "wood",
  "metal",
  "not_sure",
] as const;
export type SidingMaterial = (typeof sidingMaterialOptions)[number];

// Number of stories options
export const storiesOptions = ["1", "2", "3+"] as const;
export type Stories = (typeof storiesOptions)[number];

// Current siding condition options
export const sidingConditionOptions = [
  "good",
  "fair",
  "poor",
  "none",
] as const;
export type SidingCondition = (typeof sidingConditionOptions)[number];

// Timeline options
export const timelineOptions = [
  "asap",
  "within_1_month",
  "1_3_months",
  "3_6_months",
  "6_plus_months",
] as const;
export type Timeline = (typeof timelineOptions)[number];

// Budget range options
export const budgetRangeOptions = [
  "under_5000",
  "5000_10000",
  "10000_20000",
  "20000_50000",
  "50000_plus",
  "not_sure",
] as const;
export type BudgetRange = (typeof budgetRangeOptions)[number];

// Language preference
export const languageOptions = ["en", "es"] as const;
export type Language = (typeof languageOptions)[number];

// Phone number regex (US format)
const phoneRegex = /^(\+1)?[-.\s]?\(?[0-9]{3}\)?[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}$/;

// Contact form schema
export const contactFormSchema = z.object({
  // Required fields
  fullName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters"),

  email: z.string().email("Please enter a valid email address"),

  phone: z.string().regex(phoneRegex, "Please enter a valid phone number"),

  preferredContactMethod: z.enum(contactMethodOptions, {
    message: "Please select a preferred contact method",
  }),

  propertyType: z.enum(propertyTypeOptions, {
    message: "Please select a property type",
  }),

  // Optional fields
  propertyAddress: z.string().max(200).optional(),

  projectTypes: z
    .array(z.enum(projectTypeOptions))
    .min(1, "Please select at least one project type"),

  sidingMaterials: z.array(z.enum(sidingMaterialOptions)).optional(),

  squareFootage: z
    .string()
    .regex(/^[0-9,]*$/, "Please enter a valid number")
    .optional(),

  stories: z.enum(storiesOptions).optional(),

  currentCondition: z.enum(sidingConditionOptions).optional(),

  timeline: z.enum(timelineOptions, {
    message: "Please select a timeline",
  }),

  budgetRange: z.enum(budgetRangeOptions).optional(),

  howDidYouHear: z.string().max(200).optional(),

  projectDescription: z.string().max(2000).optional(),

  preferredLanguage: z.enum(languageOptions).default("en"),

  bestTimeToContact: z.string().max(100).optional(),

  // Honeypot field for spam protection (should be empty)
  website: z.string().max(0).optional(),
});

// Type inferred from schema
export type ContactFormData = z.infer<typeof contactFormSchema>;
