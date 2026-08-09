"use client";

import { ShieldCheck } from "lucide-react";
import { FaLinkedinIn, FaXTwitter } from "react-icons/fa6";

// Centralized navigation & data hierarchy for easy editing
const FOOTER_NAVIGATION = {
  products: [
    { name: "Personal Checking", href: "#" },
    { name: "Savings & CDs", href: "#" },
    { name: "Business Banking", href: "#" },
    { name: "Loans & Credit Cards", href: "#" },
  ],
  company: [
    { name: "About Renewpart", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Security & Privacy", href: "#" },
    { name: "Newsroom", href: "#" },
  ],
  support: [
    { name: "Help Center", href: "#" },
    { name: "System Status", href: "#" },
    { name: "renewpartcustomerservice@gmail.com", href: "mailto:renewpartcustomerservice@gmail.com" },
    { name: "Financial Education", href: "#" },
  ],
  socials: [
    { name: "LinkedIn", href: "#", icon: FaLinkedinIn },
    { name: "Twitter", href: "#", icon: FaXTwitter },
  ],
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      aria-label="Renewpart footer"
      className="bg-[#0F172A] border-t border-slate-800 text-slate-400"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 pt-16 pb-12">
        {/* ---------- Main directory grid ---------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-slate-800">
          {/* Column 1: Brand & identity */}
          <div className="lg:col-span-2 max-w-sm">
            <div className="flex items-center gap-2.5 text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
                <ShieldCheck className="h-4 w-4 text-white" />
              </span>
              <span className="text-lg font-black tracking-tight uppercase">
                Renewpart
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Everyday checking, savings, and business banking with no hidden
              fees — backed by real support and bank-grade security.
            </p>

            {/* Social links */}
            <div className="mt-6 flex items-center gap-4">
              {FOOTER_NAVIGATION.socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    aria-label={`Follow Renewpart on ${social.name}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Products */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Products
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_NAVIGATION.products.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_NAVIGATION.company.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Support */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Support
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_NAVIGATION.support.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ---------- Regulatory & legal footnotes ---------- */}
        <div className="mt-12 space-y-6 text-[11px] leading-relaxed text-slate-500">
          <p>
            Renewpart is a financial technology company, not a bank. Banking
            services are provided by Renewpart's partner bank, Member FDIC.
            Deposits are FDIC-insured up to $250,000 per depositor, per
            ownership category.
          </p>
          <p>
            Renewpart's debit and credit cards are issued by its partner bank
            pursuant to a license and may be used everywhere the applicable
            network is accepted. Business banking products are subject to
            approval and applicable terms.
          </p>

          {/* Bottom copyright & terms */}
          <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p>&copy; {currentYear} Renewpart, Inc. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-slate-300 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-slate-300 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-slate-300 transition-colors">
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
