"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BEYOND_ITEMS } from "@/data/portfolio";

/**
 * Beyond the Screen section modeled directly after Elena Voss 01:00–01:05:
 * full-width horizontal hairline rows with an overlapping floating preview
 * card on the right that updates smoothly per hovered/active row.
 */
export function BeyondSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = BEYOND_ITEMS[activeIndex];

  return (
    <section
      id="beyond"
      className="relative bg-[#070707] py-24 text-white md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-[4vw]">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 max-w-4xl"
        >
          <p className="mb-3 font-mono text-xs tracking-[0.22em] text-[#F16B0D] uppercase">
            05 / BEYOND THE SCREEN
          </p>
          <h2 className="text-[clamp(2.4rem,5.5vw,5.2rem)] font-normal leading-[1.08] tracking-[-0.025em] text-white">
            There&apos;s More to Creativity Than Code
          </h2>
        </motion.div>

        <div className="relative">
          {/* Full-width horizontal hairline rows */}
          <div className="divide-y divide-white/15 border-y border-white/15">
            {BEYOND_ITEMS.map((item, idx) => {
              const isActive = activeIndex === idx;

              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className="group cursor-pointer py-7 transition-colors duration-300 md:py-9 lg:pr-[34%]"
                >
                  <h3
                    className={`text-2xl font-normal tracking-[-0.02em] transition-all duration-400 sm:text-3xl md:text-[1.85vw] ${
                      isActive
                        ? "translate-x-2 text-white"
                        : "text-white/75 group-hover:translate-x-1.5 group-hover:text-white"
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
                  <p className="mt-3 text-sm leading-[1.6] text-white/70 lg:hidden">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Floating Right-Side Preview Card overlapping the divider lines (Elena Voss 01:00–01:02) */}
          <div className="pointer-events-none hidden lg:block lg:absolute lg:top-1/2 lg:right-0 lg:w-[30%] lg:-translate-y-1/2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.97 }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden rounded-2xl border border-white/20 bg-[#161616]/95 p-7 shadow-[0_24px_70px_rgba(0,0,0,0.75)] backdrop-blur-xl"
              >
                <div className="mb-5 flex items-center justify-between border-b border-white/15 pb-3 font-mono text-[11px] tracking-[0.18em] text-[#F16B0D] uppercase">
                  <span>FOCUS {activeItem.index}</span>
                  <span className="text-white/45">BEYOND CODE</span>
                </div>
                <h4 className="text-2xl font-normal tracking-[-0.02em] text-white">
                  {activeItem.title}
                </h4>
                <p className="mt-2 font-mono text-xs tracking-[0.1em] text-white/45 uppercase">
                  {activeItem.subtitle}
                </p>
                <p className="mt-4 text-sm leading-[1.7] text-white/80">
                  {activeItem.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
