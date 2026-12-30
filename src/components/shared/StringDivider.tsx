"use client";

import { useRef, useState } from "react";

interface StringDividerProps {
  className?: string;
}

/**
 * Interactive elastic `.string-line` hairline divider modeled directly after Elena Voss,
 * subtly bowing toward cursor hover with warm orange-white highlight.
 */
export function StringDivider({ className = "" }: StringDividerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [curve, setCurve] = useState({ x: 50, y: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * 100;
    const relY = ((e.clientY - rect.top) / rect.height) * 100;
    setCurve({
      x: Math.max(5, Math.min(95, relX)),
      y: Math.max(10, Math.min(90, relY)),
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setCurve({ x: 50, y: 50, active: false });
  };

  const controlY = curve.active ? 50 + (curve.y - 50) * 1.55 : 50;

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
      className={`relative h-10 w-full select-none ${className}`}
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none h-full w-full overflow-visible"
      >
        <path
          d={`M 0 50 Q ${curve.x} ${controlY} 100 50`}
          fill="none"
          stroke={
            curve.active
              ? "rgba(241, 107, 13, 0.78)"
              : "rgba(255, 255, 255, 0.2)"
          }
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
          style={{
            transition: curve.active
              ? "stroke 0.25s ease"
              : "d 0.65s cubic-bezier(0.16, 1, 0.3, 1), stroke 0.35s ease",
          }}
        />
      </svg>
    </div>
  );
}
