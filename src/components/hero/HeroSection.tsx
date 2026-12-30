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
 * Elena Voss–faithful full-bleed Hero with transparent cutout portrait,
 * bottom-to-top post-load reveal, smooth GSAP zoom-out over 2-column vertical
 * infinite marquee, coding/consistency mini-lines, and 3D HEMANT WADHWA cubes.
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
            scale: 0.72,
            borderRadius: "28px",
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "88% bottom",
              scrub: 0.55,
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
        {/* Underneath 2-column vertical infinite marquee (exact Elena Voss 10s & 18s speeds) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 grid grid-cols-2 gap-4 px-4 opacity-80 md:gap-6 md:px-6"
        >
          <div className="overflow-hidden">
            <div className="marquee-1 flex flex-col gap-4 md:gap-6">
              {[...MARQUEE_LEFT, ...MARQUEE_LEFT].map((item, idx) => (
                <div
                  key={`ml-${idx}`}
                  className="relative h-[220px] w-full overflow-hidden rounded-xl border border-white/15 bg-[#121212] md:h-[27vw]"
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
                  className="relative h-[220px] w-full overflow-hidden rounded-xl border border-white/15 bg-[#121212] md:h-[27vw]"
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
          className="elena-hero-bg relative z-10 flex h-full w-full flex-col justify-between overflow-hidden px-6 pt-24 pb-8 shadow-[0_40px_120px_rgba(0,0,0,0.85)] will-change-transform md:px-[4vw] md:pt-28 md:pb-[3.2vw]"
        >
          {/* Centered Transparent Portrait Cutout — ZERO separate background colors */}
          <div
            aria-hidden="true"
            className="animate-portrait-rise pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center overflow-hidden"
          >
            <div className="relative h-[48vh] w-[92vw] max-w-[700px] opacity-60 sm:h-[60vh] sm:opacity-75 lg:h-[90vh] lg:opacity-100">
              <Image
                src="/images/hemant-portrait-cutout.png"
                alt="Portrait of Hemant Wadhwa"
                fill
                priority
                sizes="(max-width: 768px) 92vw, 700px"
                className="object-contain object-bottom drop-shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
              />
            </div>
          </div>

          {/* Subtle bottom contrast gradient only for clean white typography readability */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-15 h-44 bg-gradient-to-t from-[#180d08]/85 via-[#180d08]/35 to-transparent"
          />

          {/* Top availability badge */}
          <div className="animate-hero-rise relative z-20 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-black/25 px-4 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              <span className="font-mono text-[11px] tracking-[0.16em] text-white uppercase">
                {SITE_IDENTITY.availability}
              </span>
            </div>

            <p className="hidden font-mono text-[11px] tracking-[0.18em] text-white/80 uppercase sm:block">
              {SITE_IDENTITY.footerTagline}
            </p>
          </div>

          {/* Main Asymmetric Content Band */}
          <div className="relative z-20 my-auto flex flex-col justify-between gap-6 py-4 lg:flex-row lg:items-end lg:gap-8">
            {/* Left: Monumental Display Headline + Intro + Dual CTAs */}
            <div className="w-full max-w-2xl lg:w-[46%]">
              <h1 className="animate-hero-rise text-[clamp(2.35rem,5.4vw,5.4rem)] font-normal leading-[1.04] tracking-[-0.025em] text-white">
                I Build Digital
                <br />
                Experiences
                <br />
                That Matter.
              </h1>

              <p className="animate-hero-rise-delay-1 mt-4 max-w-lg text-base leading-[1.45] font-normal text-white/95 sm:text-lg lg:text-[1.2vw]">
                {SITE_IDENTITY.heroSupport}
              </p>

              <p className="animate-hero-rise-delay-1 mt-2.5 hidden max-w-md text-sm leading-[1.6] text-white/80 sm:block">
                {SITE_IDENTITY.heroIntro}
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

            {/* Right: Coding/Consistency Mini-Lines + Interactive 3D HEMANT WADHWA Cubes */}
            <div className="animate-hero-rise-delay-1 flex w-full flex-col items-start justify-between gap-4 lg:w-[33%] lg:items-end lg:text-right">
              <div className="hidden space-y-2 whitespace-pre-line text-white/90 lg:block">
                <p className="text-sm leading-[1.25] font-normal lg:text-[1.15vw]">
                  {SITE_IDENTITY.heroMiniTop}
                </p>
              </div>

              <div className="relative h-[160px] w-full sm:h-[195px] lg:h-[235px]">
                <AlphabetCubesWrapper />
              </div>

              <p className="hidden whitespace-pre-line text-sm leading-[1.25] font-normal text-white/80 lg:block lg:text-[1.1vw]">
                {SITE_IDENTITY.heroMiniBottom}
              </p>
            </div>
          </div>

          {/* Bottom bar — Hemant Wadhwa - 2027 + Consistency line */}
          <div className="animate-hero-rise-delay-2 relative z-20 flex items-center justify-between border-t border-white/15 pt-4 font-mono text-[11px] tracking-[0.18em] text-white/80 uppercase">
            <span>HEMANT WADHWA — 2027</span>
            <span>DISCIPLINE · CODE · CONSISTENCY</span>
          </div>
        </div>
      </div>
    </section>
  );
}
