"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/**
 * Brief bottom-to-top curtain reveal aligned with Elena Voss's site loading feel,
 * branded for Hemant Wadhwa — 2027.
 */
export function PagePreloader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 620);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#070707] px-6 py-8 text-white md:px-[4vw] md:py-12"
        >
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.22em] text-white/45 uppercase">
            <span>HEMANT WADHWA — 2027</span>
            <span>SOFTWARE ENGINEER · AI WEB DEVELOPER</span>
          </div>

          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "100%", opacity: 0 }}
              animate={{
                y: "0%",
                opacity: 1,
                transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] },
              }}
              className="text-center text-2xl font-normal tracking-[0.14em] text-white uppercase sm:text-4xl"
            >
              HEMANT<span className="text-white/45">WADHWA</span>
            </motion.p>
          </div>

          <div className="relative h-px w-full overflow-hidden bg-white/15">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{
                scaleX: 1,
                transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
              }}
              style={{ transformOrigin: "left" }}
              className="elena-gradient h-full w-full"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
