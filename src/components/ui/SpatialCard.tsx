"use client";

import React, { useRef, useState } from "react";
import { usePortfolio } from "@/context/PortfolioContext";

interface SpatialCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: string;
  tiltStrength?: number;
}

export function SpatialCard({
  children,
  className = "",
  accent = "rgba(125, 211, 252, 0.16)",
  tiltStrength = 6,
}: SpatialCardProps) {
  const { isMotionPaused } = usePortfolio();
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)"
  );
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMotionPaused || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * tiltStrength * 2;
    const rotateX = (0.5 - py) * tiltStrength * 2;

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(4px)`
    );
    setSpotlight({ x: px * 100, y: py * 100, active: true });
  };

  const handlePointerLeave = () => {
    setTransform(
      "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)"
    );
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: isMotionPaused ? undefined : transform,
        transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease",
      }}
      className={`obsidian-glass relative overflow-hidden rounded-2xl will-change-transform hover:border-sky-300/30 ${className}`}
    >
      {/* Cursor-following specular highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active && !isMotionPaused ? 1 : 0,
          background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, ${accent}, transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
