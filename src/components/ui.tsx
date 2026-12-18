"use client";
import { motion, MotionConfig } from "framer-motion";
import Image from "next/image";
import { site } from "@/config/site.config";
import { useState, type ButtonHTMLAttributes, type ReactNode } from "react";

const variants = { primary: "bg-primary border-accent/60", accent: "bg-accent border-accent", book: "bg-book border-book" };
type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants; href?: string; arrow?: boolean };
export function Button({ variant = "primary", href, arrow, children, className = "", ...rest }: BtnProps) {
  const cls = `shadow-soft inline-flex min-h-12 items-center justify-center gap-4 rounded-full border text-white transition hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-60 ${arrow ? "py-1 pl-8 pr-1" : "px-8 py-3"} ${variants[variant]} ${className}`;
  const inner = <>{children}{arrow && <span aria-hidden className="grid size-11 place-items-center rounded-full bg-white text-xl text-primary">→</span>}</>;
  return href ? <a href={href} className={cls}>{inner}</a> : <button className={cls} {...rest}>{inner}</button>;
}

/* Tinted fallback sits underneath; a missing file hides the image and reveals it. */
export function Photo({ src, alt, width, height, className = "", priority }: { src: string; alt: string; width: number; height: number; className?: string; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative overflow-hidden bg-linear-to-br from-accent to-primary ${className}`}>
      {failed ? <span role="img" aria-label={alt} className="absolute inset-0" /> : (
        <Image src={src} alt={alt} width={width} height={height} priority={priority} onError={() => setFailed(true)}
          ref={(el) => { if (el?.complete && el.naturalWidth === 0) setFailed(true); }}
          className="absolute inset-0 size-full object-cover" />
      )}
    </div>
  );
}

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div className={className} initial={{ y: 20 }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>{children}</motion.div>
    </MotionConfig>
  );
}

const serif = { fontFamily: 'Georgia, "Times New Roman", serif' };
/* Transparent logo: hexagon mark with an optional wordmark (hidden on mobile). Colours follow `tone`. */
export function Logo({ tone = "light", markOnly = false }: { tone?: "light" | "dark"; markOnly?: boolean }) {
  const b = site.brand;
  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 ${tone === "light" ? "text-white" : "text-ink"}`}>
      <svg viewBox="0 0 100 112" aria-hidden className="h-11 w-auto shrink-0 sm:h-14 lg:h-16">
        <polygon points="50,10 89.8,33 89.8,79 50,102 10.2,79 10.2,33" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
        <polygon points="50,16 84.6,36 84.6,76 50,96 15.4,76 15.4,36" fill="none" strokeWidth="1.2" strokeLinejoin="round" className="stroke-accent" />
        <path d="M50 21q1 5 6 6-5 1-6 6-1-5-6-6 5-1 6-6Z" className="fill-accent" />
        <text x="50" y="68" textAnchor="middle" fontSize="29" fontWeight="700" fill="currentColor" style={serif}>{b.monogram}</text>
      </svg>
      {!markOnly && (
        <span className="flex flex-col leading-none">
          <span className="whitespace-nowrap text-[.95rem] tracking-[.12em] sm:text-lg sm:tracking-[.14em] lg:text-xl" style={serif}>{b.line1}</span>
          <span className={`mt-1 text-[.5rem] tracking-[.45em] sm:mt-1.5 sm:text-[.65rem] sm:tracking-[.5em] ${tone === "light" ? "text-white/80" : "text-accent"}`}>{b.line2}</span>
        </span>
      )}
    </span>
  );
}
