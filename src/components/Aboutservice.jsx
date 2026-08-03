"use client";

import {
  Landmark,
  Smartphone,
  ShieldCheck,
  PiggyBank,
} from "lucide-react";

/**
 * AboutServices — institutional narrative + branch/product imagery +
 * core solutions grid, combined into one cohesive section.
 * Stack: Next.js + Tailwind CSS + lucide-react
 */
const INFRASTRUCTURE_IMAGES = [
  {
    id: "branch",
    image:
      "https://images.unsplash.com/photo-1541354329998-f4d9a9f9297f?auto=format&fit=crop&w=1200&q=80",
    alt: "Modern bank branch interior with a advisor assisting a customer at a desk",
    caption: "In-Branch Advisory",
  },
  {
    id: "mobile",
    image:
      "https://images.unsplash.com/photo-1580519542036-c47de6196ba5?auto=format&fit=crop&w=1200&q=80",
    alt: "Person checking their banking app on a smartphone",
    caption: "Mobile & Online Banking",
  },
];

const SERVICES = [
  {
    id: "everyday",
    icon: Landmark,
    title: "Everyday Checking",
    description:
      "No-fee checking with early direct deposit, free transfers between accounts, and a debit card that locks in one tap.",
  },
  {
    id: "savings",
    icon: PiggyBank,
    title: "Savings That Grow",
    description:
      "Competitive APY on every dollar, automatic round-up savings, and goal-based buckets so your money has a job to do.",
  },
  {
    id: "digital",
    icon: Smartphone,
    title: "Banking On Your Terms",
    description:
      "Mobile check deposit, instant balance alerts, and a support team reachable by chat, phone, or in person.",
  },
  {
    id: "security",
    icon: ShieldCheck,
    title: "Security You Can Verify",
    description:
      "FDIC-insured deposits, 256-bit encryption, real-time fraud monitoring, and instant card freezing from the app.",
  },
];

export default function AboutServices() {
  return (
    <section
      aria-label="About Renewpart and core services"
      className="bg-white border-t border-[#E2E8F0]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-20 sm:py-24">
        {/* ---------- Layer 1: Institutional Narrative ---------- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-8 gap-x-16 items-start">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Personal &amp; Business Banking
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#0F172A] leading-[1.1]">
              Banking that fits how people actually manage money.
            </h2>
          </div>

          <div className="space-y-5 lg:pt-2">
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Renewpart brings straightforward checking, savings, and payments
              together in one account — no fine print, no surprise fees, and
              no waiting on hold to talk to someone who can actually help.
            </p>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Every account is backed by the same security and compliance
              standards our members have relied on for three decades, whether
              you're managing a household budget or running payroll.
            </p>
          </div>
        </div>

        {/* ---------- Layer 2: Dual Split-Image Showcase ---------- */}
        <div
          aria-label="Branch and digital banking"
          className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-px bg-[#E2E8F0] border border-[#E2E8F0] rounded-xl overflow-hidden shadow-sm"
        >
          {INFRASTRUCTURE_IMAGES.map((item) => (
            <figure
              key={item.id}
              className="relative bg-white group overflow-hidden"
            >
              <div className="aspect-[4/3] sm:aspect-[16/11] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>
              <figcaption className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/30 to-transparent flex items-end px-6 py-5">
                <span className="text-xs font-bold uppercase tracking-widest text-white">
                  {item.caption}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* ---------- Layer 3: Core Solutions Grid ---------- */}
        <div
          aria-label="Core services"
          className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#E2E8F0]"
        >
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className={`px-0 sm:px-8 py-10 border-[#E2E8F0] ${
                  index % 2 !== 0 ? "sm:border-l" : ""
                } ${index >= 2 ? "border-t sm:border-t-0" : ""} ${
                  index !== 0 ? "lg:border-l" : ""
                } lg:border-t-0`}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">
                  <Icon
                    className="h-5 w-5 text-blue-600"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-5 text-lg font-bold text-[#0F172A]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
