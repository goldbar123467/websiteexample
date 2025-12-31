"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface PeelBackCardProps {
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
  title: string;
  description: string;
  ghostDiagram?: React.ReactNode;
}

export function PeelBackCard({
  children,
  className,
  icon,
  title,
  description,
  ghostDiagram,
}: PeelBackCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 20 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <div
      className={cn("perspective-1000", className)}
      style={{ perspective: "1000px" }}
    >
      <motion.div
        ref={cardRef}
        className="relative bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer h-full"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        whileHover={{
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)",
        }}
      >
        {/* Ghost diagram layer (back) */}
        {ghostDiagram && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center text-gray-100 pointer-events-none"
            style={{
              transform: "translateZ(-30px)",
              transformStyle: "preserve-3d",
            }}
            animate={{
              opacity: isHovered ? 0.15 : 0,
              scale: isHovered ? 1.1 : 1,
            }}
            transition={{ duration: 0.3 }}
          >
            {ghostDiagram}
          </motion.div>
        )}

        {/* Card content */}
        <div className="relative p-6 h-full flex flex-col" style={{ transformStyle: "preserve-3d" }}>
          {/* Icon layer (front-most) */}
          <motion.div
            className="mb-4"
            style={{ transformStyle: "preserve-3d" }}
            animate={{
              z: isHovered ? 40 : 0,
              scale: isHovered ? 1.1 : 1,
            }}
            transition={{ duration: 0.3 }}
          >
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-construction-orange to-construction-orange/80 flex items-center justify-center text-white shadow-lg">
              {icon}
            </div>
          </motion.div>

          {/* Title layer (middle) */}
          <motion.h3
            className="text-xl font-bold text-primary-text mb-2"
            style={{ transformStyle: "preserve-3d" }}
            animate={{
              z: isHovered ? 25 : 0,
            }}
            transition={{ duration: 0.3 }}
          >
            {title}
          </motion.h3>

          {/* Description layer (back) */}
          <motion.p
            className="text-secondary-text text-sm flex-grow"
            style={{ transformStyle: "preserve-3d" }}
            animate={{
              z: isHovered ? 10 : 0,
            }}
            transition={{ duration: 0.3 }}
          >
            {description}
          </motion.p>

          {/* Extra content */}
          {children}
        </div>

        {/* Hover gradient overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-construction-orange/0 to-construction-orange/5 pointer-events-none"
          animate={{
            opacity: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Shine effect */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.2) 45%, transparent 50%)",
            backgroundSize: "200% 200%",
          }}
          animate={{
            backgroundPosition: isHovered ? "100% 100%" : "0% 0%",
          }}
          transition={{ duration: 0.6 }}
        />
      </motion.div>
    </div>
  );
}

// Ghost diagram SVGs for different service types
export const GhostDiagrams = {
  kitchen: (
    <svg viewBox="0 0 100 100" className="w-32 h-32" stroke="currentColor" fill="none" strokeWidth="0.5">
      <rect x="10" y="20" width="80" height="60" rx="2" />
      <rect x="15" y="25" width="20" height="15" rx="1" />
      <rect x="40" y="25" width="20" height="15" rx="1" />
      <rect x="65" y="25" width="20" height="15" rx="1" />
      <line x1="10" y1="50" x2="90" y2="50" />
      <rect x="15" y="55" width="30" height="20" rx="1" />
      <circle cx="70" cy="65" r="8" />
    </svg>
  ),
  bathroom: (
    <svg viewBox="0 0 100 100" className="w-32 h-32" stroke="currentColor" fill="none" strokeWidth="0.5">
      <rect x="10" y="50" width="35" height="30" rx="2" />
      <ellipse cx="65" cy="70" rx="20" ry="10" />
      <rect x="55" y="20" width="25" height="35" rx="2" />
      <circle cx="27" cy="35" r="10" />
    </svg>
  ),
  house: (
    <svg viewBox="0 0 100 100" className="w-32 h-32" stroke="currentColor" fill="none" strokeWidth="0.5">
      <polygon points="50,10 90,40 90,90 10,90 10,40" />
      <rect x="35" y="55" width="20" height="35" />
      <rect x="60" y="50" width="15" height="15" />
      <rect x="20" y="50" width="15" height="15" />
    </svg>
  ),
  roof: (
    <svg viewBox="0 0 100 100" className="w-32 h-32" stroke="currentColor" fill="none" strokeWidth="0.5">
      <polygon points="50,15 95,50 5,50" />
      <line x1="50" y1="15" x2="50" y2="50" />
      <line x1="25" y1="32" x2="25" y2="50" />
      <line x1="75" y1="32" x2="75" y2="50" />
      <rect x="5" y="50" width="90" height="10" />
    </svg>
  ),
  siding: (
    <svg viewBox="0 0 100 100" className="w-32 h-32" stroke="currentColor" fill="none" strokeWidth="0.5">
      <rect x="10" y="10" width="80" height="80" rx="2" />
      {[20, 32, 44, 56, 68, 80].map((y, i) => (
        <line key={i} x1="10" y1={y} x2="90" y2={y} />
      ))}
    </svg>
  ),
  deck: (
    <svg viewBox="0 0 100 100" className="w-32 h-32" stroke="currentColor" fill="none" strokeWidth="0.5">
      <rect x="5" y="40" width="90" height="50" />
      {[15, 30, 45, 60, 75].map((x, i) => (
        <line key={i} x1={x} y1="40" x2={x} y2="90" />
      ))}
      <rect x="70" y="20" width="20" height="20" />
      <line x1="5" y1="45" x2="90" y2="45" />
    </svg>
  ),
};
