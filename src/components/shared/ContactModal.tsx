"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, X } from "lucide-react";
import { SITE_IDENTITY } from "@/data/portfolio";
import { useContactModal } from "./ContactModalContext";

/**
 * Translucent glassmorphic Get in Touch modal modeled directly after
 * Elena Voss (`01:42–01:50` in reference video): frosted clear glass over a light
 * blurred backdrop so the warm glowing orange background illuminates the glass.
 */
export function ContactModal() {
  const { isOpen, closeModal } = useContactModal();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeModal]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_IDENTITY.email);
    } catch {
      // Ignore clipboard failures
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${SITE_IDENTITY.email}?subject=${mailSubject}&body=${mailBody}`;
    setSubmitted(true);
    window.setTimeout(() => {
      setSubmitted(false);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      closeModal();
    }, 1800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          onClick={closeModal}
          className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-black/25 p-4 backdrop-blur-xl sm:p-8"
        >
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/25 bg-white/[0.04] p-7 shadow-[0_32px_100px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:p-12"
          >
            {/* Elena Voss signature circular orange-red close button */}
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close contact dialog"
              className="elena-gradient absolute top-6 right-6 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-white shadow-lg transition-transform duration-300 hover:scale-105"
            >
              <X size={20} />
            </button>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left editorial column */}
              <div className="flex flex-col justify-between gap-8 lg:col-span-5">
                <div>
                  <h2
                    id="contact-modal-title"
                    className="text-4xl font-normal tracking-[-0.03em] text-white sm:text-6xl"
                  >
                    Get in Touch
                  </h2>
                  <p className="mt-4 text-base leading-[1.6] text-white/80">
                    Drop me a message — open to internships, collaborations, and
                    software engineering conversations.
                  </p>
                </div>

                <div className="space-y-4 border-t border-white/20 pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={`mailto:${SITE_IDENTITY.email}`}
                      className="text-sm font-normal text-white underline-offset-4 hover:underline sm:text-base"
                    >
                      {SITE_IDENTITY.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-white/[0.06] px-3 py-1 text-xs text-white/85 backdrop-blur-md transition-colors hover:border-white/50 hover:text-white"
                    >
                      {copied ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copied ? "Copied" : "Copy"}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-white/80">
                    <a
                      href={SITE_IDENTITY.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-white"
                    >
                      GitHub <ArrowUpRight size={14} />
                    </a>
                    <a
                      href={SITE_IDENTITY.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-white"
                    >
                      LinkedIn <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right translucent pill-shaped glass inputs matching Elena Voss 01:44 */}
              <form
                onSubmit={handleSubmit}
                className="space-y-4 lg:col-span-7"
              >
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name*"
                  aria-label="Your Name"
                  className="w-full rounded-full border border-white/20 bg-white/[0.08] px-6 py-4 text-sm text-white placeholder-white/50 backdrop-blur-md outline-none transition-colors focus:border-[#F16B0D] focus:bg-white/[0.12]"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address*"
                  aria-label="Email Address"
                  className="w-full rounded-full border border-white/20 bg-white/[0.08] px-6 py-4 text-sm text-white placeholder-white/50 backdrop-blur-md outline-none transition-colors focus:border-[#F16B0D] focus:bg-white/[0.12]"
                />
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Subject*"
                  aria-label="Subject"
                  className="w-full rounded-full border border-white/20 bg-white/[0.08] px-6 py-4 text-sm text-white placeholder-white/50 backdrop-blur-md outline-none transition-colors focus:border-[#F16B0D] focus:bg-white/[0.12]"
                />
                <input
                  type="text"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Your Message*"
                  aria-label="Your Message"
                  className="w-full rounded-full border border-white/20 bg-white/[0.08] px-6 py-4 text-sm text-white placeholder-white/50 backdrop-blur-md outline-none transition-colors focus:border-[#F16B0D] focus:bg-white/[0.12]"
                />

                <div className="flex justify-center pt-3 lg:justify-start">
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center justify-center rounded-full bg-white px-12 py-3.5 text-sm font-normal text-[#111111] shadow-lg transition-transform duration-300 hover:scale-[1.03]"
                  >
                    <span>{submitted ? "Opening Mail..." : "Send"}</span>
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
