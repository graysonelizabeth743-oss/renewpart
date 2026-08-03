"use client";

import { Users, ShieldCheck, Star, Headset } from "lucide-react";

/**
 * TrustBar — slim credibility strip for Renewpart.
 * Sits directly below the HeroCarousel and above AboutServices: a
 * quick, scannable row of proof points (members, insured deposits,
 * app rating, support) that reinforces trust right after the hero's
 * CTA, before the page goes deeper into product detail.
 * Stack: Next.js + Tailwind CSS + lucide-react
 */
const STATS = [
  {
    id: "members",
    icon: Users,
    value: "2M+",
    label: "Members banking with us",
  },
  {
    id: "insured",
    icon: ShieldCheck,
    value: "$2.8B",
    label: "In FDIC-insured deposits",
  },
  {
    id: "rating",
    icon: Star,
    value: "4.9/5",
    label: "Average app store rating",
  },
  {
    id: "support",
    icon: Headset,
    value: "24/7",
    label: "Real human support",
  },
];

export default function TrustBar() {
  return (
    <section
      aria-label="Renewpart by the numbers"
      className="bg-white border-b border-slate-100"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-2 gap-y-8 gap-x-4 sm:grid-cols-4 sm:gap-x-6">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:text-left sm:gap-3"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50">
                  <Icon
                    className="h-5 w-5 text-blue-600"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </span>
                <div className="mt-2.5 sm:mt-0">
                  <p className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0F172A]">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm text-slate-500 leading-snug">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
