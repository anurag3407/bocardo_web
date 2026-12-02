"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/**
 * Swish-inspired full-bleed brand splash preloader featuring the original
 * Bocardo logo mark with clean entrance motion.
 */
export default function SplashLoader() {
  const [phase, setPhase] = useState<"visible" | "exiting" | "done">("visible");

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const holdMs = prefersReduced ? 350 : 1200;
    const exitMs = prefersReduced ? 200 : 480;

    const exitTimer = window.setTimeout(() => {
      setPhase("exiting");
    }, holdMs);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, holdMs + exitMs);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#00C2E8] overflow-hidden select-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === "exiting"
          ? "opacity-0 -translate-y-6 scale-[1.03] pointer-events-none"
          : "opacity-100 translate-y-0 scale-100"
      }`}
    >
      {/* Ambient brand radial glows (bluish-teal + subtle lime & yellow aura) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(11,220,252,0.75),#00A9CE_75%)] pointer-events-none" />
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#9EFD21]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#FFCC02]/20 blur-3xl pointer-events-none" />

      {/* Centered Swish-style lockup with original Bocardo logo */}
      <div className="relative z-10 flex flex-col items-center gap-5">
        <div className="relative flex items-center justify-center animate-splash-logo">
          {/* Concentric pulse halo behind original emblem */}
          <span className="absolute inset-0 -m-3 rounded-full bg-white/35 animate-splash-halo pointer-events-none" />

          {/* Subtle brand sparkle accents */}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="absolute -top-2 -left-4 text-[#FFCC02] animate-sparkle drop-shadow-sm"
          >
            <path
              d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
              fill="currentColor"
            />
          </svg>
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            className="absolute -bottom-1 -right-3 text-[#9EFD21] animate-sparkle"
            style={{ animationDelay: "0.35s" }}
          >
            <path
              d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
              fill="currentColor"
            />
          </svg>

          <span className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white p-2 shadow-[0_22px_50px_rgba(7,24,34,0.24)] flex items-center justify-center overflow-hidden">
            <Image
              src="/logo-circle.png"
              alt="Bocardo"
              width={104}
              height={104}
              priority
              className="object-contain w-full h-full"
            />
          </span>
        </div>

        <div className="flex items-center gap-2 animate-splash-wordmark">
          <span className="text-4xl sm:text-5xl font-black tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.08)]">
            bocardo
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFCC02] animate-splash-dot" />
        </div>
      </div>
    </div>
  );
}
