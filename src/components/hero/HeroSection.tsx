"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight } from "lucide-react";
import { SITE_IDENTITY } from "@/data/portfolio";
import { MagneticPillButton } from "@/components/shared/MagneticPillButton";
import { useContactModal } from "@/components/shared/ContactModalContext";
import { useIntroSequence } from "@/components/shared/IntroSequenceContext";
import { AlphabetCubesWrapper } from "./AlphabetCubesWrapper";

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_LEFT = [
  { src: "/images/projects/reamora-hero.png", alt: "Reamora Landing Showcase" },
  { src: "/images/projects/weatherly.png", alt: "Weatherly Real-Time Dashboard" },
  { src: "/images/projects/reamora-cinematic.png", alt: "Reamora Cinematic Read" },
];

const MARQUEE_RIGHT = [
  { src: "/images/projects/github-fetcher.png", alt: "GitHub Data Fetcher Profile" },
  { src: "/images/projects/reamora-explore.png", alt: "Reamora Library Explorer" },
  { src: "/images/projects/reamora-hero.png", alt: "Reamora Book Tunnel" },
];

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

/**
 * Elena Voss Hero architecture:
 * 1) Hemant Wadhwa loading curtain wipes up
 * 2) Portrait image smoothly glides bottom-to-top
 * 3) Headline lines, supporting text, CTAs, and right-side blocks appear sequentially bottom-to-top
 * 4) 60fps cursor depth parallax moves image and text smoothly with mouse
 * 5) Scroll smoothly zooms out down to scale(0.45) over the 2-column vertical marquee
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const portraitParallaxRef = useRef<HTMLDivElement>(null);
  const leftTextParallaxRef = useRef<HTMLDivElement>(null);
  const rightParallaxRef = useRef<HTMLDivElement>(null);
  const { openModal } = useContactModal();
  const { heroRevealReady } = useIntroSequence();
  const prefersReducedMotion = useReducedMotion();

  const shouldShow = Boolean(heroRevealReady || prefersReducedMotion);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (panelRef.current && sectionRef.current) {
        gsap.fromTo(
          panelRef.current,
          { scale: 1, borderRadius: "0px" },
          {
            scale: 0.45,
            borderRadius: "6px",
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "86% bottom",
              scrub: 0.4,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Multi-depth 60fps cursor parallax matching Elena Voss hero motion
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!panelRef.current) return;

    const panel = panelRef.current;
    const pX = portraitParallaxRef.current
      ? gsap.quickTo(portraitParallaxRef.current, "x", { duration: 0.75, ease: "power3.out" })
      : null;
    const pY = portraitParallaxRef.current
      ? gsap.quickTo(portraitParallaxRef.current, "y", { duration: 0.75, ease: "power3.out" })
      : null;
    const lX = leftTextParallaxRef.current
      ? gsap.quickTo(leftTextParallaxRef.current, "x", { duration: 0.85, ease: "power3.out" })
      : null;
    const lY = leftTextParallaxRef.current
      ? gsap.quickTo(leftTextParallaxRef.current, "y", { duration: 0.85, ease: "power3.out" })
      : null;
    const rX = rightParallaxRef.current
      ? gsap.quickTo(rightParallaxRef.current, "x", { duration: 0.85, ease: "power3.out" })
      : null;
    const rY = rightParallaxRef.current
      ? gsap.quickTo(rightParallaxRef.current, "y", { duration: 0.85, ease: "power3.out" })
      : null;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = panel.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      pX?.(nx * 30);
      pY?.(ny * 15);
      lX?.(nx * -15);
      lY?.(ny * -8);
      rX?.(nx * -18);
      rY?.(ny * -10);
    };

    const handlePointerLeave = () => {
      pX?.(0);
      pY?.(0);
      lX?.(0);
      lY?.(0);
      rX?.(0);
      rY?.(0);
    };

    panel.addEventListener("pointermove", handlePointerMove);
    panel.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      panel.removeEventListener("pointermove", handlePointerMove);
      panel.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-[240vh] bg-[#070707] md:h-[290vh]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-[#070707]">
        {/* Full-bleed 2-column vertical infinite marquee revealed on zoom-out */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 grid grid-cols-2 gap-4 px-4 md:gap-6 md:px-6"
        >
          <div className="overflow-hidden">
            <div className="marquee-1 flex flex-col gap-4 md:gap-6">
              {[...MARQUEE_LEFT, ...MARQUEE_LEFT].map((item, idx) => (
                <div
                  key={`ml-${idx}`}
                  className="relative h-[220px] w-full overflow-hidden rounded-sm bg-[#121212] md:h-[27vw]"
                >
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    sizes="50vw"
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="marquee-2 flex flex-col gap-4 md:gap-6">
              {[...MARQUEE_RIGHT, ...MARQUEE_RIGHT].map((item, idx) => (
                <div
                  key={`mr-${idx}`}
                  className="relative h-[220px] w-full overflow-hidden rounded-sm bg-[#121212] md:h-[27vw]"
                >
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    sizes="50vw"
                    className="object-cover object-top"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Zoom-Out Hero Panel */}
        <div
          ref={panelRef}
          className="elena-hero-bg relative z-10 flex h-full w-full flex-col justify-end overflow-hidden px-6 pt-24 pb-8 shadow-[0_40px_120px_rgba(0,0,0,0.85)] will-change-transform md:px-[4vw] md:pt-28 md:pb-[3.5vw]"
        >
          {/* STEP 1 AFTER CURTAIN EXITS: Full-shoulder portrait pauses briefly then smoothly glides bottom-to-top */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center overflow-hidden"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 170, scale: 1.05 }
              }
              animate={
                shouldShow
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 170, scale: 1.05 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 1.55,
                delay: prefersReducedMotion ? 0 : 0.28,
                ease: EASE_EDITORIAL,
              }}
              className="will-change-transform"
            >
              <div
                ref={portraitParallaxRef}
                className="relative h-[54vh] w-[96vw] max-w-[860px] opacity-70 will-change-transform sm:h-[70vh] sm:opacity-85 lg:h-[92vh] lg:opacity-100"
              >
                <Image
                  src="/images/hemant-portrait-full.png"
                  alt="Portrait of Hemant Wadhwa"
                  fill
                  priority
                  sizes="(max-width: 768px) 96vw, 860px"
                  className="object-contain object-bottom drop-shadow-[0_18px_55px_rgba(0,0,0,0.45)]"
                />
              </div>
            </motion.div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-15 h-44 bg-gradient-to-t from-[#180d08]/80 via-[#180d08]/30 to-transparent"
          />

          {/* STEP 2 AFTER PORTRAIT RISES: Text lines smoothly appear bottom-to-top */}
          <div className="relative z-20 flex h-full flex-col justify-end gap-8 lg:flex-row lg:items-end lg:justify-between">
            {/* Left: Sequential Masked Bottom-to-Top Text + Cursor Parallax */}
            <div
              ref={leftTextParallaxRef}
              className="w-full max-w-2xl will-change-transform lg:w-[44%]"
            >
              <h1 className="text-[clamp(2.65rem,6.5vw,6.3rem)] font-normal leading-[1.03] tracking-[-0.025em] text-white">
                {["I Build Digital", "Experiences", "That Matter."].map(
                  (line, lineIdx) => (
                    <span key={line} className="block overflow-hidden">
                      <motion.span
                        className="block"
                        initial={
                          prefersReducedMotion
                            ? { y: "0%", opacity: 1 }
                            : { y: "110%", opacity: 0 }
                        }
                        animate={
                          shouldShow
                            ? { y: "0%", opacity: 1 }
                            : { y: "110%", opacity: 0 }
                        }
                        transition={{
                          duration: prefersReducedMotion ? 0 : 1.05,
                          delay: prefersReducedMotion ? 0 : 1.05 + lineIdx * 0.14,
                          ease: EASE_EDITORIAL,
                        }}
                      >
                        {line}
                      </motion.span>
                    </span>
                  )
                )}
              </h1>

              <div className="overflow-hidden">
                <motion.p
                  initial={
                    prefersReducedMotion
                      ? { y: 0, opacity: 1 }
                      : { y: 40, opacity: 0 }
                  }
                  animate={
                    shouldShow ? { y: 0, opacity: 1 } : { y: 40, opacity: 0 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.95,
                    delay: prefersReducedMotion ? 0 : 1.5,
                    ease: EASE_EDITORIAL,
                  }}
                  className="mt-5 max-w-md text-sm leading-[1.55] font-normal text-white/90 sm:text-base lg:text-[1.15vw]"
                >
                  {SITE_IDENTITY.heroSupport}
                </motion.p>
              </div>

              <motion.div
                initial={
                  prefersReducedMotion
                    ? { y: 0, opacity: 1 }
                    : { y: 36, opacity: 0 }
                }
                animate={
                  shouldShow ? { y: 0, opacity: 1 } : { y: 36, opacity: 0 }
                }
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.95,
                  delay: prefersReducedMotion ? 0 : 1.65,
                  ease: EASE_EDITORIAL,
                }}
                className="mt-6 flex flex-wrap items-center gap-3.5"
              >
                <MagneticPillButton href="#work" variant="light">
                  <span>Explore My Work</span>
                  <ArrowDownRight size={15} aria-hidden="true" />
                </MagneticPillButton>

                <MagneticPillButton
                  onClick={openModal}
                  variant="dark"
                  showDot={false}
                >
                  <span>Let&apos;s Connect</span>
                </MagneticPillButton>
              </motion.div>
            </div>

            {/* Right: Coding/Consistency Mini-Lines + 3D Cubes + Cursor Parallax */}
            <motion.div
              ref={rightParallaxRef}
              initial={
                prefersReducedMotion
                  ? { y: 0, opacity: 1 }
                  : { y: 44, opacity: 0 }
              }
              animate={
                shouldShow ? { y: 0, opacity: 1 } : { y: 44, opacity: 0 }
              }
              transition={{
                duration: prefersReducedMotion ? 0 : 1.0,
                delay: prefersReducedMotion ? 0 : 1.38,
                ease: EASE_EDITORIAL,
              }}
              className="flex w-full flex-col items-start justify-between gap-4 will-change-transform lg:h-[76%] lg:w-[27%] lg:items-end lg:text-right"
            >
              <div className="hidden space-y-1.5 whitespace-pre-line text-white/95 lg:block">
                <p className="text-sm leading-[1.25] font-normal lg:text-[1.15vw]">
                  {SITE_IDENTITY.heroMiniTop}
                </p>
                <p className="font-mono text-[10px] tracking-[0.16em] text-white/70 uppercase">
                  {SITE_IDENTITY.availability}
                </p>
              </div>

              <div className="relative h-[155px] w-full sm:h-[185px] lg:h-[225px]">
                <AlphabetCubesWrapper />
              </div>

              <div className="whitespace-pre-line text-white/90">
                <p className="text-sm leading-[1.25] font-normal lg:text-[1.15vw]">
                  {SITE_IDENTITY.heroMiniBottom}
                </p>
                <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-white/70 uppercase">
                  Hemant Wadhwa — 2027
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
