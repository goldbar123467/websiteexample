"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useVelocity, useTransform, useSpring } from "framer-motion";

interface DataStream {
  x: number;
  speed: number;
  characters: string[];
  opacity: number;
  fontSize: number;
  color: string;
}

// Stream configuration
const streamConfig: DataStream[] = [
  { x: 3, speed: 25, characters: ["0", "1", "0", "1"], opacity: 0.04, fontSize: 14, color: "#FF6B00" },
  { x: 8, speed: 35, characters: ["12\"", "8ft", "24\""], opacity: 0.05, fontSize: 12, color: "#1E3A5F" },
  { x: 15, speed: 30, characters: ["0", "1"], opacity: 0.03, fontSize: 16, color: "#4A5568" },
  { x: 22, speed: 45, characters: ["2x4", "16'", "4x8"], opacity: 0.04, fontSize: 11, color: "#FF6B00" },
  { x: 30, speed: 28, characters: ["1", "0", "1"], opacity: 0.03, fontSize: 14, color: "#1E3A5F" },
  { x: 38, speed: 40, characters: ["½\"", "¾\"", "1\""], opacity: 0.05, fontSize: 12, color: "#4A5568" },
  { x: 45, speed: 32, characters: ["0", "1", "0"], opacity: 0.04, fontSize: 15, color: "#FF6B00" },
  { x: 55, speed: 38, characters: ["10ft", "12ft"], opacity: 0.03, fontSize: 11, color: "#1E3A5F" },
  { x: 62, speed: 26, characters: ["1", "0"], opacity: 0.04, fontSize: 14, color: "#4A5568" },
  { x: 70, speed: 42, characters: ["2x6", "2x8"], opacity: 0.05, fontSize: 12, color: "#FF6B00" },
  { x: 78, speed: 30, characters: ["0", "1", "1"], opacity: 0.03, fontSize: 16, color: "#1E3A5F" },
  { x: 85, speed: 35, characters: ["6\"", "8\""], opacity: 0.04, fontSize: 12, color: "#4A5568" },
  { x: 92, speed: 28, characters: ["1", "0", "1", "0"], opacity: 0.03, fontSize: 14, color: "#FF6B00" },
  { x: 97, speed: 45, characters: ["16\"", "24\""], opacity: 0.05, fontSize: 11, color: "#1E3A5F" },
];

export function DataFlowBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [isVisible, setIsVisible] = useState(true);

  // Track scroll for speed modulation
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { stiffness: 100, damping: 30 });
  const speedMultiplier = useTransform(smoothVelocity, [-1000, 0, 1000], [0.5, 1, 2]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Handle resize
    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // Track character positions
    const charPositions: { y: number; char: string }[][] = streamConfig.map((stream) =>
      stream.characters.map((char, i) => ({
        y: (i * (window.innerHeight / stream.characters.length)) % window.innerHeight,
        char,
      }))
    );

    let lastTime = performance.now();

    // Animation loop
    const animate = (currentTime: number) => {
      const deltaTime = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      // Get current speed multiplier
      const currentSpeedMult = speedMultiplier.get();

      // Clear canvas
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Draw each stream
      streamConfig.forEach((stream, streamIndex) => {
        const positions = charPositions[streamIndex];

        positions.forEach((pos, charIndex) => {
          // Update position
          pos.y += stream.speed * deltaTime * currentSpeedMult;

          // Wrap around
          if (pos.y > window.innerHeight + 50) {
            pos.y = -50;
            // Cycle to next character
            const nextCharIndex = (charIndex + 1) % stream.characters.length;
            pos.char = stream.characters[nextCharIndex];
          }

          // Draw character
          ctx.font = `${stream.fontSize}px "Fira Code", "SF Mono", monospace`;
          ctx.fillStyle = stream.color;
          ctx.globalAlpha = stream.opacity;

          const x = (stream.x / 100) * window.innerWidth;
          ctx.fillText(pos.char, x, pos.y);
        });
      });

      ctx.globalAlpha = 1;

      animationRef.current = requestAnimationFrame(animate);
    };

    // Check visibility
    const handleVisibilityChange = () => {
      setIsVisible(!document.hidden);
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Start animation
    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [speedMultiplier]);

  // Pause animation when tab is not visible
  useEffect(() => {
    if (!isVisible && animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  }, [isVisible]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{
        width: "100%",
        height: "100%",
      }}
      aria-hidden="true"
    />
  );
}
