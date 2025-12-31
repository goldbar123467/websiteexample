"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLanguageStore } from "@/lib/store";

export function LanguageSelector() {
  const { hasSelectedLanguage, setLanguage } = useLanguageStore();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // Show modal if language hasn't been selected
  useEffect(() => {
    if (mounted && !hasSelectedLanguage) {
      // Small delay for better UX
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [mounted, hasSelectedLanguage]);

  const handleSelectLanguage = (lang: "en" | "es") => {
    setLanguage(lang);
    setIsOpen(false);
  };

  if (!mounted) return null;

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold flex items-center justify-center gap-2">
            <Globe className="w-6 h-6 text-construction-orange" />
            Select Your Language
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4 py-6">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              variant="outline"
              className="w-full h-24 flex flex-col gap-2 text-lg hover:border-construction-orange hover:bg-construction-orange/5"
              onClick={() => handleSelectLanguage("en")}
            >
              <span className="text-3xl">🇺🇸</span>
              <span className="font-semibold">English</span>
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              variant="outline"
              className="w-full h-24 flex flex-col gap-2 text-lg hover:border-construction-orange hover:bg-construction-orange/5"
              onClick={() => handleSelectLanguage("es")}
            >
              <span className="text-3xl">🇲🇽</span>
              <span className="font-semibold">Español</span>
            </Button>
          </motion.div>
        </div>

        <p className="text-center text-sm text-muted-text">
          You can change this anytime in the footer
        </p>
      </DialogContent>
    </Dialog>
  );
}
