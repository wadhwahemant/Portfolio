"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { SITE_IDENTITY } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/shared/SmoothScrollProvider";
import { MagneticPillButton } from "@/components/shared/MagneticPillButton";
import { useContactModal } from "@/components/shared/ContactModalContext";

function GithubIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

/**
 * Elena Voss–style glassmorphic floating Contact & Footer container
 * over the warm burnt-orange radial footer glow.
 */
export function Footer() {
  const { scrollTo } = useSmoothScroll();
  const { openModal } = useContactModal();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    let success = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(SITE_IDENTITY.email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = SITE_IDENTITY.email;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        success = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer
      id="contact"
      className="elena-footer-glow relative overflow-hidden pt-20 pb-10 text-white md:pt-[10vw]"
    >
      <div className="mx-auto w-full px-6 md:px-[4vw]">
        {/* Glassmorphic Rounded-4xl Footer Card matching Elena Voss */}
        <div className="rounded-[32px] border border-white/30 bg-black/15 px-6 py-10 backdrop-blur-2xl sm:px-12 sm:py-12">
          {/* Top Row */}
          <div className="flex flex-col justify-between gap-10 border-b border-white/15 pb-12 lg:flex-row lg:items-start">
            <div>
              <p className="text-xl font-normal tracking-[-0.02em] uppercase sm:text-2xl">
                <span className="text-white">{SITE_IDENTITY.firstName}</span>
                <span className="text-white/45">{SITE_IDENTITY.lastName}</span>
              </p>
              <p className="mt-2 text-sm text-white/65">
                {SITE_IDENTITY.footerTagline}
              </p>
            </div>

            <div className="flex max-w-2xl flex-col items-start gap-5 lg:items-end lg:text-right">
              <h2 className="text-[clamp(1.8rem,3.4vw,3.2rem)] font-normal leading-[1.15] tracking-[-0.025em] text-white">
                HAVE AN IDEA? LET&apos;S MAKE IT REAL.
              </h2>
              <p className="max-w-lg text-sm leading-[1.6] text-white/75 sm:text-base">
                I&apos;m always interested in connecting with creative people,
                exploring opportunities and building something meaningful.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <MagneticPillButton onClick={openModal} variant="light">
                  <span>Get in Touch</span>
                </MagneticPillButton>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3.5 text-sm text-white transition-colors hover:border-white/60 hover:bg-white/10"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? "Copied Email" : "Copy Email"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Row inside Glass Card */}
          <div className="mt-10 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="font-mono text-xs tracking-[0.14em] text-white/60 uppercase">
                REACH OUT
              </p>
              <a
                href={`mailto:${SITE_IDENTITY.email}`}
                className="editorial-link block text-base text-white hover:text-white/90 sm:text-lg"
              >
                {SITE_IDENTITY.email}
              </a>
            </div>

            {/* Circular White-Outlined Social Icons + Back to Top */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SITE_IDENTITY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#111111]"
              >
                <GithubIcon />
              </a>

              <a
                href={SITE_IDENTITY.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#111111]"
              >
                <LinkedinIcon />
              </a>

              <a
                href={`mailto:${SITE_IDENTITY.email}`}
                aria-label="Send email"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#111111]"
              >
                <Mail size={17} />
              </a>

              <a
                href={SITE_IDENTITY.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1 rounded-full border border-white/25 px-4 py-2.5 text-xs text-white/85 transition-colors hover:border-white hover:text-white sm:inline-flex"
              >
                <span>GitHub</span>
                <ArrowUpRight size={13} />
              </a>

              <button
                type="button"
                onClick={() => scrollTo(0)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/30 px-4 py-2.5 text-xs text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#111111]"
              >
                <span>Back to top</span>
                <ArrowUp size={13} />
              </button>
            </div>
          </div>
        </div>

        {/* Outside Copyright Strip matching Elena Voss */}
        <div className="mt-6 flex flex-col justify-between gap-2 px-2 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>
            Copyright &copy; {SITE_IDENTITY.name} {SITE_IDENTITY.copyrightYear}
          </p>
          <p>{SITE_IDENTITY.footerTagline}</p>
        </div>
      </div>
    </footer>
  );
}
