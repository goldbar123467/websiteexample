"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useTranslation } from "@/hooks";
import { useLanguageStore } from "@/lib/store";
import { fadeInUp } from "@/lib/animations";

export function Footer() {
  const { t, language, setLanguage } = useTranslation();
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { href: "#hero", label: t.nav.home },
    { href: "#about", label: t.nav.about },
    { href: "#services", label: t.nav.services },
    { href: "#portfolio", label: t.nav.portfolio },
    { href: "#testimonials", label: t.nav.testimonials },
    { href: "#contact", label: t.nav.contact },
  ];

  const services = [
    "Vinyl Siding Installation",
    "Fiber Cement Siding",
    "Kitchen Remodeling",
    "Bathroom Renovation",
    "Home Additions",
    "Storm Damage Repair",
  ];

  return (
    <footer className="bg-deep-blue text-white">
      {/* Main footer content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-12"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-2">
              <span className="text-construction-orange">GERARDO&apos;S</span> CONSTRUCTION
            </h3>
            <p className="text-white/70 mb-6">
              {t.footer.tagline}
            </p>
            <Badge className="bg-construction-orange/20 text-construction-orange border-construction-orange/30 mb-4">
              {t.footer.seHablaEspanol}
            </Badge>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              <SocialLink href="#" icon={<Facebook className="w-5 h-5" />} label="Facebook" />
              <SocialLink href="#" icon={<Instagram className="w-5 h-5" />} label="Instagram" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">{t.footer.quickLinks}</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-4">{t.nav.services}</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">{t.footer.contactInfo}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-construction-orange flex-shrink-0 mt-0.5" />
                <div>
                  <a href="tel:+13175550123" className="hover:text-construction-orange transition-colors">
                    (317) 555-0123
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-construction-orange flex-shrink-0 mt-0.5" />
                <div>
                  <a href="mailto:info@gerardosconstruction.com" className="hover:text-construction-orange transition-colors text-sm">
                    info@gerardosconstruction.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-construction-orange flex-shrink-0 mt-0.5" />
                <span className="text-white/70">Indianapolis, IN & Surrounding Areas</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-construction-orange flex-shrink-0 mt-0.5" />
                <div className="text-white/70">
                  <p>{t.footer.hoursValue}</p>
                  <p>{t.footer.closed}</p>
                </div>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-white/60">
              <span>{t.footer.copyright.replace("{year}", currentYear.toString())}</span>
              <span className="hidden md:inline">•</span>
              <span>{t.footer.license}</span>
            </div>

            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLanguage(language === "en" ? "es" : "en")}
              className="text-white/70 hover:text-white hover:bg-white/10"
            >
              <Globe className="w-4 h-4 mr-2" />
              {language === "en" ? "Español" : "English"}
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative gradient */}
      <div className="h-1 bg-gradient-to-r from-construction-orange via-forest-green to-deep-blue" />
    </footer>
  );
}

function SocialLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-construction-orange transition-colors"
      aria-label={label}
    >
      {icon}
    </a>
  );
}
