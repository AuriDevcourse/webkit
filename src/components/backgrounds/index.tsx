// Note: These backgrounds require additional dependencies:
// npm install simplex-noise framer-motion three

import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState } from "react";
import { createNoise3D } from "simplex-noise";

export { ShootingStars } from "./shooting-stars";

// 1. Wavy Background - Simplified CSS version
export const WavyBackground = ({
  children,
  className,
  containerClassName,
  colors,
  backgroundFill,
  ...props
}: {
  children?: any;
  className?: string;
  containerClassName?: string;
  colors?: string[];
  backgroundFill?: string;
  [key: string]: any;
}) => {
  const waveColors = colors ?? ["#38bdf8", "#818cf8", "#c084fc"];

  return (
    <div className={cn("absolute inset-0", containerClassName)} {...props}>
      <div 
        className="absolute inset-0"
        style={{
          background: backgroundFill || "#000",
        }}
      />
      {/* Animated wave layers */}
      {waveColors.map((color, i) => (
        <div
          key={i}
          className="absolute inset-0"
          style={{
            background: `linear-gradient(${45 + i * 30}deg, transparent 30%, ${color}40 50%, transparent 70%)`,
            animation: `wave ${10 + i * 2}s ease-in-out infinite`,
            animationDelay: `${i * 0.5}s`,
          }}
        />
      ))}
      <div className={cn("relative z-10", className)}>
        {children}
      </div>
      <style>{`
        @keyframes wave {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.5; }
          50% { transform: translateY(-20px) scale(1.1); opacity: 0.8; }
        }
      `}</style>
    </div>
  );
};

// 5. Retro Grid
export function RetroGrid({
  className,
  angle = 65,
  lineColor = "rgba(0,0,0,0.3)",
}: {
  className?: string;
  angle?: number;
  lineColor?: string;
}) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute size-full overflow-hidden opacity-50",
        className,
      )}
      style={{ perspective: "200px" }}
    >
      <div 
        className="absolute inset-0"
        style={{ transform: `rotateX(${angle}deg)` }}
      >
        <div
          className="animate-grid"
          style={{
            backgroundRepeat: "repeat",
            backgroundSize: "60px 60px",
            height: "300vh",
            inset: "0% 0px",
            marginLeft: "-50%",
            transformOrigin: "100% 0 0",
            width: "600vw",
            backgroundImage: `linear-gradient(to right, ${lineColor} 1px, transparent 0), linear-gradient(to bottom, ${lineColor} 1px, transparent 0)`,
          }}
        />
      </div>
    </div>
  );
}
