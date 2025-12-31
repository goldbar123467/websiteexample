"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import {
  Grip,
  RotateCcw,
  Sparkles,
  ChevronRight,
  Home,
  Check,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks";
import { fadeInUp, staggerContainer } from "@/lib/animations";

// Siding materials with colors and patterns
const sidingMaterials = [
  {
    id: "vinyl-white",
    name: "Classic White Vinyl",
    category: "vinyl",
    color: "#F5F5F5",
    pattern: "horizontal",
    priceRange: "$5-8/sqft",
    description: "Clean, timeless look",
  },
  {
    id: "vinyl-gray",
    name: "Storm Gray Vinyl",
    category: "vinyl",
    color: "#6B7280",
    pattern: "horizontal",
    priceRange: "$5-8/sqft",
    description: "Modern and sophisticated",
  },
  {
    id: "vinyl-blue",
    name: "Colonial Blue Vinyl",
    category: "vinyl",
    color: "#1E3A5F",
    pattern: "horizontal",
    priceRange: "$6-9/sqft",
    description: "Bold and distinctive",
  },
  {
    id: "vinyl-sage",
    name: "Sage Green Vinyl",
    category: "vinyl",
    color: "#7C9A6E",
    pattern: "horizontal",
    priceRange: "$6-9/sqft",
    description: "Natural and calming",
  },
  {
    id: "fiber-cement-tan",
    name: "Desert Sand Fiber Cement",
    category: "fiber_cement",
    color: "#D2B48C",
    pattern: "horizontal",
    priceRange: "$10-14/sqft",
    description: "Premium durability",
  },
  {
    id: "fiber-cement-charcoal",
    name: "Charcoal Fiber Cement",
    category: "fiber_cement",
    color: "#36454F",
    pattern: "horizontal",
    priceRange: "$10-14/sqft",
    description: "Elegant and durable",
  },
  {
    id: "wood-cedar",
    name: "Natural Cedar",
    category: "wood",
    color: "#A0522D",
    pattern: "shake",
    priceRange: "$8-12/sqft",
    description: "Authentic wood beauty",
  },
  {
    id: "metal-silver",
    name: "Metallic Silver",
    category: "metal",
    color: "#C0C0C0",
    pattern: "vertical",
    priceRange: "$12-18/sqft",
    description: "Industrial chic",
  },
];

// House zones for applying siding
const houseZones = [
  { id: "main", name: "Main Body", x: 10, y: 25, width: 80, height: 50 },
  { id: "gable", name: "Gable", x: 25, y: 5, width: 50, height: 22 },
];

