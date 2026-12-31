"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useIntroSequence } from "./IntroSequenceContext";

/**
 * Editorial Hemant Wadhwa loading curtain (`HEMANTWADHWA` + `2027`).
 * Signals `triggerHeroReveal()` right as the upward curtain wipe begins so the
 * hero portrait and typography animate in clean sequence in full view.
 */
export function PagePreloader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const { triggerHeroReveal } = useIntroSequence();

  useEffect(() => {
    if (prefersReducedMotion) {
      triggerHeroReveal();
      return;
    }

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 760);

    // Trigger hero portrait bottom-to-top entrance smoothly as curtain begins lifting
    const revealTimer = window.setTimeout(() => {
      triggerHeroReveal();
    }, 940);

    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(revealTimer);
    };
  }, [prefersReducedMotion, triggerHeroReveal]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#070707] px-6 py-8 text-white md:px-[4vw] md:py-12"
        >
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.22em] text-white/50 uppercase">
            <span>HEMANT WADHWA — 2027</span>
            <span>SOFTWARE ENGINEER · AI WEB DEVELOPER</span>
          </div>

          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "100%", opacity: 0 }}
              animate={{
                y: "0%",
                opacity: 1,
                transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
              }}
              className="text-center text-3xl font-normal tracking-[0.14em] text-white uppercase sm:text-5xl"
            >
              HEMANT<span className="text-white/45">WADHWA</span>
            </motion.p>
          </div>

          <div className="relative h-px w-full overflow-hidden bg-white/15">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{
                scaleX: 1,
                transition: { duration: 0.68, ease: [0.16, 1, 0.3, 1] },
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
