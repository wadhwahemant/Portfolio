"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { MagneticPillButton } from "@/components/shared/MagneticPillButton";
import { useSmoothScroll } from "@/components/shared/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

/**
 * Curved-top burnt-orange-to-crimson Showcase mirroring Elena Voss's
 * "Award Winning Work" continuous bottom-to-top scrolling card stack.
 */
export function WorkShowcaseSection() {
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [reamoraSlide, setReamoraSlide] = useState(0);
  const { scrollTo } = useSmoothScroll();

  const activeProject = PROJECTS[activeIndex];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth < 1024) return;

    const ctx = gsap.context(() => {
      const track = scrollTrackRef.current;
      const stack = stackRef.current;
      if (!track || !stack) return;

      gsap.to(stack, {
        yPercent: -((PROJECTS.length - 1) * 100),
        ease: "none",
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.45,
          onUpdate: (self) => {
            const idx = Math.min(
              PROJECTS.length - 1,
              Math.round(self.progress * (PROJECTS.length - 1))
            );
            setActiveIndex(idx);
          },
        },
      });
    }, scrollTrackRef);

    return () => ctx.revert();
  }, []);

  const scrollToProject = (idx: number) => {
    setActiveIndex(idx);
    if (!scrollTrackRef.current) return;
    const rect = scrollTrackRef.current.getBoundingClientRect();
    const topAbs = window.scrollY + rect.top;
    const scrollable = Math.max(1, scrollTrackRef.current.offsetHeight - window.innerHeight);
    const targetY = topAbs + (idx / (PROJECTS.length - 1)) * scrollable;
    scrollTo(targetY);
  };

  return (
    <section
      id="work"
      className="relative z-20 -mt-10 rounded-t-[40px] bg-gradient-to-r from-[#F16B0D] to-[#E61416] pt-20 pb-36 text-white md:-mt-16 md:rounded-t-[88px] md:pt-28 md:pb-44"
    >
      {/* Centered 5.5vw Heading */}
      <div className="mx-auto max-w-[1440px] px-6 text-center md:px-[4vw]">
        <p className="mb-3 font-mono text-xs tracking-[0.22em] text-white/80 uppercase">
          02 / SELECTED WORK
        </p>
        <h2 className="text-[clamp(2.5rem,5.5vw,5.2rem)] font-normal leading-[1.08] tracking-[-0.025em] text-white">
          Things I&apos;ve Brought to Life
        </h2>
      </div>

      {/* Desktop Continuous Sticky Showcase matching Elena Voss 00:30–00:40 */}
      <div
        ref={scrollTrackRef}
        className="relative mx-auto mt-10 hidden max-w-[1480px] px-[4vw] lg:block lg:h-[290vh]"
      >
        <div ref={stickyRef} className="sticky top-0 flex h-screen items-center">
          <div className="grid w-full grid-cols-12 items-center gap-10">
            {/* Left (~34%): Vertical Stepper + Active Project Info */}
            <div className="col-span-4 flex flex-col justify-between gap-7">
              <div className="relative space-y-6 border-l border-white/40 pl-7">
                {PROJECTS.map((project, idx) => {
                  const isActive = idx === activeIndex;
                  const isPassed = idx <= activeIndex;

                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => scrollToProject(idx)}
                      className="group relative block w-full cursor-pointer text-left"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[34px] top-1.5 h-3 w-3 rounded-full border-2 border-white transition-all duration-300 ${
                          isPassed ? "scale-110 bg-white" : "bg-[#E93D12]"
                        }`}
                      />

                      <span className="font-mono text-[11px] tracking-[0.16em] text-white/75">
                        {project.number}
                        {project.flagship ? " · FLAGSHIP" : ""}
                      </span>
                      <h3
                        className={`mt-0.5 text-2xl font-normal tracking-[-0.02em] transition-opacity duration-300 ${
                          isActive
                            ? "text-white opacity-100"
                            : "text-white/65 opacity-80 group-hover:opacity-100"
                        }`}
                      >
                        {project.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-white/80">
                        {project.category}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-4 rounded-2xl border border-white/25 bg-black/20 p-6 backdrop-blur-md">
                <p className="text-sm leading-[1.65] text-white/95">
                  {activeProject.description}
                </p>

                {activeProject.features && (
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.features.map((feat) => (
                      <span
                        key={feat}
                        className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[11px] text-white"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-black/30 px-2.5 py-1 font-mono text-[10px] text-white/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <MagneticPillButton
                    href={activeProject.websiteUrl}
                    external
                    variant="light"
                    className="!px-5 !py-2.5 text-xs"
                  >
                    <span>Visit Website</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </MagneticPillButton>
                </div>
              </div>
            </div>

            {/* Right (~66%): Continuous GSAP Vertical Scrubbed Preview Stack */}
            <div className="col-span-8">
              <div className="relative overflow-hidden rounded-3xl border border-white/25 bg-[#0c0c0c] shadow-[0_32px_90px_rgba(0,0,0,0.45)]">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#141414] px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                    </div>
                    <span className="font-mono text-xs text-white/60">
                      {activeProject.websiteUrl.replace("https://", "")}
                    </span>
                  </div>

                  {activeIndex === 0 && (
                    <div
                      role="tablist"
                      aria-label="Reamora showcase views"
                      className="flex flex-wrap items-center gap-1.5"
                    >
                      {activeProject.images.map((img, idx) => (
                        <button
                          key={img.src}
                          type="button"
                          role="tab"
                          aria-selected={reamoraSlide === idx}
                          onClick={() => setReamoraSlide(idx)}
                          className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                            reamoraSlide === idx
                              ? "bg-white text-[#111111]"
                              : "bg-white/10 text-white/75 hover:text-white"
                          }`}
                        >
                          {img.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Continuous bottom-to-top scrolling viewport */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0a0a]">
                  <div ref={stackRef} className="h-full w-full will-change-transform">
                    {PROJECTS.map((proj, idx) => {
                      const img =
                        idx === 0 ? proj.images[reamoraSlide] : proj.images[0];
                      return (
                        <a
                          key={proj.id}
                          href={proj.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${proj.title} website`}
                          className="group relative block h-full w-full overflow-hidden"
                        >
                          <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            sizes="64vw"
                            className="bg-[#0a0a0a] object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                            priority={idx === 0}
                          />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tablet & Mobile Sequential Showcase */}
      <div className="mx-auto mt-12 space-y-10 px-6 lg:hidden">
        {PROJECTS.map((project, pIdx) => (
          <article
            key={project.id}
            className="overflow-hidden rounded-3xl border border-white/25 bg-[#0e0e0e]/95 p-5 shadow-2xl sm:p-8"
          >
            <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] tracking-[0.18em] text-white/70 uppercase">
                  {project.number} · {project.category}
                </p>
                <h3 className="mt-1 text-2xl font-normal text-white sm:text-3xl">
                  {project.title}
                </h3>
              </div>

              <MagneticPillButton
                href={project.websiteUrl}
                external
                variant="light"
                className="!px-4 !py-2 text-xs"
              >
                <span>Visit Website</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </MagneticPillButton>
            </div>

            {pIdx === 0 && (
              <div className="mb-4 flex flex-wrap gap-2">
                {project.images.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setReamoraSlide(idx)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-xs ${
                      reamoraSlide === idx
                        ? "bg-white text-[#111111]"
                        : "bg-white/10 text-white/75"
                    }`}
                  >
                    {img.label}
                  </button>
                ))}
              </div>
            )}

            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#070707]"
            >
              <Image
                src={
                  pIdx === 0
                    ? project.images[reamoraSlide].src
                    : project.images[0].src
                }
                alt={
                  pIdx === 0
                    ? project.images[reamoraSlide].alt
                    : project.images[0].alt
                }
                fill
                sizes="100vw"
                className="bg-[#070707] object-contain object-center"
              />
            </a>

            <p className="mt-5 text-sm leading-[1.65] text-white/85">
              {project.description}
            </p>

            {project.features && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.features.map((feat) => (
                  <span
                    key={feat}
                    className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] text-white"
                  >
                    {feat}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-white/10 px-3 py-1 font-mono text-[10px] text-white/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Smooth tall Elena Voss fade back into #070707 matching 00:40–00:44 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent via-[#070707]/60 to-[#070707]"
      />
    </section>
  );
}
