"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  label,
  duration = 2,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hasAnimated, setHasAnimated] = useState(false);

  const spring = useSpring(0, {
    stiffness: 50,
    damping: 20,
    duration: duration * 1000,
  });

  const display = useTransform(spring, (current) =>
    Math.floor(current).toLocaleString()
  );

  useEffect(() => {
    if (isInView && !hasAnimated) {
      spring.set(value);
      setHasAnimated(true);
    }
  }, [isInView, hasAnimated, spring, value]);

  return (
    <div ref={ref} className={cn("text-center", className)}>
      <div className="flex items-baseline justify-center gap-1">
        {prefix && (
          <span className="text-2xl md:text-3xl font-bold text-construction-orange">
            {prefix}
          </span>
        )}
        <motion.span className="text-4xl md:text-5xl lg:text-6xl font-bold text-construction-orange">
          {display}
        </motion.span>
        {suffix && (
          <span className="text-2xl md:text-3xl font-bold text-construction-orange">
            {suffix}
          </span>
        )}
      </div>
      <p className="text-secondary-text text-sm md:text-base mt-2">{label}</p>
    </div>
  );
}
