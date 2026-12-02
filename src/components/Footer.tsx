import React from "react";
import Image from "next/image";
import { MapPin, ArrowUpRight } from "lucide-react";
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
          {/* Brand, current rollout badge & app download */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-3.5 bg-white/95 backdrop-blur-xs pl-2.5 pr-5 py-2 rounded-full shadow-sm">
              <span className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center shrink-0">
                <Image
                  src="/logo-circle.png"
                  alt="Bocardo Logo"
                  width={40}
                  height={40}
                  className="object-contain w-full h-full"
                />
              </span>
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

            {/* Current delivery rollout callout */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-[#9EFD21] text-[#071822] shadow-sm border border-[#071822]/10">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#071822] opacity-40" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#071822]" />
              </span>
              <MapPin className="w-4 h-4 shrink-0" />
              <span className="text-sm font-extrabold tracking-tight">
                Currently delivering in {DELIVERY_CITY}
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

        {/* Clean Swish-inspired giant tonal watermark */}
        <div className="pt-12 sm:pt-16 pb-8 sm:pb-10 flex items-center justify-center">
          <div
            aria-hidden="true"
            className="w-full text-center font-black tracking-[-0.05em] leading-[0.85] text-[20vw] sm:text-[9.5rem] lg:text-[13rem] text-[#071822]/[0.09] select-none pointer-events-none"
          >
            bocardo
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-6 border-t border-[#071822]/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-[#071822]/75">
          <p>© {new Date().getFullYear()} Bocardo Technologies India Pvt. Ltd. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#FFCC02] border border-[#071822]/20" />
            Honest food delivery · Zero hidden fees
          </p>
        </div>
      </div>
    </footer>
  );
}
