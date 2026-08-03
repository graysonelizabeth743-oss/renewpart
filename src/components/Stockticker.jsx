"use client";

import { useEffect, useState } from "react";
import { ArrowUp, ArrowDown, Minus, TrendingUp } from "lucide-react";

/**
 * StockTicker — continuously auto-scrolling live stock-price strip for
 * Renewpart. Sits as its own thin section on the landing page — e.g.
 * right below TrustBar.
 * Stack: Next.js + Tailwind CSS + lucide-react
 *
 * DATA SOURCE — Twelve Data (https://twelvedata.com)
 * Free tier: 800 API credits/day, 8 requests/minute, no credit card.
 * Each symbol in a /quote call costs 1 credit, and Twelve Data's
 * /quote endpoint accepts a comma-separated symbol list in a single
 * request (so all 8 tickers below = 1 request = 8 credits, not 8
 * separate requests) — that's what keeps this within the free tier.
 *
 * Sign up at https://twelvedata.com/pricing, then set:
 *
 *   NEXT_PUBLIC_TWELVE_DATA_API_KEY=your_key_here
 *
 * in .env.local, and restart your dev server (Next.js only reads
 * env files at startup, not on hot reload).
 *
 * ⚠️ PRODUCTION NOTE: this fetches directly from the browser using a
 * NEXT_PUBLIC_ key, which means the key — and your daily credit
 * budget — is visible to and shared across every visitor. Fine for a
 * demo or low-traffic page; NOT fine once you have real traffic,
 * since many concurrent visitors polling independently will exhaust
 * 800 credits/day almost immediately. For production, move this
 * fetch into a small server route (e.g. app/api/quotes/route.js)
 * that holds the key server-side, polls Twelve Data once, and caches
 * the result for all visitors to share — then have this component
 * poll your own route instead of Twelve Data directly.
 *
 * Without a key, the ticker falls back to a simulated demo walk, and
 * says so in its own label rather than presenting invented numbers
 * as real market data.
 */

const SYMBOLS = [
  { symbol: "AAPL", name: "Apple" },
  { symbol: "MSFT", name: "Microsoft" },
  { symbol: "GOOGL", name: "Alphabet" },
  { symbol: "AMZN", name: "Amazon" },
  { symbol: "NVDA", name: "NVIDIA" },
  { symbol: "TSLA", name: "Tesla" },
  { symbol: "META", name: "Meta" },
  { symbol: "JPM", name: "JPMorgan" },
];

// Only used as a starting point for the simulated demo fallback —
// never displayed as if it were a live quote.
const DEMO_BASE_PRICES = {
  AAPL: 227.5,
  MSFT: 421.3,
  GOOGL: 175.8,
  AMZN: 186.4,
  NVDA: 134.2,
  TSLA: 248.9,
  META: 563.1,
  JPM: 231.6,
};

// One request/minute keeps 8-symbol batches (8 credits/call) well
// inside the 800-credit/day and 8-request/minute free-tier limits.
const POLL_MS = 60_000;
const API_KEY = process.env.NEXT_PUBLIC_TWELVE_DATA_API_KEY;
const hasApiKey = Boolean(API_KEY);
const SYMBOL_LIST = SYMBOLS.map((s) => s.symbol).join(",");

function formatPrice(value) {
  return typeof value === "number" ? value.toFixed(2) : "—";
}

