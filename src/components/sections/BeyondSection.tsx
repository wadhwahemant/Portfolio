"use client";

import { useState } from "react";
import { BEYOND_ITEMS } from "@/data/portfolio";

/**
 * Beyond the Screen section modeled directly after Elena Voss's
 * full-width horizontal hairline rows ("Awards and Industry Recognition").
 */
export function BeyondSection() {
  const [activeId, setActiveId] = useState<string>(BEYOND_ITEMS[0].id);

  return (
    <section
      id="beyond"
      className="relative bg-[#070707] py-24 text-white md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-[4vw]">
        <div className="mb-14 max-w-4xl">
          <p className="mb-3 font-mono text-xs tracking-[0.22em] text-[#F16B0D] uppercase">
            05 / BEYOND THE SCREEN
          </p>
          <h2 className="text-[clamp(2.4rem,5.5vw,5.2rem)] font-normal leading-[1.08] tracking-[-0.025em] text-white">
            There&apos;s More to Creativity Than Code
          </h2>
        </div>

        {/* Full-width horizontal hairline rows matching Elena Voss */}
        <div className="divide-y divide-white/15 border-y border-white/15">
          {BEYOND_ITEMS.map((item) => {
            const isActive = activeId === item.id;

            return (
              <div
                key={item.id}
                onMouseEnter={() => setActiveId(item.id)}
                onClick={() => setActiveId(item.id)}
                className="group cursor-pointer py-7 transition-colors duration-300 md:py-9"
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div>
                    <h3
                      className={`text-2xl font-normal tracking-[-0.02em] transition-all duration-400 sm:text-3xl md:text-[1.9vw] ${
                        isActive
                          ? "translate-x-2 text-white"
                          : "text-white/80 group-hover:translate-x-1.5 group-hover:text-white"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-1.5 font-mono text-xs tracking-[0.06em] uppercase transition-colors duration-300 md:text-[1.05vw] ${
                        isActive ? "text-[#F16B0D]" : "text-white/30"
                      }`}
                    >
                      {item.index} — {item.subtitle}
                    </p>
                  </div>

                  <p
                    className={`max-w-xl text-sm leading-[1.65] transition-colors duration-300 sm:text-base ${
                      isActive ? "text-white/85" : "text-white/45"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
