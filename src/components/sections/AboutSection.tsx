"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Code2, Sparkles, Users } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/portfolio";
import { StringDivider } from "@/components/shared/StringDivider";

const PILLAR_ICONS = [Code2, Sparkles, Users];

/**
 * About section following Elena Voss's "Why Work With Me?" rhythm on #070707:
 * bottom-to-top scroll reveal, transparent cutout portrait with zero background box,
 * and 3-column orange-icon pillars terminating in interactive `.string-line` dividers.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-[#070707] py-24 text-white md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-[4vw]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-16 max-w-4xl text-center md:mb-20"
        >
          <p className="mb-3 font-mono text-xs tracking-[0.22em] text-[#F16B0D] uppercase">
            {ABOUT_CONTENT.sectionLabel}
          </p>
          <h2 className="text-[clamp(2.4rem,5.5vw,5.2rem)] font-normal leading-[1.08] tracking-[-0.025em] text-white">
            {ABOUT_CONTENT.headline}
          </h2>
        </motion.div>

        {/* Two-column bio + pure transparent portrait cutout directly on #070707 (no grey box) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16"
        >
          <div className="space-y-6 lg:col-span-7">
            <p className="text-xl leading-[1.45] font-normal text-white sm:text-2xl">
              {ABOUT_CONTENT.leadParagraph}
            </p>
            <div className="space-y-4 text-sm leading-[1.75] text-white/75 sm:text-base">
              {ABOUT_CONTENT.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="relative">
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src={ABOUT_CONTENT.portrait.src}
                  alt={ABOUT_CONTENT.portrait.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-contain object-bottom"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070707] via-[#070707]/60 to-transparent"
                />
              </div>
              <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 font-mono text-[11px] tracking-[0.16em] text-white/55 uppercase">
                <span className="text-white/85">
                  {ABOUT_CONTENT.portrait.caption}
                </span>
                <span>{ABOUT_CONTENT.portrait.location}</span>
              </figcaption>
            </figure>
          </div>
        </motion.div>

        {/* Elena Voss 3-Column Feature Pillars with Orange Outline Icons & Elastic String Lines */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8"
        >
          {ABOUT_CONTENT.pillars.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index] ?? Code2;
            return (
              <div key={pillar.title} className="flex flex-col justify-between">
                <div>
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#F16B0D]/40 bg-[#F16B0D]/10 text-[#F16B0D]">
                    <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-normal tracking-[-0.02em] text-white md:text-[1.9vw]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.65] text-white/80 md:text-base">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6">
                  <StringDivider />
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
