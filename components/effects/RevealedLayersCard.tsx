"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface Layer {
  name: string;
  color: string;
  depth: number;
}

const sidingLayers: Layer[] = [
  { name: "Vinyl Siding", color: "#D1D5DB", depth: 0 },
  { name: "Foam Backing", color: "#FCD34D", depth: 1 },
  { name: "House Wrap", color: "#93C5FD", depth: 2 },
  { name: "OSB Sheathing", color: "#D2B48C", depth: 3 },
  { name: "Wall Studs", color: "#A3A3A3", depth: 4 },
  { name: "Insulation", color: "#FDA4AF", depth: 5 },
  { name: "Drywall", color: "#F5F5F5", depth: 6 },
];

interface RevealedLayersCardProps {
  title?: string;
  description?: string;
  className?: string;
}

export function RevealedLayersCard({
  title = "Professional Installation",
  description = "See what's behind our expert siding work",
  className = "",
}: RevealedLayersCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 300, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    mouseX.set(x);
    mouseY.set(y);
  };

  return (
    <Card
      ref={cardRef}
      className={`relative overflow-hidden cursor-crosshair ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <CardContent className="p-0">
        <div className="relative h-72 md:h-80">
          {/* Finished Surface Layer - Beautiful siding image */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-300"
            style={{
              backgroundImage: `
                repeating-linear-gradient(
                  0deg,
                  transparent,
                  transparent 24px,
                  rgba(0,0,0,0.03) 24px,
                  rgba(0,0,0,0.03) 25px
                )
              `,
            }}
          >
            {/* Siding horizontal lines */}
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-400/30 to-transparent"
                style={{ top: `${(i + 1) * 8}%` }}
              />
            ))}

            {/* Surface label */}
            <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-md shadow-sm">
              <p className="text-xs font-medium text-gray-700">Premium Vinyl Siding</p>
            </div>
          </div>

          {/* Revealed Cross-Section Layer */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              maskImage: isHovering
                ? `radial-gradient(circle 80px at ${springX.get()}px ${springY.get()}px, black 30%, transparent 100%)`
                : "none",
              WebkitMaskImage: isHovering
                ? `radial-gradient(circle 80px at ${springX.get()}px ${springY.get()}px, black 30%, transparent 100%)`
                : "none",
            }}
          >
            {/* Blueprint-style background */}
            <div className="absolute inset-0 bg-[#1a365d]">
              {/* Grid pattern */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                  `,
                  backgroundSize: "20px 20px",
                }}
              />

              {/* Layer visualization */}
              <div className="absolute inset-4 flex flex-col justify-between">
                {sidingLayers.map((layer, index) => (
                  <div
                    key={layer.name}
                    className="flex items-center gap-3"
                    style={{ paddingLeft: `${layer.depth * 8}px` }}
                  >
                    <div
                      className="w-full h-5 rounded-sm opacity-90 relative overflow-hidden"
                      style={{ backgroundColor: layer.color }}
                    >
                      {/* Texture pattern */}
                      {layer.name === "Wall Studs" && (
                        <div className="absolute inset-0 flex justify-between px-4">
                          {[...Array(5)].map((_, i) => (
                            <div key={i} className="w-3 h-full bg-[#8B7355]" />
                          ))}
                        </div>
                      )}
                      {layer.name === "Insulation" && (
                        <div
                          className="absolute inset-0"
                          style={{
                            backgroundImage:
                              "repeating-linear-gradient(45deg, transparent, transparent 3px, rgba(255,255,255,0.3) 3px, rgba(255,255,255,0.3) 6px)",
                          }}
                        />
                      )}
                    </div>
                    <span className="text-white text-xs font-mono whitespace-nowrap min-w-[100px]">
                      {layer.name}
                    </span>
                  </div>
                ))}
              </div>

              {/* Depth indicator */}
              <div className="absolute right-4 top-4 bottom-4 w-1 bg-white/20 rounded">
                <motion.div
                  className="absolute left-0 right-0 bg-construction-orange rounded"
                  style={{ top: 0, height: "100%" }}
                  animate={{ scaleY: [0, 1] }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
            </div>
          </motion.div>

          {/* Glow effect at cursor */}
          {isHovering && (
            <motion.div
              className="absolute w-40 h-40 pointer-events-none"
              style={{
                left: springX,
                top: springY,
                x: "-50%",
                y: "-50%",
                background:
                  "radial-gradient(circle, rgba(255,107,0,0.15) 0%, transparent 70%)",
              }}
            />
          )}

          {/* Hover hint */}
          {!isHovering && (
            <motion.div
              className="absolute top-4 right-4 flex items-center gap-2 bg-deep-blue/90 text-white px-3 py-1.5 rounded-full text-xs"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Eye className="w-3 h-3" />
              Hover to reveal layers
            </motion.div>
          )}
        </div>

        {/* Card footer */}
        <div className="p-4 bg-white border-t">
          <h3 className="font-semibold text-primary-text">{title}</h3>
          <p className="text-sm text-secondary-text mt-1">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}
