"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "default" | "lg" | "sm";
  magneticStrength?: number;
  magneticRadius?: number;
}

export function MagneticButton({
  children,
  className,
  onClick,
  href,
  variant = "primary",
  size = "default",
  magneticStrength = 0.15,
  magneticRadius = 150,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 15 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;

    const button = buttonRef.current.getBoundingClientRect();
    const buttonCenterX = button.left + button.width / 2;
    const buttonCenterY = button.top + button.height / 2;

    const distanceX = e.clientX - buttonCenterX;
    const distanceY = e.clientY - buttonCenterY;
    const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);

    if (distance < magneticRadius) {
      const pull = (magneticRadius - distance) / magneticRadius;
      x.set(distanceX * pull * magneticStrength);
      y.set(distanceY * pull * magneticStrength);
    } else {
      x.set(0);
      y.set(0);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const variantStyles = {
    primary: "bg-white text-primary-text hover:bg-gray-50",
    secondary: "bg-deep-blue text-white hover:bg-deep-blue/90",
    outline: "bg-transparent text-white border-2 border-white hover:bg-white/10",
  };

  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    default: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const buttonClasses = cn(
    "relative z-10 font-semibold rounded-lg transition-colors duration-200",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  const MotionComponent = href ? motion.a : motion.button;

  return (
    <div
      className="relative inline-block"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
    >
      {/* Rotating gradient border */}
      <motion.div
        className={cn(
          "absolute -inset-[3px] rounded-lg opacity-0 transition-opacity duration-300",
          isHovered && "opacity-100"
        )}
        style={{
          background:
            "conic-gradient(from var(--border-angle, 0deg), #FF6B00, #1E3A5F, #2D5A27, #FF6B00)",
        }}
        animate={{
          "--border-angle": ["0deg", "360deg"],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      <MotionComponent
        ref={buttonRef as React.RefObject<HTMLButtonElement & HTMLAnchorElement>}
        href={href}
        onClick={onClick}
        className={buttonClasses}
        style={{
          x: springX,
          y: springY,
        }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {children}
      </MotionComponent>
    </div>
  );
}
