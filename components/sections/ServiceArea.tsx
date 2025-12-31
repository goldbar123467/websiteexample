"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks";
import { fadeInUp, staggerContainer } from "@/lib/animations";

// Indianapolis area counties and cities
const serviceAreas = [
  {
    county: "Marion County",
    cities: ["Indianapolis", "Lawrence", "Beech Grove", "Speedway", "Southport"],
    primary: true,
  },
  {
    county: "Hamilton County",
    cities: ["Carmel", "Fishers", "Noblesville", "Westfield", "Zionsville"],
    primary: true,
  },
  {
    county: "Hendricks County",
    cities: ["Plainfield", "Avon", "Brownsburg", "Danville"],
    primary: true,
  },
  {
    county: "Johnson County",
    cities: ["Greenwood", "Franklin", "Bargersville", "Edinburgh"],
    primary: true,
  },
  {
    county: "Boone County",
    cities: ["Lebanon", "Zionsville", "Whitestown"],
    primary: false,
  },
  {
    county: "Hancock County",
    cities: ["Greenfield", "McCordsville", "New Palestine"],
    primary: false,
  },
  {
    county: "Morgan County",
    cities: ["Martinsville", "Mooresville"],
    primary: false,
  },
  {
    county: "Shelby County",
    cities: ["Shelbyville"],
    primary: false,
  },
];

// Map marker positions (relative percentages for the map SVG)
const mapMarkers = [
  { id: "indianapolis", name: "Indianapolis", x: 50, y: 50, primary: true },
  { id: "carmel", name: "Carmel", x: 52, y: 32, primary: true },
  { id: "fishers", name: "Fishers", x: 60, y: 35, primary: true },
  { id: "noblesville", name: "Noblesville", x: 62, y: 25, primary: false },
  { id: "greenwood", name: "Greenwood", x: 52, y: 68, primary: true },
  { id: "plainfield", name: "Plainfield", x: 32, y: 52, primary: true },
  { id: "avon", name: "Avon", x: 35, y: 45, primary: false },
  { id: "brownsburg", name: "Brownsburg", x: 30, y: 38, primary: false },
  { id: "westfield", name: "Westfield", x: 48, y: 25, primary: false },
  { id: "greenfield", name: "Greenfield", x: 72, y: 48, primary: false },
  { id: "franklin", name: "Franklin", x: 50, y: 82, primary: false },
  { id: "zionsville", name: "Zionsville", x: 42, y: 30, primary: false },
];

