"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Loader2, X } from "lucide-react";
import { SITE_IDENTITY } from "@/data/portfolio";
import { useContactModal } from "./ContactModalContext";

/**
 * Translucent glassmorphic Get in Touch modal wired to POST /api/contact
 * with client/server validation, spam honeypot, and crisp status feedback.
 */
export function ContactModal() {
  const { isOpen, closeModal } = useContactModal();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot field
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, website }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
      };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to send message right now.");
        return;
      }

      setStatus("sent");
      setFeedback(data.message || "Message received — thank you for reaching out.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");

      window.setTimeout(() => {
        setStatus("idle");
        setFeedback("");
        closeModal();
      }, 2200);
    } catch {
      setStatus("error");
      setFeedback("Network error occurred. You can also reach out via email directly.");
    }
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

              {/* Right translucent pill-shaped glass inputs */}
              <form
                onSubmit={handleSubmit}
                className="space-y-4 lg:col-span-7"
              >
                {/* Invisible honeypot trap */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name*"
                  aria-label="Your Name"
                  disabled={status === "submitting"}
                  className="w-full rounded-full border border-white/20 bg-white/[0.08] px-6 py-4 text-sm text-white placeholder-white/50 backdrop-blur-md outline-none transition-colors focus:border-[#F16B0D] focus:bg-white/[0.12] disabled:opacity-60"
                />
                <input
                  type="email"
                  required
                  maxLength={160}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address*"
                  aria-label="Email Address"
                  disabled={status === "submitting"}
                  className="w-full rounded-full border border-white/20 bg-white/[0.08] px-6 py-4 text-sm text-white placeholder-white/50 backdrop-blur-md outline-none transition-colors focus:border-[#F16B0D] focus:bg-white/[0.12] disabled:opacity-60"
                />
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={160}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Subject*"
                  aria-label="Subject"
                  disabled={status === "submitting"}
                  className="w-full rounded-full border border-white/20 bg-white/[0.08] px-6 py-4 text-sm text-white placeholder-white/50 backdrop-blur-md outline-none transition-colors focus:border-[#F16B0D] focus:bg-white/[0.12] disabled:opacity-60"
                />
                <input
                  type="text"
                  required
                  minLength={8}
                  maxLength={3000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Your Message*"
                  aria-label="Your Message"
                  disabled={status === "submitting"}
                  className="w-full rounded-full border border-white/20 bg-white/[0.08] px-6 py-4 text-sm text-white placeholder-white/50 backdrop-blur-md outline-none transition-colors focus:border-[#F16B0D] focus:bg-white/[0.12] disabled:opacity-60"
                />

                {feedback && (
                  <p
                    role="status"
                    className={`px-2 text-xs ${
                      status === "error" ? "text-[#ff9c87]" : "text-white/90"
                    }`}
                  >
                    {feedback}
                  </p>
                )}

                <div className="flex justify-center pt-2 lg:justify-start">
                  <button
                    type="submit"
                    disabled={status === "submitting" || status === "sent"}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-12 py-3.5 text-sm font-normal text-[#111111] shadow-lg transition-transform duration-300 hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-75"
                  >
                    {status === "submitting" && (
                      <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                    )}
                    {status === "sent" && <Check size={15} aria-hidden="true" />}
                    <span>
                      {status === "submitting"
                        ? "Sending..."
                        : status === "sent"
                          ? "Sent"
                          : "Send"}
                    </span>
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
