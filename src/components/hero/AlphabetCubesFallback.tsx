"use client";

import { useState } from "react";

const TOP_ROW = ["H", "E", "M", "A", "N", "T"];
const BOTTOM_ROW = ["W", "A", "D", "H", "W", "A"];

/**
 * Architectural CSS 3D fallback for reduced-motion users, non-WebGL browsers,
 * or while the interactive Three.js canvas hydrates.
 */
export function AlphabetCubesFallback({
  interactive = true,
}: {
  interactive?: boolean;
}) {
  const [activeCube, setActiveCube] = useState<string | null>(null);

  const renderRow = (letters: string[], variant: "ivory" | "obsidian", rowKey: string) => (
    <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3.5">
      {letters.map((letter, index) => {
        const key = `${rowKey}-${index}`;
        const isActive = activeCube === key;
        const isIvory = variant === "ivory";

        return (
          <button
            key={key}
            type="button"
            tabIndex={interactive ? 0 : -1}
            aria-label={`Cube ${letter}`}
            onMouseEnter={() => interactive && setActiveCube(key)}
            onMouseLeave={() => interactive && setActiveCube(null)}
            className={`group relative flex h-12 w-12 items-center justify-center rounded-[10px] border text-xl font-medium tracking-[-0.02em] transition-all duration-500 sm:h-14 sm:w-14 sm:text-2xl ${
              isIvory
                ? "border-[#ffffff]/40 bg-gradient-to-br from-[#F5F3EE] via-[#EAE7DF] to-[#D6D2C7] text-[#111111] shadow-[0_14px_30px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.9)]"
                : "border-white/20 bg-gradient-to-br from-[#282828] via-[#1B1B1B] to-[#111111] text-[#F5F3EE] shadow-[0_14px_30px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.16)]"
            } ${
              isActive
                ? "-translate-y-2 rotate-6 scale-105"
                : "hover:-translate-y-1.5"
            }`}
          >
            {/* Subtle inner bevel registration line */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-1.5 rounded-[6px] border ${
                isIvory ? "border-[#111111]/10" : "border-[#F5F3EE]/10"
              }`}
            />
            <span className="relative z-10 select-none">{letter}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <div
      className="css-cube-stage flex w-full flex-col items-center justify-center gap-3.5 py-6 select-none"
      aria-label="3D Alphabet Cubes spelling HEMANT WADHWA"
    >
      <div className="-translate-x-2 sm:-translate-x-3">
        {renderRow(TOP_ROW, "ivory", "top")}
      </div>
      <div className="translate-x-2 sm:translate-x-3">
        {renderRow(BOTTOM_ROW, "obsidian", "bottom")}
      </div>
    </div>
  );
}
