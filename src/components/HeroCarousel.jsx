"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";

/**
 * HeroCarousel — image-led hero carousel for Renewpart.
 * Sits directly below the fixed Navbar, above the rest of the page content.
 * Stack: Next.js + Tailwind CSS + lucide-react
 */
const SLIDES = [
  {
    id: "trusted-since-1994",
    image:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?auto=format&fit=crop&w=1600&q=80",
    imageAlt:
      "Modern glass office building exterior representing institutional banking stability",
    eyebrow: "Est. 1994 · FDIC Insured",
    headline: "Banking built on three decades of trust",
    subheadline:
      "Renewpart anchors institutional and personal capital with bank-grade security, transparent fees, and advisors who actually pick up the phone.",
    primaryCta: { label: "Register", href: "/auth/sign-up" },
    secondaryCta: { label: "Login", href: "/auth/sign-in" },
  },
  {
    id: "student-capital",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1600&q=80",
    imageAlt:
      "Advisor and client reviewing finances together at a desk",
    eyebrow: "No monthly fees · Education-first",
    headline: "Accounts built for where you are now",
    subheadline:
      "Fee-free checking, education savings, and one-on-one advisory designed around real budgets, not brochures.",
    primaryCta: { label: "Register", href: "/auth/sign-up" },
    secondaryCta: { label: "Login", href: "/auth/sign-in" },
  },
];

const AUTOPLAY_MS = 7000;

export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);
  const count = SLIDES.length;

  const goTo = useCallback(
    (index) => setActive(((index % count) + count) % count),
    [count],
  );

  const goNext = useCallback(() => goTo(active + 1), [active, goTo]);
  const goPrev = useCallback(() => goTo(active - 1), [active, goTo]);

  // Autoplay — pauses on hover/focus and respects prefers-reduced-motion
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (paused || prefersReducedMotion) return undefined;

    timerRef.current = setInterval(goNext, AUTOPLAY_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused, goNext]);

  // Keyboard navigation for the whole region
  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") goNext();
    if (e.key === "ArrowLeft") goPrev();
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Renewpart highlights"
      className="relative w-full overflow-hidden bg-[#0F172A]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={handleKeyDown}
    >
      <div className="relative h-[600px] sm:h-[640px] lg:h-[700px]">
        {SLIDES.map((slide, index) => {
          const isActive = index === active;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}`}
              className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
                isActive
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <div className="relative w-full h-full flex items-center">
                {/* Photograph */}
                <div className="absolute inset-0 w-full h-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={slide.image}
                    alt={slide.imageAlt}
                    className="h-full w-full object-cover object-center lg:object-[85%_center]"
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/95 via-[#0F172A]/70 to-[#0F172A]/30 sm:bg-gradient-to-r sm:from-[#0F172A]/95 sm:via-[#0F172A]/75 sm:to-[#0F172A]/20" />
                </div>

                {/* Text content */}
                <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                  <div className="max-w-2xl text-left">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-900/40 backdrop-blur-md px-4 py-1.5 shadow-inner">
                      <ShieldCheck className="h-4 w-4 text-blue-400" />
                      <span className="text-[11px] font-bold uppercase tracking-widest text-slate-200">
                        {slide.eyebrow}
                      </span>
                    </div>

                    <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.15] tracking-tight text-white drop-shadow-sm">
                      {slide.headline}
                    </h2>

                    <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300 max-w-xl drop-shadow-md">
                      {slide.subheadline}
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row gap-4">
                      <a
                        href={slide.primaryCta.href}
                        tabIndex={isActive ? 0 : -1}
                        className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-blue-900/20 hover:bg-blue-700 transition-all duration-200"
                      >
                        {slide.primaryCta.label}
                      </a>
                      <a
                        href={slide.secondaryCta.href}
                        tabIndex={isActive ? 0 : -1}
                        className="inline-flex items-center justify-center rounded-xl border border-slate-400/60 bg-slate-900/20 backdrop-blur-sm px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 hover:border-white transition-all duration-200"
                      >
                        {slide.secondaryCta.label}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Arrows */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-4 lg:left-8 top-1/2 z-30 -translate-y-1/2 h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-slate-900/40 text-white backdrop-blur-md hover:bg-slate-900/60 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-4 lg:right-8 top-1/2 z-30 -translate-y-1/2 h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-slate-900/40 text-white backdrop-blur-md hover:bg-slate-900/60 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Indicators with autoplay progress */}
        <div className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3">
          {SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Go to slide ${index + 1}: ${slide.headline}`}
              aria-current={index === active}
              className="group relative h-2.5 w-8 overflow-hidden rounded-full bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <span
                className={`absolute inset-y-0 left-0 rounded-full bg-blue-500 transition-all ${
                  index === active
                    ? "w-full duration-[7000ms] ease-linear"
                    : "w-0"
                }`}
                style={
                  index === active && !paused
                    ? { transitionProperty: "width" }
                    : undefined
                }
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
