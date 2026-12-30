"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JOURNEY_ITEMS } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

/**
 * Restrained vertical timeline on #070707 for Education & Community milestones.
 */
export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 68%",
              end: "bottom 78%",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative bg-[#070707] py-24 text-white md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-[4vw]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Header */}
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <p className="mb-3 font-mono text-xs tracking-[0.22em] text-[#F16B0D] uppercase">
              04 / THE JOURNEY
            </p>
            <h2 className="text-[clamp(2.3rem,4.8vw,4.6rem)] font-normal leading-[1.08] tracking-[-0.025em] text-white">
              Education &amp; Milestones
            </h2>
            <p className="mt-5 max-w-md text-base leading-[1.65] text-white/75">
              Academic foundations and open-source community contributions that
              continue to shape my craft.
            </p>
          </div>

          {/* Right Vertical Timeline */}
          <div className="relative pl-8 sm:pl-12 lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-2.5 w-px bg-white/15 sm:left-3"
            />
            <div
              ref={spineRef}
              aria-hidden="true"
              style={{ transformOrigin: "top" }}
              className="elena-gradient absolute top-2 bottom-2 left-2.5 w-px sm:left-3"
            />

            <div className="space-y-6">
              {JOURNEY_ITEMS.map((item) => (
                <article
                  key={item.id}
                  className="group relative rounded-2xl border border-white/15 bg-[#161616] p-6 transition-colors duration-300 hover:border-[#F16B0D]/60 sm:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[27px] top-8 h-3 w-3 rounded-full border-2 border-[#F16B0D] bg-[#070707] transition-colors duration-300 group-hover:bg-[#F16B0D] sm:-left-[41px]"
                  />

                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-[0.18em] text-white/45 uppercase">
                      {item.category}
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/5 px-3 py-0.5 font-mono text-[11px] tracking-[0.12em] text-white/90">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="text-xl font-normal tracking-[-0.02em] text-white sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-sm font-medium text-[#F16B0D] sm:text-base">
                    {item.institution}
                  </p>

                  <p className="mt-3 text-sm leading-[1.65] text-white/70">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
