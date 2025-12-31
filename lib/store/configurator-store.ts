"use client";

import { create } from "zustand";
import type {
  SidingMaterialType,
  SidingColor,
  SidingStyle,
} from "@/lib/validations";

interface ConfiguratorState {
  // Selected siding configuration
  selectedMaterial: SidingMaterialType | null;
  selectedColor: SidingColor | null;
  selectedStyle: SidingStyle | null;

  // Accent (trim) configuration
  accentMaterial: SidingMaterialType | null;
  accentColor: SidingColor | null;

  // Drag state
  isDragging: boolean;
  draggedItem: string | null;

  // Actions
  setSelectedMaterial: (material: SidingMaterialType | null) => void;
  setSelectedColor: (color: SidingColor | null) => void;
  setSelectedStyle: (style: SidingStyle | null) => void;
  setAccentMaterial: (material: SidingMaterialType | null) => void;
  setAccentColor: (color: SidingColor | null) => void;
  setIsDragging: (isDragging: boolean) => void;
  setDraggedItem: (item: string | null) => void;
  reset: () => void;
}

const initialState = {
  selectedMaterial: null,
  selectedColor: null,
  selectedStyle: null,
  accentMaterial: null,
  accentColor: null,
  isDragging: false,
  draggedItem: null,
};

export const useConfiguratorStore = create<ConfiguratorState>()((set) => ({
  ...initialState,

  setSelectedMaterial: (material) => set({ selectedMaterial: material }),
  setSelectedColor: (color) => set({ selectedColor: color }),
  setSelectedStyle: (style) => set({ selectedStyle: style }),
  setAccentMaterial: (material) => set({ accentMaterial: material }),
  setAccentColor: (color) => set({ accentColor: color }),
  setIsDragging: (isDragging) => set({ isDragging }),
  setDraggedItem: (item) => set({ draggedItem: item }),
  reset: () => set(initialState),
}));

// Pricing data (placeholder - would come from CMS/API in production)
export const materialPricing: Record<SidingMaterialType, { min: number; max: number }> = {
  vinyl_standard: { min: 3, max: 5 },
  vinyl_insulated: { min: 5, max: 8 },
  fiber_cement: { min: 6, max: 11 },
  wood_cedar: { min: 8, max: 14 },
  wood_engineered: { min: 5, max: 9 },
  metal_aluminum: { min: 4, max: 7 },
  metal_steel: { min: 6, max: 10 },
};

// Calculate estimated price range based on selections
export function calculateEstimate(
  material: SidingMaterialType | null,
  squareFootage: number = 2000
): { min: number; max: number } | null {
  if (!material) return null;

  const pricing = materialPricing[material];
  return {
    min: Math.round(pricing.min * squareFootage),
    max: Math.round(pricing.max * squareFootage),
  };
}
