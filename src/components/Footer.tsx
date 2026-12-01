import React from "react";
import { MapPin, ArrowUpRight } from "lucide-react";
import BocardoAnimatedMark from "./BocardoAnimatedMark";
import StoreButtons from "./StoreButtons";
import { DELIVERY_CITY } from "@/data/content";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#00C2E8] text-[#071822] rounded-t-[36px] sm:rounded-t-[56px] pt-20 sm:pt-28 pb-28 sm:pb-12">
      {/* Ambient brand highlights */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(158,253,33,0.22),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(255,204,2,0.18),transparent_50%)] pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Spacious Top Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 pb-16 sm:pb-20 border-b border-[#071822]/12">
          {/* Brand, Haldwani live badge & app download */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-3.5 bg-white/95 backdrop-blur-xs pl-2.5 pr-5 py-2 rounded-full shadow-sm">
              <BocardoAnimatedMark size={42} animate={false} />
              <div className="flex items-center gap-1.5">
                <span className="font-black text-2xl tracking-tight text-[#071822]">
                  bocardo
                </span>
                <span className="w-2 h-2 rounded-full bg-[#FFCC02]" />
              </div>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black tracking-tight leading-[1.08] text-[#071822] max-w-md">
              Real menu prices.
              <br />
              Zero nonsense.
            </h2>

            {/* Haldwani delivery callout */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-[#9EFD21] text-[#071822] shadow-sm border border-[#071822]/10">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#071822] opacity-40" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#071822]" />
              </span>
              <MapPin className="w-4 h-4 shrink-0" />
              <span className="text-sm font-extrabold tracking-tight">
                Delivering in {DELIVERY_CITY}
              </span>
            </div>

            <StoreButtons variant="dark" className="pt-1" />
          </div>

          {/* Spacious Navigation Columns */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-10 lg:pt-2">
            <div>
              <h3 className="text-xs font-black uppercase tracking-[0.16em] text-[#071822]/65">
                Explore
              </h3>
              <ul className="mt-5 space-y-3.5 text-base font-bold">
                <li>
                  <a
                    href="#honest-prices"
                    className="hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    Honest Prices
                  </a>
                </li>
                <li>
                  <a
                    href="#why-bocardo"
                    className="hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    Why Bocardo
                  </a>
                </li>
                <li>
                  <a
                    href="#download"
                    className="hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    Get the App
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-black uppercase tracking-[0.16em] text-[#071822]/65">
                Our Promise
              </h3>
              <ul className="mt-5 space-y-3.5 text-base font-bold">
                <li>
                  <a href="#why-bocardo" className="hover:text-white transition-colors">
                    No Surge Charge
                  </a>
                </li>
                <li>
                  <a href="#why-bocardo" className="hover:text-white transition-colors">
                    No Processing Fees
                  </a>
                </li>
                <li>
                  <a href="#why-bocardo" className="hover:text-white transition-colors">
                    Menu Pricing
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-black uppercase tracking-[0.16em] text-[#071822]/65">
                Connect
              </h3>
              <ul className="mt-5 space-y-3.5 text-base font-bold">
                <li>
                  <a
                    href="https://instagram.com/bocardo.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    Instagram
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com/company/bocardo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    LinkedIn
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://twitter.com/bocardo_in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors inline-flex items-center gap-1"
                  >
                    X (Twitter)
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Swish-inspired spacious watermark showcase + original Bocardo stickers */}
        <div className="relative pt-14 sm:pt-20 pb-8 sm:pb-12 flex flex-col items-center justify-center">
          {/* Playful die-cut stickers */}
          <div
            style={{ "--sticker-rot": "-4deg" } as React.CSSProperties}
            className="hidden md:flex flex-col items-center bg-white border-[3px] border-[#071822] rounded-2xl px-4 py-2.5 shadow-[0_12px_24px_rgba(7,24,34,0.16)] absolute left-0 top-10 animate-sticker z-20"
          >
            <span className="px-2.5 py-0.5 rounded-full bg-[#FFCC02] border border-[#071822] text-[10px] font-black uppercase tracking-wider text-[#071822]">
              ₹0 Surge · ₹0 Fees
            </span>
            <span className="mt-1 text-base font-black tracking-tight text-[#071822]">
              MENU PRICE ONLY
            </span>
          </div>

          <div
            style={{ "--sticker-rot": "3.5deg" } as React.CSSProperties}
            className="hidden md:flex items-center gap-2.5 bg-white border-[3px] border-[#071822] rounded-2xl px-4 py-2.5 shadow-[0_12px_24px_rgba(7,24,34,0.16)] absolute right-0 bottom-10 animate-sticker z-20"
          >
            <span className="w-8 h-8 rounded-xl bg-[#9EFD21] border border-[#071822] flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-[#071822]" strokeWidth={2.5} />
            </span>
            <div className="leading-tight">
              <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#0086A3]">
                Live Now
              </span>
              <span className="block text-sm font-black tracking-tight text-[#071822]">
                {DELIVERY_CITY}&apos;s Honest App
              </span>
            </div>
          </div>

          {/* Giant tonal watermark wordmark */}
          <div
            aria-hidden="true"
            className="w-full text-center font-black tracking-[-0.05em] leading-[0.85] text-[20vw] sm:text-[9.5rem] lg:text-[13rem] text-[#071822]/[0.09] select-none pointer-events-none"
          >
            bocardo
          </div>

          {/* Centered floating pill bar */}
          <div className="mt-4 sm:-mt-6 relative z-20 inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-[#071822] text-white text-[11px] sm:text-sm font-bold shadow-lg whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-[#9EFD21] shrink-0" />
            <span>Delivering in {DELIVERY_CITY}</span>
            <span className="text-white/40">·</span>
            <span className="text-[#FFCC02]">Menu Pricing Guaranteed</span>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-6 border-t border-[#071822]/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-[#071822]/75">
          <p>© {new Date().getFullYear()} Bocardo Technologies India Pvt. Ltd. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#FFCC02] border border-[#071822]/20" />
            Serving {DELIVERY_CITY} with honest pricing
          </p>
        </div>
      </div>
    </footer>
  );
}
