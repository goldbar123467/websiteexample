"use client";

import { motion } from "framer-motion";
import { Phone, MessageSquare, Shield, Users, Award } from "lucide-react";
import { CyclingHeadline } from "@/components/effects/CyclingHeadline";
import { MagneticButton } from "@/components/effects/MagneticButton";
import { RippleCanvas } from "@/components/effects/RippleCanvas";
import { Badge } from "@/components/ui/badge";
import { useTranslation } from "@/hooks";
import { cn } from "@/lib/utils";
import { fadeInUp, staggerContainer, staggerItem, floatAnimation } from "@/lib/animations";

export function Hero() {
  const { t } = useTranslation();

  const badges = [
    { icon: Users, label: t.hero.badges.familyOwned },
    { icon: Shield, label: t.hero.badges.fullyInsured },
    { icon: Award, label: t.hero.badges.twoGenerations },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-deep-blue via-deep-blue/95 to-deep-blue/90" />

      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Ripple effect canvas */}
      <RippleCanvas color="#FF6B00" maxRipples={6} />

      {/* Floating elements */}
      <FloatingElements />

      {/* Main content */}
      <motion.div
        className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Badges */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-6 sm:mb-8"
          variants={staggerItem}
        >
          {badges.map((badge, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="bg-white/10 text-white border-white/20 backdrop-blur-sm px-3 py-1.5 text-xs sm:text-sm"
            >
              <badge.icon className="w-3 h-3 sm:w-4 sm:h-4 mr-1.5" />
              {badge.label}
            </Badge>
          ))}
        </motion.div>

        {/* Company name */}
        <motion.h2
          className="text-construction-orange font-bold text-lg sm:text-xl md:text-2xl mb-2 sm:mb-4 tracking-wide"
          variants={staggerItem}
        >
          GERARDO&apos;S CONSTRUCTION LLC
        </motion.h2>

        {/* Cycling headline */}
        <motion.div variants={staggerItem} className="mb-4 sm:mb-6">
          <CyclingHeadline
            prefix={t.hero.cyclingPrefix}
            phrases={[...t.hero.cyclingPhrases]}
            className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight"
          />
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="text-white/80 text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-6 sm:mb-8 px-4"
          variants={staggerItem}
        >
          {t.hero.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 sm:mb-12"
          variants={staggerItem}
        >
          <MagneticButton
            variant="primary"
            size="lg"
            href="#contact"
            className="w-full sm:w-auto min-w-[200px]"
          >
            <MessageSquare className="w-5 h-5 mr-2 inline-block" />
            {t.hero.cta.getQuote}
          </MagneticButton>

          <MagneticButton
            variant="outline"
            size="lg"
            href="tel:+13175550123"
            className="w-full sm:w-auto min-w-[200px]"
          >
            <Phone className="w-5 h-5 mr-2 inline-block" />
            {t.hero.cta.callNow}
          </MagneticButton>
        </motion.div>

        {/* Se Habla Español badge */}
        <motion.div variants={staggerItem}>
          <Badge
            variant="outline"
            className="bg-construction-orange/20 text-construction-orange border-construction-orange/40 px-4 py-2 text-sm font-medium"
          >
            {t.hero.cta.seHablaEspanol}
          </Badge>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <motion.div className="w-1.5 h-1.5 bg-white/60 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// Floating construction-themed elements
function FloatingElements() {
  const elements = [
    { icon: "◇", size: "text-4xl", position: "top-20 left-10", delay: 0 },
    { icon: "▢", size: "text-3xl", position: "top-32 right-16", delay: 0.5 },
    { icon: "△", size: "text-2xl", position: "bottom-40 left-20", delay: 1 },
    { icon: "○", size: "text-3xl", position: "bottom-32 right-24", delay: 1.5 },
    { icon: "◇", size: "text-2xl", position: "top-1/3 left-1/4", delay: 0.3 },
    { icon: "▢", size: "text-xl", position: "bottom-1/3 right-1/3", delay: 0.8 },
  ];

  return (
    <>
      {elements.map((el, index) => (
        <motion.div
          key={index}
          className={cn(
            "absolute text-white/5 pointer-events-none hidden md:block",
            el.size,
            el.position
          )}
          variants={floatAnimation}
          initial="initial"
          animate="animate"
          transition={{ delay: el.delay }}
        >
          {el.icon}
        </motion.div>
      ))}
    </>
  );
}
