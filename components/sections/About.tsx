"use client";

import { motion } from "framer-motion";
import { MapPin, Heart, Hammer, Users, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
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

export function About() {
  const { t } = useTranslation();

  const values = [
    {
      spanish: t.about.values.trabajoHonesto.spanish,
      english: t.about.values.trabajoHonesto.english,
      description: t.about.values.trabajoHonesto.description,
      icon: Hammer,
    },
    {
      spanish: t.about.values.palabraDeHonor.spanish,
      english: t.about.values.palabraDeHonor.english,
      description: t.about.values.palabraDeHonor.description,
      icon: Heart,
    },
    {
      spanish: t.about.values.orgulloEnElOficio.spanish,
      english: t.about.values.orgulloEnElOficio.english,
      description: t.about.values.orgulloEnElOficio.description,
      icon: Hammer,
    },
    {
      spanish: t.about.values.familiaPrimero.spanish,
      english: t.about.values.familiaPrimero.english,
      description: t.about.values.familiaPrimero.description,
      icon: Users,
    },
  ];

  const stats = [
    { value: 25, suffix: "+", label: t.about.stats.yearsExperience },
    { value: 500, suffix: "+", label: t.about.stats.projectsCompleted },
    { value: 100, suffix: "%", label: t.about.stats.satisfiedCustomers },
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-secondary-bg relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-construction-orange/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-deep-blue/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16 md:mb-24"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Badge className="mb-4 bg-construction-orange/10 text-construction-orange border-construction-orange/20">
            {t.about.subtitle}
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-text mb-4">
            {t.about.title}
          </h2>
        </motion.div>

        {/* Origin Story - The Journey */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20 md:mb-32">
          {/* Story Content */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            {/* Journey Map Visual */}
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-red-accent/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-red-accent" />
                </div>
                <div>
                  <p className="font-bold text-primary-text">Jalisco, México</p>
                  <p className="text-sm text-secondary-text">Where it began</p>
                </div>
              </div>
              <div className="flex-1 h-0.5 bg-gradient-to-r from-red-accent via-construction-orange to-deep-blue" />
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-deep-blue/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-deep-blue" />
                </div>
                <div>
                  <p className="font-bold text-primary-text">Indianapolis, IN</p>
                  <p className="text-sm text-secondary-text">Where we thrive</p>
                </div>
              </div>
            </div>

            {/* The Story */}
            <div className="space-y-6">
              <p className="text-lg text-secondary-text leading-relaxed">
                {t.about.story.intro}
              </p>
              <p className="text-lg text-secondary-text leading-relaxed">
                {t.about.story.bridge}
              </p>
              <p className="text-lg text-primary-text font-medium leading-relaxed">
                {t.about.story.legacy}
              </p>
            </div>

            {/* Generational Timeline */}
            <div className="mt-10 space-y-4">
              <TimelineItem
                generation="Generation 1"
                location="Jalisco"
                description="Learned discipline, craftsmanship, and integrity through traditional construction methods"
                color="red-accent"
              />
              <TimelineItem
                generation="Generation 2"
                location="The Bridge"
                description="Combined old-world values with American opportunity and modern techniques"
                color="construction-orange"
              />
              <TimelineItem
                generation="Generation 3"
                location="Indianapolis"
                description="Now carries the legacy forward, applying timeless principles to contemporary construction"
                color="deep-blue"
                isLast
              />
            </div>
          </motion.div>

          {/* Family Photo Grid */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <div className="grid grid-cols-2 gap-4">
              {/* Main large photo */}
              <div className="col-span-2">
                <PlaceholderImage
                  alt="The Gerardo family team"
                  aspectRatio="video"
                  className="rounded-2xl shadow-xl"
                  label="Family Team Photo"
                />
              </div>
              {/* Smaller photos */}
              <PlaceholderImage
                alt="Working in Jalisco"
                aspectRatio="square"
                className="rounded-xl shadow-lg"
                label="Jalisco Roots"
              />
              <PlaceholderImage
                alt="Modern Indianapolis project"
                aspectRatio="square"
                className="rounded-xl shadow-lg"
                label="Indianapolis Today"
              />
            </div>
            {/* Photo caption */}
            <p className="text-center text-sm text-secondary-text mt-4 italic">
              Two generations, one mission: building with honesty and pride
            </p>
          </motion.div>
        </div>

        {/* Core Values Section */}
        <motion.div
          className="mb-20 md:mb-32"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h3
            className="text-2xl md:text-3xl font-bold text-center text-primary-text mb-12"
            variants={staggerItem}
          >
            {t.about.values.title}
          </motion.h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div key={index} variants={staggerItem}>
                <ValueCard
                  spanish={value.spanish}
                  english={value.english}
                  description={value.description}
                  icon={value.icon}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quote Block */}
        <motion.div
          className="mb-20 md:mb-32"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Card className="bg-deep-blue text-white border-none overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-construction-orange/20 to-transparent" />
            <CardContent className="p-8 md:p-12 lg:p-16 relative z-10">
              <Quote className="w-12 h-12 text-construction-orange mb-6 opacity-50" />
              <blockquote className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight mb-6">
                &ldquo;{t.about.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10" />
                <div>
                  <p className="font-semibold">The Gerardo Family</p>
                  <p className="text-white/70 text-sm">Two Generations Strong</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="grid grid-cols-3 gap-8 md:gap-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div key={index} variants={staggerItem}>
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// Timeline Item Component
function TimelineItem({
  generation,
  location,
  description,
  color,
  isLast = false,
}: {
  generation: string;
  location: string;
  description: string;
  color: string;
  isLast?: boolean;
}) {
  const colorClasses: Record<string, string> = {
    "red-accent": "bg-red-accent",
    "construction-orange": "bg-construction-orange",
    "deep-blue": "bg-deep-blue",
  };

  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className={cn("w-4 h-4 rounded-full", colorClasses[color])} />
        {!isLast && <div className="w-0.5 h-full bg-gray-200 mt-2" />}
      </div>
      <div className="pb-6">
        <p className="font-bold text-primary-text">
          {generation}{" "}
          <span className="font-normal text-secondary-text">• {location}</span>
        </p>
        <p className="text-sm text-secondary-text mt-1">{description}</p>
      </div>
    </div>
  );
}

// Value Card Component
function ValueCard({
  spanish,
  english,
  description,
  icon: Icon,
}: {
  spanish: string;
  english: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <Card className="h-full bg-white hover:shadow-lg transition-shadow duration-300 border-t-4 border-t-construction-orange">
      <CardContent className="p-6">
        <div className="w-12 h-12 rounded-full bg-construction-orange/10 flex items-center justify-center mb-4">
          <Icon className="w-6 h-6 text-construction-orange" />
        </div>
        <h4 className="text-xl font-bold text-primary-text mb-1">{spanish}</h4>
        <p className="text-sm text-construction-orange font-medium mb-3">
          {english}
        </p>
        <p className="text-secondary-text text-sm">{description}</p>
      </CardContent>
    </Card>
  );
}
