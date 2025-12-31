import { z } from "zod";

// Siding material types for configurator
export const sidingMaterialTypeOptions = [
  "vinyl_standard",
  "vinyl_insulated",
  "fiber_cement",
  "wood_cedar",
  "wood_engineered",
  "metal_aluminum",
  "metal_steel",
] as const;
export type SidingMaterialType = (typeof sidingMaterialTypeOptions)[number];

// Siding color options
export const sidingColorOptions = [
  "white",
  "cream",
  "beige",
  "tan",
  "gray_light",
  "gray_dark",
  "blue_navy",
  "blue_slate",
  "green_sage",
  "green_forest",
  "red_barn",
  "brown_cedar",
  "brown_coffee",
  "black",
] as const;
export type SidingColor = (typeof sidingColorOptions)[number];

// Siding style options
export const sidingStyleOptions = [
  "horizontal_lap",
  "dutch_lap",
  "board_and_batten",
  "shake",
  "scallop",
  "vertical",
] as const;
export type SidingStyle = (typeof sidingStyleOptions)[number];

// Siding configuration schema
export const sidingConfigSchema = z.object({
  material: z.enum(sidingMaterialTypeOptions),
  color: z.enum(sidingColorOptions),
  style: z.enum(sidingStyleOptions),
  accentMaterial: z.enum(sidingMaterialTypeOptions).optional(),
  accentColor: z.enum(sidingColorOptions).optional(),
});

export type SidingConfigData = z.infer<typeof sidingConfigSchema>;

// ROI Calculator inputs
export const roiCalculatorSchema = z.object({
  currentMonthlyCooling: z
    .number()
    .min(0)
    .max(10000)
    .default(150),

  currentMonthlyHeating: z
    .number()
    .min(0)
    .max(10000)
    .default(200),

  homeSquareFootage: z
    .number()
    .min(500)
    .max(50000)
    .default(2000),

  currentSidingAge: z
    .number()
    .min(0)
    .max(100)
    .default(20),

  selectedMaterial: z.enum(sidingMaterialTypeOptions).default("vinyl_insulated"),
});

export type ROICalculatorData = z.infer<typeof roiCalculatorSchema>;
