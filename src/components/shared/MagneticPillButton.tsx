"use client";

import { useRef, useState, type ReactNode } from "react";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface MagneticPillButtonProps {
  children: ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  variant?: "light" | "dark";
  showDot?: boolean;
  className?: string;
  ariaLabel?: string;
}

/**
 * Elena Voss signature Pill CTA featuring an inner dot and smooth flood fill on hover.
 */
export function MagneticPillButton({
  children,
  href,
  external = false,
  onClick,
  variant = "light",
  showDot = true,
  className = "",
  ariaLabel,
}: MagneticPillButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const { scrollTo } = useSmoothScroll();

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href && href.startsWith("#")) {
      e.preventDefault();
      scrollTo(href);
    }
    onClick?.();
  };

  const baseStyles =
    variant === "light"
      ? "bg-[#FFFFFF] text-[#111111] border border-[#FFFFFF] hover:text-[#FFFFFF] hover:border-white/25"
      : "bg-transparent text-[#FFFFFF] border border-white/25 hover:text-[#111111] hover:border-[#FFFFFF]";

  const floodColor =
    variant === "light" ? "bg-[#070707]/80 backdrop-blur-md" : "bg-[#FFFFFF]/90 backdrop-blur-md";

  const dotColor =
    variant === "light"
      ? "bg-[#070707] group-hover:bg-[#FFFFFF]"
      : "bg-[#FFFFFF] group-hover:bg-[#070707]";

  const sharedClasses = `pill-cta group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-normal tracking-[-0.01em] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${baseStyles} ${className}`;

  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
  };

  const innerContent = (
    <>
      <span className={`pill-flood ${floodColor}`} aria-hidden="true" />
      {showDot && (
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${dotColor}`}
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onClick={handleAnchorClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        aria-label={ariaLabel}
        className={sharedClasses}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      aria-label={ariaLabel}
      className={sharedClasses}
    >
      {innerContent}
    </button>
  );
}