function formatPercent(value) {
  if (typeof value !== "number") return "—";
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

function TickerItem({ symbol, name, price, changePercent }) {
  const direction =
    changePercent > 0 ? "up" : changePercent < 0 ? "down" : "flat";
  const DirectionIcon =
    direction === "up" ? ArrowUp : direction === "down" ? ArrowDown : Minus;
  const toneClass =
    direction === "up"
      ? "text-emerald-400"
      : direction === "down"
        ? "text-rose-400"
        : "text-slate-400";

  return (
    <div className="flex shrink-0 items-center gap-2.5 px-6 py-3 whitespace-nowrap">
      <div className="flex flex-col leading-tight">
        <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
          {symbol}
        </span>
        <span className="text-[10px] text-slate-500">{name}</span>
      </div>
      <span className="text-sm font-semibold tabular-nums text-white">
        ${formatPrice(price)}
      </span>
      <span
        className={`flex items-center gap-0.5 text-xs font-semibold tabular-nums ${toneClass}`}
      >
        <DirectionIcon className="h-3 w-3" aria-hidden="true" />
        {formatPercent(changePercent)}
      </span>
      <span
        aria-hidden="true"
        className="ml-3 h-1 w-1 rounded-full bg-slate-700"
      />
    </div>
  );
}

export default function StockTicker() {
  const [quotes, setQuotes] = useState(null); // { AAPL: { price, changePercent }, ... }
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let demoPrices = { ...DEMO_BASE_PRICES };

    async function fetchLiveQuotes() {
      try {
        const res = await fetch(
          `https://api.twelvedata.com/quote?symbol=${SYMBOL_LIST}&apikey=${API_KEY}`,
        );
        if (!res.ok) {
          throw new Error(`Quote batch fetch failed: ${res.status} ${res.statusText}`);
        }
        const data = await res.json();

        // Twelve Data returns a keyed object when multiple symbols are
        // requested ({ AAPL: {...}, MSFT: {...} }), but a single flat
        // quote object when only one symbol is requested — normalize
        // to the keyed shape either way.
        const bySymbol =
          SYMBOLS.length > 1 && !data.symbol ? data : { [data.symbol]: data };

        if (data.status === "error" || data.code >= 400) {
          throw new Error(data.message || "Twelve Data returned an error");
        }

        const next = {};
        SYMBOLS.forEach(({ symbol }) => {
          const q = bySymbol[symbol];
          if (!q || q.status === "error") return;
          const price = Number(q.close);
          const changePercent = Number(q.percent_change);
          if (Number.isFinite(price)) {
            next[symbol] = {
              price,
              changePercent: Number.isFinite(changePercent)
                ? changePercent
                : 0,
            };
          }
        });

        if (cancelled) return;
        if (Object.keys(next).length > 0) {
          setQuotes(next);
          setError(false);
        } else {
          setError(true);
        }
      } catch (err) {
        console.error("Failed to fetch stock quotes:", err);
        if (!cancelled) setError(true);
      }
    }

    function stepDemoQuotes() {
      const next = {};
      SYMBOLS.forEach(({ symbol }) => {
        const prev = demoPrices[symbol];
        // Small random walk, roughly ±0.4% per tick.
        const drift = prev * (Math.random() * 0.008 - 0.004);
        const price = Math.max(1, prev + drift);
        const changePercent = ((price - prev) / prev) * 100;
        demoPrices[symbol] = price;
        next[symbol] = { price, changePercent };
      });
      if (!cancelled) setQuotes(next);
    }

    if (hasApiKey) {
      fetchLiveQuotes();
      const interval = setInterval(fetchLiveQuotes, POLL_MS);
      return () => {
        cancelled = true;
        clearInterval(interval);
      };
    }

    // No key configured — run the simulated demo walk instead.
    stepDemoQuotes();
    const interval = setInterval(stepDemoQuotes, 3000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  const items = quotes
    ? SYMBOLS.filter(({ symbol }) => quotes[symbol]?.price != null)
    : [];
  const loopItems = [...items, ...items];

  return (
    <section
      aria-label={hasApiKey ? "Live stock prices" : "Demo stock prices"}
      className="relative overflow-hidden bg-[#0F172A] border-y border-slate-800"
    >
      <div className="flex items-center">
        <div className="relative z-10 flex shrink-0 items-center gap-2 border-r border-slate-800 bg-[#0F172A] px-5 py-3">
          <TrendingUp className="h-4 w-4 text-blue-400" aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
            {hasApiKey ? "Markets" : "Markets (Demo)"}
          </span>
        </div>

        <div className="relative flex-1 overflow-hidden">
          {!quotes && !error ? (
            <div className="px-6 py-3 text-xs text-slate-500">
              Loading market data…
            </div>
          ) : error && !quotes ? (
            <div className="px-6 py-3 text-xs text-slate-500">
              Market data is temporarily unavailable.
            </div>
          ) : (
            <div className="flex w-max animate-[ticker-scroll_40s_linear_infinite] hover:[animation-play-state:paused]">
              {loopItems.map((item, index) => (
                <TickerItem
                  key={`${item.symbol}-${index}`}
                  symbol={item.symbol}
                  name={item.name}
                  price={quotes[item.symbol]?.price}
                  changePercent={quotes[item.symbol]?.changePercent}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes ticker-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
