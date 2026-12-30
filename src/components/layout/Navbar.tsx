"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_IDENTITY } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/shared/SmoothScrollProvider";
import { MagneticPillButton } from "@/components/shared/MagneticPillButton";
import { useContactModal } from "@/components/shared/ContactModalContext";

/**
 * Minimalist Elena Voss–style fixed header:
 * left two-tone wordmark, unobtrusive nav links, right `• Get in Touch` pill CTA,
 * slides out on scroll down and returns with backdrop-blur on scroll up.
 */
export function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const { openModal } = useContactModal();
  const [activeId, setActiveId] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastYRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 40);

      if (currentY < 180) {
        setActiveId("");
      }

      if (currentY > 140 && currentY > lastYRef.current && !mobileOpen) {
        setHidden(true);
      } else {
        setHidden(false);
      }

      lastYRef.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobileOpen]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-38% 0px -48% 0px", threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{
          y: hidden ? -110 : 0,
          opacity: 1,
        }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter] duration-500 ${
          scrolled
            ? "bg-[#070707]/65 backdrop-blur-lg"
            : "bg-transparent backdrop-blur-none"
        }`}
      >
        <div className="mx-auto flex h-[86px] w-full items-center justify-between px-6 md:px-[4vw]">
          {/* Elena Voss-style two-tone uppercase wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              scrollTo(0);
            }}
            className="group inline-flex items-baseline text-lg font-normal tracking-[-0.02em] uppercase sm:text-2xl"
          >
            <span className="text-white">{SITE_IDENTITY.firstName}</span>
            <span className="text-white/45 transition-colors duration-300 group-hover:text-white/80">
              {SITE_IDENTITY.lastName}
            </span>
          </a>

          {/* Unobtrusive navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`editorial-link py-1 text-sm tracking-[-0.01em] transition-colors duration-300 ${
                    isActive
                      ? "text-white"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Pill CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <MagneticPillButton
                onClick={openModal}
                variant="light"
                className="!px-7 !py-3 text-sm"
              >
                Get in Touch
              </MagneticPillButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md md:hidden"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#070707]/96 px-6 pt-28 pb-10 backdrop-blur-2xl md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="flex items-baseline justify-between border-b border-white/15 pb-4 text-3xl font-normal tracking-[-0.02em] text-white"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-white/45">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="space-y-4">
              <MagneticPillButton
                onClick={() => {
                  setMobileOpen(false);
                  openModal();
                }}
                variant="light"
                className="w-full"
              >
                Get in Touch
              </MagneticPillButton>
              <p className="text-center font-mono text-[11px] tracking-[0.16em] text-white/50 uppercase">
                {SITE_IDENTITY.availability}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
