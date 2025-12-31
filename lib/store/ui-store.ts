"use client";

import { create } from "zustand";

interface UIState {
  // Mobile menu
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;

  // Contact form modal
  isContactModalOpen: boolean;
  setContactModalOpen: (open: boolean) => void;

  // Language selector modal (first visit)
  isLanguageSelectorOpen: boolean;
  setLanguageSelectorOpen: (open: boolean) => void;

  // Active section (for navigation highlighting)
  activeSection: string;
  setActiveSection: (section: string) => void;

  // Scroll position
  scrollY: number;
  setScrollY: (y: number) => void;

  // Loading states
  isSubmitting: boolean;
  setIsSubmitting: (submitting: boolean) => void;
}

export const useUIStore = create<UIState>()((set) => ({
  // Mobile menu
  isMobileMenuOpen: false,
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  toggleMobileMenu: () =>
    set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),

  // Contact form modal
  isContactModalOpen: false,
  setContactModalOpen: (open) => set({ isContactModalOpen: open }),

  // Language selector modal
  isLanguageSelectorOpen: false,
  setLanguageSelectorOpen: (open) => set({ isLanguageSelectorOpen: open }),

  // Active section
  activeSection: "hero",
  setActiveSection: (section) => set({ activeSection: section }),

  // Scroll position
  scrollY: 0,
  setScrollY: (y) => set({ scrollY: y }),

  // Loading states
  isSubmitting: false,
  setIsSubmitting: (submitting) => set({ isSubmitting: submitting }),
}));