export function ServiceArea() {
  const { t } = useTranslation();
  const [hoveredMarker, setHoveredMarker] = useState<string | null>(null);

  return (
    <section id="service-area" className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-deep-blue/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-construction-orange/5 rounded-full translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Badge className="mb-4 bg-deep-blue/10 text-deep-blue border-deep-blue/20">
            {t.serviceArea.title}
          </Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-text mb-4">
            {t.serviceArea.subtitle}
          </h2>
          <p className="text-lg text-secondary-text max-w-2xl mx-auto">
            From the heart of Indianapolis to the surrounding suburbs, our family
            brings generations of craftsmanship to every neighborhood we serve.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Interactive Map */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Card className="overflow-hidden shadow-xl border-2 border-gray-100">
              <CardContent className="p-0">
                <div className="relative bg-gradient-to-br from-slate-100 to-slate-200 aspect-square">
                  {/* Map Background */}
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    {/* Service Radius Circles */}
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#1E3A5F"
                      strokeWidth="0.3"
                      strokeDasharray="2 1"
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 0.3 }}
                      transition={{ duration: 1, delay: 0.5 }}
                      viewport={{ once: true }}
                    />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="28"
                      fill="none"
                      stroke="#1E3A5F"
                      strokeWidth="0.3"
                      strokeDasharray="2 1"
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 0.4 }}
                      transition={{ duration: 1, delay: 0.3 }}
                      viewport={{ once: true }}
                    />
                    <motion.circle
                      cx="50"
                      cy="50"
                      r="15"
                      fill="#FF6B00"
                      fillOpacity="0.1"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ duration: 0.8 }}
                      viewport={{ once: true }}
                    />

                    {/* County-like shapes (simplified) */}
                    <motion.path
                      d="M30 25 L50 20 L70 25 L75 50 L70 75 L50 80 L30 75 L25 50 Z"
                      fill="#1E3A5F"
                      fillOpacity="0.05"
                      stroke="#1E3A5F"
                      strokeWidth="0.5"
                      strokeOpacity="0.2"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 1.5 }}
                      viewport={{ once: true }}
                    />

                    {/* Interstate lines */}
                    <motion.path
                      d="M50 10 L50 90"
                      stroke="#4A5568"
                      strokeWidth="0.8"
                      strokeOpacity="0.3"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      transition={{ duration: 1, delay: 0.2 }}
                      viewport={{ once: true }}
                    />
                    <motion.path
                      d="M10 50 L90 50"
                      stroke="#4A5568"
                      strokeWidth="0.8"
                      strokeOpacity="0.3"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      transition={{ duration: 1, delay: 0.2 }}
                      viewport={{ once: true }}
                    />
                    <motion.path
                      d="M20 20 L80 80"
                      stroke="#4A5568"
                      strokeWidth="0.5"
                      strokeOpacity="0.2"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      transition={{ duration: 1, delay: 0.4 }}
                      viewport={{ once: true }}
                    />

                    {/* Interstate labels */}
                    <text x="51" y="15" fontSize="3" fill="#4A5568" fontWeight="bold">
                      I-69
                    </text>
                    <text x="85" y="51" fontSize="3" fill="#4A5568" fontWeight="bold">
                      I-70
                    </text>
                    <text x="51" y="8" fontSize="3" fill="#4A5568" fontWeight="bold">
                      I-465
                    </text>
                  </svg>

                  {/* Map Markers */}
                  {mapMarkers.map((marker, index) => (
                    <motion.div
                      key={marker.id}
                      className="absolute"
                      style={{
                        left: `${marker.x}%`,
                        top: `${marker.y}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.5 + index * 0.05 }}
                      viewport={{ once: true }}
                      onMouseEnter={() => setHoveredMarker(marker.id)}
                      onMouseLeave={() => setHoveredMarker(null)}
                    >
                      {/* Pulse ring for primary locations */}
                      {marker.primary && (
                        <motion.div
                          className="absolute inset-0 rounded-full bg-construction-orange/30"
                          animate={{
                            scale: [1, 1.8, 1],
                            opacity: [0.5, 0, 0.5],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: index * 0.2,
                          }}
                          style={{ width: "100%", height: "100%" }}
                        />
                      )}

                      {/* Marker */}
                      <motion.div
                        className={`relative z-10 rounded-full flex items-center justify-center cursor-pointer
                          ${
                            marker.primary
                              ? "w-4 h-4 bg-construction-orange shadow-lg"
                              : "w-3 h-3 bg-deep-blue"
                          }
                        `}
                        whileHover={{ scale: 1.5 }}
                      >
                        {marker.id === "indianapolis" && (
                          <div className="w-2 h-2 bg-white rounded-full" />
                        )}
                      </motion.div>

                      {/* Tooltip */}
                      {hoveredMarker === marker.id && (
                        <motion.div
                          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-deep-blue text-white text-xs rounded whitespace-nowrap z-20"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          {marker.name}
                        </motion.div>
                      )}
                    </motion.div>
                  ))}

                  {/* Legend */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-md">
                    <div className="flex items-center gap-3 text-xs">
                      <div className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded-full bg-construction-orange" />
                        <span className="text-secondary-text">Primary Area</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-deep-blue" />
                        <span className="text-secondary-text">Extended</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Service Areas List */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="space-y-6">
              {/* Primary Counties */}
              <div>
                <h3 className="text-xl font-bold text-primary-text mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-construction-orange" />
                  Primary Service Areas
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {serviceAreas
                    .filter((area) => area.primary)
                    .map((area, index) => (
                      <motion.div key={area.county} variants={fadeInUp}>
                        <Card className="border-l-4 border-l-construction-orange hover:shadow-md transition-shadow">
                          <CardContent className="p-4">
                            <h4 className="font-semibold text-primary-text mb-2">
                              {area.county}
                            </h4>
                            <p className="text-sm text-secondary-text">
                              {area.cities.join(", ")}
                            </p>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                </div>
              </div>

              {/* Extended Service Areas */}
              <div>
                <h3 className="text-xl font-bold text-primary-text mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-deep-blue" />
                  Extended Service Areas
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {serviceAreas
                    .filter((area) => !area.primary)
                    .map((area) => (
                      <motion.div key={area.county} variants={fadeInUp}>
                        <Card className="border-l-4 border-l-deep-blue/50 hover:shadow-md transition-shadow">
                          <CardContent className="p-4">
                            <h4 className="font-semibold text-primary-text mb-2">
                              {area.county}
                            </h4>
                            <p className="text-sm text-secondary-text">
                              {area.cities.join(", ")}
                            </p>
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                </div>
              </div>

              {/* CTA */}
              <motion.div
                className="bg-gradient-to-r from-deep-blue to-deep-blue/90 rounded-xl p-6 text-white"
                variants={fadeInUp}
              >
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <p className="font-medium mb-1">{t.serviceArea.callToAction}</p>
                    <p className="text-white/70 text-sm">
                      We may still be able to help with your project
                    </p>
                  </div>
                  <Button
                    variant="secondary"
                    className="bg-white text-deep-blue hover:bg-white/90 whitespace-nowrap"
                    asChild
                  >
                    <a href="tel:+13175550123">
                      <Phone className="w-4 h-4 mr-2" />
                      (317) 555-0123
                    </a>
                  </Button>
                </div>
              </motion.div>

              {/* Service Stats */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-construction-orange">8</div>
                  <div className="text-sm text-secondary-text">Counties Served</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-deep-blue">50+</div>
                  <div className="text-sm text-secondary-text">Cities & Towns</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-forest-green">30mi</div>
                  <div className="text-sm text-secondary-text">Service Radius</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
