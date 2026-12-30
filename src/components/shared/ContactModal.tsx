"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Send, X } from "lucide-react";
import { SITE_IDENTITY } from "@/data/portfolio";
import { useContactModal } from "./ContactModalContext";

/**
 * Full-screen glassmorphic Get in Touch modal mirroring Elena Voss's overlay form,
 * wired to Hemant's real contact email & social channels.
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
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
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
          className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-[#070707]/85 p-4 backdrop-blur-2xl sm:p-8"
        >
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/25 bg-[#121212]/90 p-7 backdrop-blur-2xl sm:p-12"
          >
            {/* Elena Voss signature circular orange-red close button */}
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close contact dialog"
              className="elena-gradient absolute top-6 right-6 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-white transition-transform duration-300 hover:scale-105"
            >
              <X size={20} />
            </button>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left editorial column */}
              <div className="flex flex-col justify-between gap-8 lg:col-span-5">
                <div>
                  <p className="mb-3 font-mono text-xs tracking-[0.2em] text-[#F16B0D] uppercase">
                    {SITE_IDENTITY.availability}
                  </p>
                  <h2
                    id="contact-modal-title"
                    className="text-4xl font-normal tracking-[-0.03em] text-white sm:text-5xl"
                  >
                    Get in Touch
                  </h2>
                  <p className="mt-4 text-base leading-[1.6] text-white/70">
                    Drop me a message — whether for internships, collaborations,
                    or building something meaningful together.
                  </p>
                </div>

                <div className="space-y-4 border-t border-white/15 pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={`mailto:${SITE_IDENTITY.email}`}
                      className="text-sm font-medium text-white underline-offset-4 hover:underline sm:text-base"
                    >
                      {SITE_IDENTITY.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-3 py-1 text-xs text-white/80 transition-colors hover:border-white/50 hover:text-white"
                    >
                      {copied ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copied ? "Copied" : "Copy"}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-white/70">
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

              {/* Right pill-input form inspired by Elena Voss */}
              <form
                onSubmit={handleSubmit}
                className="space-y-4 lg:col-span-7"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name*"
                    aria-label="Your Name"
                    className="w-full rounded-full border border-white/20 bg-white/[0.04] px-5 py-3.5 text-sm text-white placeholder-white/45 outline-none transition-colors focus:border-[#F16B0D]"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address*"
                    aria-label="Email Address"
                    className="w-full rounded-full border border-white/20 bg-white/[0.04] px-5 py-3.5 text-sm text-white placeholder-white/45 outline-none transition-colors focus:border-[#F16B0D]"
                  />
                </div>

                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Subject*"
                  aria-label="Subject"
                  className="w-full rounded-full border border-white/20 bg-white/[0.04] px-5 py-3.5 text-sm text-white placeholder-white/45 outline-none transition-colors focus:border-[#F16B0D]"
                />

                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Your Message*"
                  aria-label="Your Message"
                  className="w-full resize-none rounded-3xl border border-white/20 bg-white/[0.04] px-5 py-4 text-sm text-white placeholder-white/45 outline-none transition-colors focus:border-[#F16B0D]"
                />

                <div className="flex items-center justify-between pt-2">
                  <p className="text-xs text-white/45">
                    Opens your default mail client directly.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-[#111111] transition-transform duration-300 hover:scale-[1.02]"
                  >
                    <span>{submitted ? "Opening Mail..." : "Send"}</span>
                    <Send size={14} />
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
