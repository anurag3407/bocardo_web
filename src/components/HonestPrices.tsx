"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { HONEST_PRICE_DISHES, DELIVERY_CITY, type HonestDish } from "@/data/content";

function BurstAccent({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      width="24"
      height="26"
      viewBox="0 0 24 26"
      fill="none"
      aria-hidden="true"
      className={`hidden sm:inline-block shrink-0 text-[#00C2E8] ${flip ? "scale-x-[-1]" : ""}`}
    >
      <path d="M21 6L9 10" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M21 13L5 13" stroke="#FFCC02" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M21 20L9 16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export default function HonestPrices() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>(HONEST_PRICE_DISHES[2].id);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const toggleReveal = (dish: HonestDish) => {
    setActiveId(dish.id);
    setRevealedIds((prev) => ({ ...prev, [dish.id]: !prev[dish.id] }));
  };

  const revealAll = () => {
    const allOpen = HONEST_PRICE_DISHES.every((d) => revealedIds[d.id]);
    if (allOpen) {
      setRevealedIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const d of HONEST_PRICE_DISHES) next[d.id] = true;
      setRevealedIds(next);
    }
  };

  const scrollByCards = (direction: -1 | 1) => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({
      left: direction * 280,
      behavior: "smooth",
    });
  };

  const allRevealed = HONEST_PRICE_DISHES.every((d) => revealedIds[d.id]);

  return (
    <section
      id="honest-prices"
      className="py-20 sm:py-28 bg-[#FAF9F6] overflow-hidden border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Centered Ownly-style headline */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center gap-3 sm:gap-5">
            <BurstAccent />
            <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-black tracking-tight text-[#071822] leading-[1.1]">
              <span className="text-[#00A9CE]">Honest Prices</span>, now in{" "}
              <span className="relative inline-block text-[#00A9CE]">
                {DELIVERY_CITY}
                <span
                  aria-hidden="true"
                  className="absolute left-0 -bottom-1 w-full h-1.5 rounded-full bg-[#FFCC02]"
                />
              </span>
            </h2>
            <BurstAccent flip />
          </div>

          <p className="mt-4 text-sm sm:text-base font-medium text-slate-600">
            Prices on Bocardo App vs Other Apps — tap any dish to reveal real menu pricing
          </p>

          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={revealAll}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-xs text-xs font-bold text-[#071822] hover:border-[#00C2E8] hover:bg-[#f0fbfd] transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#00A9CE]" />
              {allRevealed ? "Hide Bocardo prices" : "Reveal all Bocardo prices"}
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable horizontal card strip */}
      <div className="relative max-w-[1400px] mx-auto mt-10 sm:mt-14">
        {/* Desktop left/right scroll buttons */}
        <button
          type="button"
          onClick={() => scrollByCards(-1)}
          aria-label="Scroll dishes left"
          className="hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-white/95 border border-slate-200 shadow-md text-[#071822] hover:bg-[#00C2E8] hover:text-white hover:border-[#00C2E8] transition-colors absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-30 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => scrollByCards(1)}
          aria-label="Scroll dishes right"
          className="hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-white/95 border border-slate-200 shadow-md text-[#071822] hover:bg-[#00C2E8] hover:text-white hover:border-[#00C2E8] transition-colors absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-30 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div
          ref={scrollerRef}
          className="flex items-center gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar px-6 sm:px-12 lg:px-20 pt-12 pb-8"
        >
          {HONEST_PRICE_DISHES.map((item) => {
            const isActive = activeId === item.id;
            const isRevealed = Boolean(revealedIds[item.id]);
            const savings = item.otherAppPrice - item.bocardoPrice;

            return (
              <div
                key={item.id}
                className="relative snap-center shrink-0 flex flex-col items-center"
              >
                {/* Tooltip above the active card */}
                <div
                  className={`absolute -top-11 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap transition-all duration-300 ${
                    isActive
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-1 pointer-events-none"
                  }`}
                >
                  <div
                    className={`relative px-3.5 py-1.5 rounded-xl text-xs font-bold shadow-md ${
                      isRevealed
                        ? "bg-[#9EFD21] text-[#071822]"
                        : "bg-[#1a1d21] text-white"
                    }`}
                  >
                    {isRevealed
                      ? `You save ₹${savings} · Menu price!`
                      : "Click to reveal the Bocardo price"}
                    <span
                      aria-hidden="true"
                      className={`absolute left-1/2 -translate-x-1/2 -bottom-1.5 w-3 h-3 rotate-45 ${
                        isRevealed ? "bg-[#9EFD21]" : "bg-[#1a1d21]"
                      }`}
                    />
                  </div>
                </div>

                {/* Dish comparison card */}
                <button
                  type="button"
                  onClick={() => toggleReveal(item)}
                  aria-pressed={isRevealed}
                  className={`group relative text-left rounded-[26px] overflow-hidden cursor-pointer transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#00C2E8]/40 ${
                    isActive
                      ? "w-[235px] sm:w-[260px] h-[325px] sm:h-[360px] ring-2 ring-[#00C2E8] ring-offset-4 ring-offset-[#FAF9F6] shadow-[0_22px_45px_-15px_rgba(0,194,232,0.35)]"
                      : "w-[210px] sm:w-[230px] h-[290px] sm:h-[320px] opacity-95 hover:opacity-100 hover:-translate-y-1 shadow-md"
                  }`}
                >
                  {/* Food Image: monochrome by default like Ownly, blooms into color on reveal */}
                  <Image
                    src={item.image}
                    alt={`${item.dish} from ${item.restaurant}`}
                    fill
                    sizes="(max-width: 640px) 240px, 260px"
                    className={`object-cover transition-all duration-500 group-hover:scale-105 ${
                      isRevealed
                        ? "grayscale-0 contrast-100"
                        : "grayscale contrast-110 brightness-95"
                    }`}
                  />

                  {/* Top & bottom gradient scrims for crisp readability */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/15 to-black/45 pointer-events-none" />

                  {/* Top label: restaurant + dish */}
                  <div className="relative z-10 p-5 text-center">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white/80">
                      {item.restaurant}
                    </span>
                    <h3 className="mt-1.5 text-lg sm:text-xl font-black text-white leading-tight drop-shadow-xs">
                      {item.dish}
                    </h3>
                  </div>

                  {/* Bottom row: savings tag (when revealed) + price comparison pill */}
                  <div className="absolute inset-x-3.5 bottom-3.5 z-10 flex items-end justify-between gap-2">
                    {isRevealed ? (
                      <span className="px-2.5 py-1 rounded-full bg-[#FFCC02] text-[#071822] text-[11px] font-black shadow-sm">
                        Save ₹{savings}
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-xs text-white/90 text-[10px] font-semibold tracking-wide">
                        {item.tag}
                      </span>
                    )}

                    <div
                      className={`rounded-2xl px-3.5 py-2 shadow-lg transition-all duration-300 ${
                        isRevealed
                          ? "bg-[#9EFD21] text-[#071822] ring-2 ring-white"
                          : "bg-white/95 text-[#071822]"
                      }`}
                    >
                      {isRevealed ? (
                        <>
                          <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#071822]/75">
                            Bocardo
                          </span>
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-lg sm:text-xl font-black leading-none">
                              ₹{item.bocardoPrice}
                            </span>
                            <span className="text-[11px] font-bold line-through text-[#071822]/55">
                              ₹{item.otherAppPrice}
                            </span>
                          </div>
                        </>
                      ) : (
                        <>
                          <span className="block text-[10px] font-semibold text-slate-500">
                            Other apps
                          </span>
                          <span className="block text-lg sm:text-xl font-black leading-none mt-0.5">
                            ₹{item.otherAppPrice}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Subtle scroll hint bar on mobile */}
        <div className="mt-2 flex items-center justify-center gap-2 text-xs font-semibold text-slate-400">
          <span>Swipe or scroll horizontally</span>
          <span className="w-1 h-1 rounded-full bg-[#00C2E8]" />
          <span>{HONEST_PRICE_DISHES.length} local picks in {DELIVERY_CITY}</span>
        </div>
      </div>
    </section>
  );
}
