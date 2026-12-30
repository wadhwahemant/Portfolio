"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { EXPERTISE_GROUPS } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

/**
 * Horizontal pinned scroll card track matching Elena Voss's
 * "Design That Speaks to Your Audience" section (`#161616` cards that
 * illuminate with `#F16B0D → #E61416` gradient on hover/focus).
 * Cards remain visible (`opacity: 1`) at all times.
 */
export function ExpertiseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeCardId, setActiveCardId] = useState<string>(
    EXPERTISE_GROUPS[0].id
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.innerWidth < 1024) return;

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const getScrollAmount = () => {
        const total = track.scrollWidth - window.innerWidth;
        return Math.max(0, total + 48);
      };

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(900, getScrollAmount())}`,
          pin: stickyRef.current,
          scrub: 0.65,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollTrackMobile = (direction: "prev" | "next") => {
    if (!trackRef.current) return;
    const step = Math.max(300, trackRef.current.clientWidth * 0.55);
    trackRef.current.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="services-section relative bg-[#070707] text-white"
    >
      <div
        ref={stickyRef}
        className="services-sticky flex flex-col justify-center overflow-hidden py-24 md:py-28 lg:min-h-screen lg:py-16"
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 md:px-[4vw]">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="mb-3 font-mono text-xs tracking-[0.22em] text-[#F16B0D] uppercase">
                03 / WHAT I WORK WITH
              </p>
              <h2 className="text-[clamp(2.4rem,5.5vw,5.2rem)] font-normal leading-[1.08] tracking-[-0.025em] text-white">
                Technology is My Creative Medium
              </h2>
              <p className="mt-4 max-w-[600px] text-base leading-[1.65] text-white/80">
                Clean fundamentals paired with consistent daily practice — from
                systems languages and modern React to AI web engineering.
              </p>
            </div>

            {/* Mobile/Tablet horizontal scroll controls */}
            <div className="flex items-center gap-3 self-start lg:hidden">
              <button
                type="button"
                onClick={() => scrollTrackMobile("prev")}
                aria-label="Scroll expertise cards left"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#161616] text-white transition-colors hover:border-[#F16B0D] hover:bg-[#F16B0D]"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => scrollTrackMobile("next")}
                aria-label="Scroll expertise cards right"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#161616] text-white transition-colors hover:border-[#F16B0D] hover:bg-[#F16B0D]"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Card Track (.services-row) */}
        <div
          ref={trackRef}
          className="services-row flex gap-5 overflow-x-auto px-6 pb-4 will-change-transform md:px-[4vw] lg:w-max lg:overflow-visible [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {EXPERTISE_GROUPS.map((group) => {
            const isActive = activeCardId === group.id;

            return (
              <article
                key={group.id}
                onMouseEnter={() => setActiveCardId(group.id)}
                onFocus={() => setActiveCardId(group.id)}
                tabIndex={0}
                className={`services-card group relative flex min-h-[360px] w-[82vw] shrink-0 flex-col justify-between rounded-2xl border p-7 transition-all duration-500 outline-none focus-visible:ring-2 focus-visible:ring-[#F16B0D] sm:w-[46vw] lg:h-[29vw] lg:min-h-[390px] lg:w-[27vw] lg:min-w-[340px] ${
                  isActive
                    ? "elena-gradient border-transparent text-white shadow-[0_24px_60px_rgba(241,107,13,0.22)]"
                    : "border-white/20 bg-[#161616] text-white hover:border-white/35"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span
                      className={`font-mono text-xs tracking-[0.16em] ${
                        isActive ? "text-white/80" : "text-white/40"
                      }`}
                    >
                      {group.index}
                    </span>
                    <p
                      className={`mt-1 font-mono text-[11px] tracking-[0.12em] uppercase ${
                        isActive ? "text-white" : "text-[#F16B0D]"
                      }`}
                    >
                      {group.proficiencyNote}
                    </p>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isActive
                        ? "border-white bg-white text-[#111111]"
                        : "border-white/25 bg-transparent text-white"
                    }`}
                  >
                    <ArrowUpRight size={16} />
                  </span>
                </div>

                <div className="mt-8 space-y-4">
                  <div>
                    <h3 className="text-2xl font-normal tracking-[-0.02em] text-white sm:text-[1.9vw]">
                      {group.title}
                    </h3>
                    <p
                      className={`mt-2 text-xs leading-[1.6] sm:text-sm ${
                        isActive ? "text-white/90" : "text-white/65"
                      }`}
                    >
                      {group.summary}
                    </p>
                  </div>

                  <ul
                    className={`space-y-1.5 border-t pt-4 text-sm sm:text-base ${
                      isActive
                        ? "border-white/25 text-white"
                        : "border-white/15 text-white/85"
                    }`}
                  >
                    {group.items.map((skill) => (
                      <li key={skill} className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${
                            isActive ? "bg-white" : "bg-[#F16B0D]"
                          }`}
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
