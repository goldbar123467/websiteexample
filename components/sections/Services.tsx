"use client";

import { motion } from "framer-motion";
import {
  Home,
  Hammer,
  PaintBucket,
  Layers,
  Building2,
  Wrench,
  DoorOpen,
  LayoutGrid,
  HardHat,
  Ruler,
  Shield,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PeelBackCard, GhostDiagrams } from "@/components/effects/PeelBackCard";
import { RevealedLayersCard } from "@/components/effects/RevealedLayersCard";
import { PlaceholderImage } from "@/components/shared/PlaceholderImage";
import { useTranslation } from "@/hooks";
import { cn } from "@/lib/utils";
import {
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  staggerContainer,
  staggerItem,
} from "@/lib/animations";

export function Services() {
  const { t } = useTranslation();

  const generalServices = [
    {
      icon: <Home className="w-6 h-6" />,
      title: t.services.generalContracting.items.newConstruction,
      description: "Building dreams from the ground up with the same care our family has shown for generations.",
      ghost: GhostDiagrams.house,
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      title: t.services.generalContracting.items.homeAdditions,
      description: "Expanding your space while maintaining the integrity of your home's original character.",
      ghost: GhostDiagrams.house,
    },
    {
      icon: <PaintBucket className="w-6 h-6" />,
      title: t.services.generalContracting.items.kitchenRemodeling,
      description: "Transforming the heart of your home where families gather and memories are made.",
      ghost: GhostDiagrams.kitchen,
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: t.services.generalContracting.items.bathroomRenovation,
      description: "Creating spaces of comfort and relaxation with attention to every detail.",
      ghost: GhostDiagrams.bathroom,
    },
    {
      icon: <LayoutGrid className="w-6 h-6" />,
      title: t.services.generalContracting.items.basementFinishing,
      description: "Unlocking hidden potential beneath your feet with expert craftsmanship.",
      ghost: GhostDiagrams.house,
    },
    {
      icon: <Hammer className="w-6 h-6" />,
      title: t.services.generalContracting.items.deckConstruction,
      description: "Extending your living space outdoors where families can enjoy together.",
      ghost: GhostDiagrams.deck,
    },
  ];

  const sidingServices = [
    {
      icon: <Layers className="w-5 h-5" />,
      title: t.services.siding.items.vinylExpert,
      highlight: true,
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: t.services.siding.items.insulatedVinyl,
    },
    {
      icon: <Ruler className="w-5 h-5" />,
      title: t.services.siding.items.fiberCement,
    },
    {
      icon: <HardHat className="w-5 h-5" />,
      title: t.services.siding.items.commercialSiding,
    },
    {
      icon: <Home className="w-5 h-5" />,
      title: t.services.siding.items.residentialSiding,
    },
    {
      icon: <Wrench className="w-5 h-5" />,
      title: t.services.siding.items.repair,
    },
  ];

  return (
    <section id="services" className="py-20 md:py-32 bg-primary-bg relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-deep-blue/5 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16 md:mb-20"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Badge className="mb-4 bg-deep-blue/10 text-deep-blue border-deep-blue/20">
            {t.services.subtitle}
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-text mb-6">
            {t.services.title}
          </h2>
          <p className="text-lg text-secondary-text max-w-3xl mx-auto">
            Every skill we bring to your project has been refined through generations.
            What our grandfathers learned in Jalisco, we perfect in Indianapolis—
            blending time-tested techniques with modern innovation.
          </p>
        </motion.div>

        {/* Siding Specialty Section - Featured */}
        <motion.div
          className="mb-20 md:mb-28"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Content */}
            <div className="order-2 lg:order-1">
              <div className="flex items-center gap-3 mb-4">
                <Badge className="bg-construction-orange text-white border-none">
                  {t.services.siding.specialty}
                </Badge>
                <div className="h-px flex-grow bg-gradient-to-r from-construction-orange/50 to-transparent" />
              </div>

              <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary-text mb-4">
                {t.services.siding.title}
              </h3>

              <p className="text-lg text-secondary-text mb-6 leading-relaxed">
                {t.services.siding.description}
              </p>

              <p className="text-secondary-text mb-8 leading-relaxed">
                Where others see a difficult installation, we see an opportunity to show
                what generational expertise really means. Our specialty in complex vinyl
                siding applications comes from decades of problem-solving passed down
                through our family—combined with the precision and pride that defines
                everything we do.
              </p>

              {/* Siding services list */}
              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {sidingServices.map((service, index) => (
                  <motion.div
                    key={index}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-lg transition-colors",
                      service.highlight
                        ? "bg-construction-orange/10 border border-construction-orange/20"
                        : "bg-gray-50 hover:bg-gray-100"
                    )}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div
                      className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center",
                        service.highlight
                          ? "bg-construction-orange text-white"
                          : "bg-deep-blue/10 text-deep-blue"
                      )}
                    >
                      {service.icon}
                    </div>
                    <span
                      className={cn(
                        "text-sm font-medium",
                        service.highlight
                          ? "text-construction-orange"
                          : "text-primary-text"
                      )}
                    >
                      {service.title}
                    </span>
                  </motion.div>
                ))}
              </div>

              <Button
                size="lg"
                className="bg-construction-orange hover:bg-construction-orange/90 text-white"
              >
                {t.services.siding.cta}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            {/* Image/Visual */}
            <motion.div
              className="order-1 lg:order-2"
              variants={fadeInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="relative space-y-6">
                <PlaceholderImage
                  alt="Expert siding installation"
                  aspectRatio="video"
                  className="rounded-2xl shadow-2xl"
                  label="Siding Installation Photo"
                />

                {/* X-Ray Layers Card */}
                <RevealedLayersCard
                  title="See Our Professional Installation"
                  description="Hover to reveal the layers of quality behind every installation"
                  className="shadow-xl"
                />

                {/* Floating badge */}
                <motion.div
                  className="absolute -top-4 -right-4 md:-top-6 md:-right-6 z-10"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  viewport={{ once: true }}
                >
                  <div className="bg-white rounded-xl shadow-xl p-4 md:p-6">
                    <div className="text-3xl md:text-4xl font-bold text-construction-orange">
                      #1
                    </div>
                    <div className="text-sm text-secondary-text">
                      Vinyl Siding<br />Experts in Indy
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* General Contracting Services Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="text-center mb-12" variants={staggerItem}>
            <h3 className="text-2xl md:text-3xl font-bold text-primary-text mb-4">
              {t.services.generalContracting.title}
            </h3>
            <p className="text-secondary-text max-w-2xl mx-auto">
              {t.services.generalContracting.description}
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {generalServices.map((service, index) => (
              <motion.div key={index} variants={staggerItem}>
                <PeelBackCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  ghostDiagram={service.ghost}
                  className="h-full"
                >
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-construction-orange hover:text-construction-orange/80 hover:bg-construction-orange/5 p-0"
                    >
                      Learn more
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </PeelBackCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-16 text-center"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Card className="bg-gradient-to-r from-deep-blue to-deep-blue/90 text-white border-none overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <h4 className="text-2xl md:text-3xl font-bold mb-4">
                Not sure what you need?
              </h4>
              <p className="text-white/80 mb-6 max-w-2xl mx-auto">
                Our family has been solving construction challenges for generations.
                Let&apos;s talk about your project—no obligation, just honest advice
                from people who care about doing it right.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-white text-deep-blue hover:bg-gray-100"
                >
                  Schedule Free Consultation
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10"
                >
                  Call (317) 555-0123
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
