"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight } from "lucide-react";
import { SITE_IDENTITY } from "@/data/portfolio";
import { MagneticPillButton } from "@/components/shared/MagneticPillButton";
import { useContactModal } from "@/components/shared/ContactModalContext";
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

/**
 * Exact Elena Voss Hero architecture:
 * - Bottom-to-top reveal directly on site load (no blocking curtain)
 * - Clean full-bleed transparent cutout portrait without boxed backdrops
 * - Smooth GSAP scroll zoom-out down to scale(0.45) revealing the bright 2-column vertical marquee
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const { openModal } = useContactModal();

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

        {/* Zoom-Out Hero Panel — mirrors Elena Voss's clean layout & bottom-to-top load */}
        <div
          ref={panelRef}
          className="animate-hero-panel-in elena-hero-bg relative z-10 flex h-full w-full flex-col justify-end overflow-hidden px-6 pt-24 pb-8 shadow-[0_40px_120px_rgba(0,0,0,0.85)] will-change-transform md:px-[4vw] md:pt-28 md:pb-[3.5vw]"
        >
          {/* Centered Transparent Cutout Portrait — zero separate backdrop colors */}
          <div
            aria-hidden="true"
            className="animate-portrait-rise pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center overflow-hidden"
          >
            <div className="relative h-[54vh] w-[92vw] max-w-[780px] opacity-65 sm:h-[68vh] sm:opacity-80 lg:h-[94vh] lg:opacity-100">
              <Image
                src="/images/hemant-portrait-cutout.png"
                alt="Portrait of Hemant Wadhwa"
                fill
                priority
                sizes="(max-width: 768px) 92vw, 780px"
                className="object-contain object-bottom drop-shadow-[0_18px_55px_rgba(0,0,0,0.45)]"
              />
            </div>
          </div>

          {/* Subtle bottom fade only for text contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-15 h-44 bg-gradient-to-t from-[#180d08]/80 via-[#180d08]/30 to-transparent"
          />

          {/* Main Asymmetric Composition matching Elena Voss f_01 */}
          <div className="relative z-20 flex h-full flex-col justify-end gap-8 lg:flex-row lg:items-end lg:justify-between">
            {/* Left: Monumental Display Headline + Concise Coding Line + CTAs */}
            <div className="w-full max-w-2xl lg:w-[46%]">
              <h1 className="animate-hero-rise text-[clamp(2.65rem,6.5vw,6.3rem)] font-normal leading-[1.03] tracking-[-0.025em] text-white">
                I Build Digital
                <br />
                Experiences
                <br />
                That Matter.
              </h1>

              <p className="animate-hero-rise-delay-1 mt-5 max-w-md text-sm leading-[1.55] font-normal text-white/90 sm:text-base lg:text-[1.15vw]">
                {SITE_IDENTITY.heroSupport}
              </p>

              <div className="animate-hero-rise-delay-2 mt-6 flex flex-wrap items-center gap-3.5">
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
              </div>
            </div>

            {/* Right: Vertical spread coding/consistency mini-lines + floating 3D cubes */}
            <div className="animate-hero-rise-delay-1 flex w-full flex-col items-start justify-between gap-4 lg:h-[76%] lg:w-[29%] lg:items-end lg:text-right">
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