export function SidingConfigurator() {
  const { t } = useTranslation();
  const [selectedMaterial, setSelectedMaterial] = useState<string | null>(null);
  const [appliedMaterials, setAppliedMaterials] = useState<Record<string, string>>({
    main: "vinyl-white",
    gable: "vinyl-white",
  });
  const [draggedMaterial, setDraggedMaterial] = useState<string | null>(null);
  const [activeZone, setActiveZone] = useState<string | null>(null);
  const houseRef = useRef<HTMLDivElement>(null);

  const getMaterialById = (id: string) => sidingMaterials.find((m) => m.id === id);

  const handleDragEnd = (materialId: string, info: any) => {
    if (houseRef.current) {
      const rect = houseRef.current.getBoundingClientRect();
      const x = info.point.x - rect.left;
      const y = info.point.y - rect.top;

      // Check which zone was dropped on
      for (const zone of houseZones) {
        const zoneLeft = (zone.x / 100) * rect.width;
        const zoneTop = (zone.y / 100) * rect.height;
        const zoneRight = zoneLeft + (zone.width / 100) * rect.width;
        const zoneBottom = zoneTop + (zone.height / 100) * rect.height;

        if (x >= zoneLeft && x <= zoneRight && y >= zoneTop && y <= zoneBottom) {
          setAppliedMaterials((prev) => ({ ...prev, [zone.id]: materialId }));
          break;
        }
      }
    }
    setDraggedMaterial(null);
    setActiveZone(null);
  };

  const resetConfigurator = () => {
    setAppliedMaterials({ main: "vinyl-white", gable: "vinyl-white" });
    setSelectedMaterial(null);
  };

  const getEstimate = () => {
    const mainMaterial = getMaterialById(appliedMaterials.main);
    const gableMaterial = getMaterialById(appliedMaterials.gable);

    if (!mainMaterial || !gableMaterial) return "$15,000 - $25,000";

    const mainPriceAvg =
      mainMaterial.category === "vinyl"
        ? 6.5
        : mainMaterial.category === "fiber_cement"
        ? 12
        : mainMaterial.category === "wood"
        ? 10
        : 15;

    const estimate = mainPriceAvg * 2000; // Assume 2000 sqft
    return `$${(estimate * 0.8).toLocaleString()} - $${(estimate * 1.2).toLocaleString()}`;
  };

  return (
    <section
      id="configurator"
      className="py-20 md:py-32 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-construction-orange/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Badge className="mb-4 bg-construction-orange/10 text-construction-orange border-construction-orange/20">
            <Sparkles className="w-3 h-3 mr-1" />
            Interactive Tool
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-text mb-4">
            {t.configurator.title}
          </h2>
          <p className="text-lg text-secondary-text max-w-2xl mx-auto">
            {t.configurator.subtitle}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Material Palette */}
          <motion.div
            className="lg:col-span-1 order-2 lg:order-1"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Card className="sticky top-24 shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <Grip className="w-5 h-5 text-construction-orange" />
                  {t.configurator.materials}
                </h3>
                <p className="text-sm text-secondary-text mb-4">
                  {t.configurator.instructions}
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {sidingMaterials.map((material) => (
                    <DraggableSwatch
                      key={material.id}
                      material={material}
                      onDragStart={() => setDraggedMaterial(material.id)}
                      onDragEnd={(info) => handleDragEnd(material.id, info)}
                      isSelected={selectedMaterial === material.id}
                      onClick={() => setSelectedMaterial(material.id)}
                    />
                  ))}
                </div>

                {/* Material Info */}
                {selectedMaterial && (
                  <motion.div
                    className="mt-4 p-3 bg-slate-50 rounded-lg"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <p className="font-medium text-sm">
                      {getMaterialById(selectedMaterial)?.name}
                    </p>
                    <p className="text-xs text-secondary-text">
                      {getMaterialById(selectedMaterial)?.description}
                    </p>
                    <p className="text-xs text-construction-orange font-medium mt-1">
                      {getMaterialById(selectedMaterial)?.priceRange}
                    </p>
                  </motion.div>
                )}

                {/* Reset Button */}
                <Button
                  variant="outline"
                  className="w-full mt-4"
                  onClick={resetConfigurator}
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  {t.configurator.reset}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* House Preview */}
          <motion.div
            className="lg:col-span-2 order-1 lg:order-2"
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Card className="shadow-xl overflow-hidden">
              <CardContent className="p-0">
                {/* House Visualization */}
                <div
                  ref={houseRef}
                  className="relative aspect-[4/3] bg-gradient-to-b from-sky-200 via-sky-100 to-green-100 overflow-hidden"
                >
                  {/* Sun */}
                  <div className="absolute top-8 right-12 w-16 h-16 bg-yellow-300 rounded-full blur-sm opacity-80" />

                  {/* Clouds */}
                  <div className="absolute top-6 left-16 w-24 h-8 bg-white rounded-full opacity-60" />
                  <div className="absolute top-10 left-24 w-16 h-6 bg-white rounded-full opacity-40" />

                  {/* Ground */}
                  <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-green-600 to-green-500" />

                  {/* House SVG */}
                  <svg
                    viewBox="0 0 100 100"
                    className="absolute inset-0 w-full h-full"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    {/* Main house body */}
                    <motion.rect
                      x="10"
                      y="25"
                      width="80"
                      height="50"
                      fill={getMaterialById(appliedMaterials.main)?.color || "#F5F5F5"}
                      stroke="#333"
                      strokeWidth="0.5"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      key={appliedMaterials.main}
                    />

                    {/* Siding lines for main body */}
                    {[...Array(10)].map((_, i) => (
                      <line
                        key={`main-line-${i}`}
                        x1="10"
                        y1={30 + i * 4.5}
                        x2="90"
                        y2={30 + i * 4.5}
                        stroke="#00000010"
                        strokeWidth="0.3"
                      />
                    ))}

                    {/* Roof */}
                    <polygon
                      points="50,2 5,28 95,28"
                      fill="#4A3728"
                      stroke="#333"
                      strokeWidth="0.5"
                    />
                    <polygon
                      points="50,2 5,28 5,30 50,5 95,30 95,28"
                      fill="#5D4A3A"
                    />

                    {/* Gable siding */}
                    <motion.polygon
                      points="50,5 25,27 75,27"
                      fill={getMaterialById(appliedMaterials.gable)?.color || "#F5F5F5"}
                      stroke="#333"
                      strokeWidth="0.3"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      key={appliedMaterials.gable}
                    />

                    {/* Windows */}
                    <rect x="18" y="35" width="15" height="18" fill="#87CEEB" stroke="#333" strokeWidth="0.5" />
                    <line x1="25.5" y1="35" x2="25.5" y2="53" stroke="#333" strokeWidth="0.3" />
                    <line x1="18" y1="44" x2="33" y2="44" stroke="#333" strokeWidth="0.3" />

                    <rect x="67" y="35" width="15" height="18" fill="#87CEEB" stroke="#333" strokeWidth="0.5" />
                    <line x1="74.5" y1="35" x2="74.5" y2="53" stroke="#333" strokeWidth="0.3" />
                    <line x1="67" y1="44" x2="82" y2="44" stroke="#333" strokeWidth="0.3" />

                    {/* Door */}
                    <rect x="42" y="45" width="16" height="30" fill="#5D4A3A" stroke="#333" strokeWidth="0.5" />
                    <circle cx="55" cy="60" r="1" fill="#D4AF37" />

                    {/* Gable window */}
                    <circle cx="50" cy="17" r="4" fill="#87CEEB" stroke="#333" strokeWidth="0.3" />
                    <line x1="50" y1="13" x2="50" y2="21" stroke="#333" strokeWidth="0.2" />
                    <line x1="46" y1="17" x2="54" y2="17" stroke="#333" strokeWidth="0.2" />

                    {/* Chimney */}
                    <rect x="70" y="8" width="8" height="15" fill="#8B4513" stroke="#333" strokeWidth="0.3" />
                  </svg>

                  {/* Drop zones indicators */}
                  {draggedMaterial && (
                    <>
                      {houseZones.map((zone) => (
                        <motion.div
                          key={zone.id}
                          className={`absolute border-2 border-dashed rounded transition-colors ${
                            activeZone === zone.id
                              ? "border-construction-orange bg-construction-orange/20"
                              : "border-white/50 bg-white/10"
                          }`}
                          style={{
                            left: `${zone.x}%`,
                            top: `${zone.y}%`,
                            width: `${zone.width}%`,
                            height: `${zone.height}%`,
                          }}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                        >
                          <span className="absolute inset-0 flex items-center justify-center text-white text-sm font-medium drop-shadow-lg">
                            Drop here: {zone.name}
                          </span>
                        </motion.div>
                      ))}
                    </>
                  )}

                  {/* Drag hint */}
                  {!draggedMaterial && (
                    <div className="absolute bottom-20 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                      <p className="text-sm text-secondary-text flex items-center gap-2">
                        <Grip className="w-4 h-4" />
                        Drag siding materials onto the house
                      </p>
                    </div>
                  )}
                </div>

                {/* Applied Materials Summary */}
                <div className="p-6 bg-white border-t">
                  <div className="flex flex-wrap gap-4 items-center justify-between">
                    <div className="flex gap-4">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-6 h-6 rounded border"
                          style={{ backgroundColor: getMaterialById(appliedMaterials.main)?.color }}
                        />
                        <span className="text-sm">
                          <span className="text-secondary-text">Main: </span>
                          <span className="font-medium">
                            {getMaterialById(appliedMaterials.main)?.name}
                          </span>
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div
                          className="w-6 h-6 rounded border"
                          style={{ backgroundColor: getMaterialById(appliedMaterials.gable)?.color }}
                        />
                        <span className="text-sm">
                          <span className="text-secondary-text">Gable: </span>
                          <span className="font-medium">
                            {getMaterialById(appliedMaterials.gable)?.name}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Estimate Card */}
            <motion.div
              className="mt-6"
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <Card className="bg-gradient-to-r from-deep-blue to-deep-blue/90 text-white shadow-xl">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <p className="text-white/70 text-sm">{t.configurator.estimate}</p>
                      <p className="text-3xl font-bold">{getEstimate()}</p>
                      <p className="text-white/60 text-xs mt-1">
                        Based on 2,000 sq ft home
                      </p>
                    </div>
                    <Button
                      className="bg-construction-orange hover:bg-construction-orange/90 text-white"
                      size="lg"
                    >
                      {t.configurator.getQuote}
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Draggable swatch component
function DraggableSwatch({
  material,
  onDragStart,
  onDragEnd,
  isSelected,
  onClick,
}: {
  material: (typeof sidingMaterials)[0];
  onDragStart: () => void;
  onDragEnd: (info: any) => void;
  isSelected: boolean;
  onClick: () => void;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useTransform([x, y], ([latestX, latestY]) => {
    const distance = Math.sqrt((latestX as number) ** 2 + (latestY as number) ** 2);
    return 1 + Math.min(distance / 500, 0.1);
  });

  return (
    <motion.div
      className={`relative cursor-grab active:cursor-grabbing rounded-lg overflow-hidden border-2 transition-colors ${
        isSelected ? "border-construction-orange ring-2 ring-construction-orange/30" : "border-gray-200 hover:border-gray-300"
      }`}
      drag
      dragSnapToOrigin
      dragElastic={0.1}
      dragMomentum={false}
      style={{ x, y, scale }}
      onDragStart={onDragStart}
      onDragEnd={(_, info) => {
        onDragEnd(info);
        animate(x, 0, { type: "spring", stiffness: 500, damping: 30 });
        animate(y, 0, { type: "spring", stiffness: 500, damping: 30 });
      }}
      whileHover={{ scale: 1.02 }}
      whileDrag={{
        scale: 1.1,
        zIndex: 50,
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2)",
      }}
      onClick={onClick}
    >
      {/* Color preview */}
      <div
        className="h-16 relative"
        style={{ backgroundColor: material.color }}
      >
        {/* Pattern overlay */}
        {material.pattern === "horizontal" && (
          <div className="absolute inset-0 flex flex-col justify-evenly opacity-20">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-px bg-black" />
            ))}
          </div>
        )}
        {material.pattern === "shake" && (
          <div className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 8px, rgba(0,0,0,0.1) 8px, rgba(0,0,0,0.1) 9px)",
            }}
          />
        )}

        {/* Drag indicator */}
        <div className="absolute top-1 right-1 bg-white/80 rounded p-0.5">
          <Grip className="w-3 h-3 text-gray-500" />
        </div>

        {/* Selected indicator */}
        {isSelected && (
          <div className="absolute top-1 left-1 bg-construction-orange rounded-full p-0.5">
            <Check className="w-3 h-3 text-white" />
          </div>
        )}
      </div>

      {/* Label */}
      <div className="p-2 bg-white">
        <p className="text-xs font-medium truncate">{material.name}</p>
        <p className="text-xs text-construction-orange">{material.priceRange}</p>
      </div>
    </motion.div>
  );
}
