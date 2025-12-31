"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, MapPin, Calendar, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BeforeAfterSlider } from "@/components/shared/BeforeAfterSlider";
import { PlaceholderImage } from "@/components/shared/PlaceholderImage";
import { useTranslation } from "@/hooks";
import { cn } from "@/lib/utils";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
} from "@/lib/animations";

type FilterType = "all" | "residential" | "commercial" | "siding";

interface Project {
  id: number;
  title: string;
  location: string;
  type: FilterType;
  category: string;
  description: string;
  hasBeforeAfter: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Complete Vinyl Siding Transformation",
    location: "Carmel, IN",
    type: "siding",
    category: "Vinyl Siding",
    description: "Full home re-siding with insulated vinyl. Complex angles and custom trim work.",
    hasBeforeAfter: true,
  },
  {
    id: 2,
    title: "Historic Home Siding Restoration",
    location: "Broad Ripple, IN",
    type: "residential",
    category: "Fiber Cement",
    description: "Carefully matched period-appropriate siding while adding modern insulation.",
    hasBeforeAfter: true,
  },
  {
    id: 3,
    title: "Commercial Building Facade",
    location: "Downtown Indianapolis",
    type: "commercial",
    category: "Metal Siding",
    description: "Modern metal siding installation for a 3-story commercial property.",
    hasBeforeAfter: false,
  },
  {
    id: 4,
    title: "Kitchen & Bath Remodel",
    location: "Fishers, IN",
    type: "residential",
    category: "Remodeling",
    description: "Complete kitchen and master bath renovation with custom cabinetry.",
    hasBeforeAfter: true,
  },
  {
    id: 5,
    title: "Storm Damage Repair",
    location: "Noblesville, IN",
    type: "siding",
    category: "Emergency Repair",
    description: "Rapid response siding repair after severe storm damage.",
    hasBeforeAfter: true,
  },
  {
    id: 6,
    title: "New Construction Home",
    location: "Westfield, IN",
    type: "residential",
    category: "New Build",
    description: "Complete siding package for new construction with multiple materials.",
    hasBeforeAfter: false,
  },
];

export function Portfolio() {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  const filters: { key: FilterType; label: string }[] = [
    { key: "all", label: t.portfolio.filters.all },
    { key: "residential", label: t.portfolio.filters.residential },
    { key: "commercial", label: t.portfolio.filters.commercial },
    { key: "siding", label: t.portfolio.filters.siding },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.type === activeFilter);

  return (
    <section id="portfolio" className="py-20 md:py-32 bg-primary-bg relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Badge className="mb-4 bg-construction-orange/10 text-construction-orange border-construction-orange/20">
            Our Work
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-text mb-4">
            {t.portfolio.title}
          </h2>
          <p className="text-lg text-secondary-text max-w-2xl mx-auto">
            Every project tells a story of trust, craftsmanship, and the values we bring
            from Jalisco to your doorstep. See the difference that generational expertise makes.
          </p>
        </motion.div>

        {/* Featured Before/After */}
        <motion.div
          className="mb-16"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <Badge className="mb-4">{t.portfolio.beforeAfter}</Badge>
              <h3 className="text-2xl md:text-3xl font-bold text-primary-text mb-4">
                See the Transformation
              </h3>
              <p className="text-secondary-text mb-6">
                Drag the slider to see how our work transforms homes. This Carmel residence
                went from aging, damaged siding to a beautiful, energy-efficient exterior
                that will protect the family for decades to come.
              </p>
              <div className="flex items-center gap-4 text-sm text-secondary-text">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>Carmel, IN</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>2024</span>
                </div>
              </div>
            </div>
            <BeforeAfterSlider
              beforeAlt="Before: Damaged siding"
              afterAlt="After: New vinyl siding"
              className="shadow-2xl"
            />
          </div>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-12"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {filters.map((filter) => (
            <Button
              key={filter.key}
              variant={activeFilter === filter.key ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(filter.key)}
              className={cn(
                activeFilter === filter.key
                  ? "bg-construction-orange hover:bg-construction-orange/90"
                  : ""
              )}
            >
              {filter.label}
            </Button>
          ))}
        </motion.div>

        {/* Project Grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={staggerItem}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View More CTA */}
        <motion.div
          className="text-center mt-12"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-secondary-text mb-4">
            These are just a few examples of our work across Indianapolis.
          </p>
          <Button variant="outline" size="lg">
            View Full Portfolio
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { t } = useTranslation();

  return (
    <Card className="group overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative">
        <PlaceholderImage
          alt={project.title}
          aspectRatio="video"
          className="transition-transform duration-300 group-hover:scale-105"
          label={project.category}
        />
        {project.hasBeforeAfter && (
          <div className="absolute top-3 left-3">
            <Badge className="bg-construction-orange text-white border-none">
              {t.portfolio.beforeAfter}
            </Badge>
          </div>
        )}
      </div>
      <CardContent className="p-5">
        <div className="flex items-center gap-2 text-xs text-secondary-text mb-2">
          <Badge variant="secondary" className="font-normal">
            {project.category}
          </Badge>
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {project.location}
          </span>
        </div>
        <h4 className="font-bold text-primary-text mb-2 group-hover:text-construction-orange transition-colors">
          {project.title}
        </h4>
        <p className="text-sm text-secondary-text line-clamp-2">
          {project.description}
        </p>
        <Button
          variant="ghost"
          size="sm"
          className="mt-3 p-0 h-auto text-construction-orange hover:text-construction-orange/80"
        >
          {t.portfolio.viewProject}
          <ExternalLink className="w-3 h-3 ml-1" />
        </Button>
      </CardContent>
    </Card>
  );
}
