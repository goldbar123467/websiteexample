"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { useTranslation } from "@/hooks";
import { useUIStore, useLanguageStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#hero", key: "home" },
  { href: "#about", key: "about" },
  { href: "#services", key: "services" },
  { href: "#roi", key: "roi" },
  { href: "#portfolio", key: "portfolio" },
  { href: "#testimonials", key: "testimonials" },
  { href: "#contact", key: "contact" },
] as const;

export function Navigation() {
  const { t, language, setLanguage } = useTranslation();
  const { scrollY, setScrollY, activeSection, setActiveSection } = useUIStore();
  const [isOpen, setIsOpen] = useState(false);

  const isScrolled = scrollY > 50;

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [setScrollY]);

  // Track active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    navLinks.forEach((link) => {
      const element = document.querySelector(link.href);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [setActiveSection]);

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "es" : "en");
  };

  const getNavLabel = (key: string) => {
    return t.nav[key as keyof typeof t.nav] || key;
  };

  return (
    <motion.header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#hero"
            className={cn(
              "font-bold text-lg md:text-xl transition-colors",
              isScrolled ? "text-primary-text" : "text-white"
            )}
          >
            <span className="text-construction-orange">GERARDO&apos;S</span>{" "}
            <span className="hidden sm:inline">CONSTRUCTION</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium rounded-md transition-colors relative group",
                  isScrolled
                    ? "text-secondary-text hover:text-primary-text"
                    : "text-white/80 hover:text-white",
                  activeSection === link.href.slice(1) &&
                    (isScrolled ? "text-construction-orange" : "text-white")
                )}
              >
                {getNavLabel(link.key)}
                <motion.span
                  className={cn(
                    "absolute bottom-0 left-0 right-0 h-0.5 rounded-full",
                    isScrolled ? "bg-construction-orange" : "bg-white"
                  )}
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.2 }}
                />
              </a>
            ))}
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Language toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className={cn(
                "font-medium",
                isScrolled
                  ? "text-secondary-text hover:text-primary-text"
                  : "text-white/80 hover:text-white hover:bg-white/10"
              )}
            >
              <Globe className="w-4 h-4 mr-1" />
              <span className="hidden sm:inline">
                {language === "en" ? "ES" : "EN"}
              </span>
            </Button>

            {/* CTA Button - Desktop */}
            <Button
              asChild
              className="hidden md:flex bg-construction-orange hover:bg-construction-orange/90 text-white"
            >
              <a href="tel:+13175550123">
                <Phone className="w-4 h-4 mr-2" />
                {t.nav.callNow}
              </a>
            </Button>

            {/* Mobile menu trigger */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    "lg:hidden",
                    isScrolled
                      ? "text-primary-text"
                      : "text-white hover:bg-white/10"
                  )}
                >
                  <Menu className="w-6 h-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[350px]">
                <div className="flex flex-col h-full">
                  {/* Mobile nav header */}
                  <div className="flex items-center justify-between pb-6 border-b">
                    <span className="font-bold text-lg">
                      <span className="text-construction-orange">GERARDO&apos;S</span>
                    </span>
                  </div>

                  {/* Mobile nav links */}
                  <nav className="flex flex-col gap-1 py-6">
                    {navLinks.map((link) => (
                      <SheetClose asChild key={link.key}>
                        <a
                          href={link.href}
                          className={cn(
                            "px-4 py-3 text-base font-medium rounded-lg transition-colors",
                            "text-secondary-text hover:text-primary-text hover:bg-gray-100",
                            activeSection === link.href.slice(1) &&
                              "text-construction-orange bg-construction-orange/5"
                          )}
                        >
                          {getNavLabel(link.key)}
                        </a>
                      </SheetClose>
                    ))}
                  </nav>

                  {/* Mobile nav footer */}
                  <div className="mt-auto pt-6 border-t space-y-4">
                    {/* Language toggle */}
                    <Button
                      variant="outline"
                      className="w-full justify-start"
                      onClick={toggleLanguage}
                    >
                      <Globe className="w-4 h-4 mr-2" />
                      {language === "en" ? "Español" : "English"}
                    </Button>

                    {/* Call CTA */}
                    <Button
                      asChild
                      className="w-full bg-construction-orange hover:bg-construction-orange/90 text-white"
                    >
                      <a href="tel:+13175550123">
                        <Phone className="w-4 h-4 mr-2" />
                        {t.nav.callNow}
                      </a>
                    </Button>

                    {/* Get Quote CTA */}
                    <SheetClose asChild>
                      <Button asChild variant="outline" className="w-full">
                        <a href="#contact">{t.nav.getQuote}</a>
                      </Button>
                    </SheetClose>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </motion.header>
  );
}
