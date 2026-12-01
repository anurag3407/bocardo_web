"use client";

import { useEffect, useState } from "react";
import BocardoAnimatedMark from "./BocardoAnimatedMark";

/**
 * Swish-inspired full-bleed brand splash preloader featuring the animated
 * Bocardo route-"B" logo in bluish-teal, lime green, and golden yellow.
 */
export default function SplashLoader() {
  const [phase, setPhase] = useState<"visible" | "exiting" | "done">("visible");

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const holdMs = prefersReduced ? 350 : 1250;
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
        phase === "exiting" ? "opacity-0 -translate-y-6 scale-[1.03] pointer-events-none" : "opacity-100 translate-y-0 scale-100"
      }`}
    >
      {/* Ambient brand radial glows (bluish-teal + subtle lime & yellow aura) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(11,220,252,0.75),#00A9CE_75%)] pointer-events-none" />
      <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#9EFD21]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#FFCC02]/20 blur-3xl pointer-events-none" />

      {/* Centered Swish-style lockup */}
      <div className="relative z-10 flex flex-col items-center gap-5 animate-splash-pop">
        <div className="relative flex items-center justify-center">
          {/* Subtle animated sparkle accent */}
          <svg
            width="22"
            height="22"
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
            width="16"
            height="16"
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

          <BocardoAnimatedMark size={98} animate className="drop-shadow-[0_18px_36px_rgba(7,24,34,0.22)]" />
        </div>

        <div className="flex items-center gap-2 animate-splash-wordmark">
          <span className="text-4xl sm:text-5xl font-black tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.08)]">
            bocardo
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFCC02] animate-splash-dot" />
        </div>

        {/* Minimalist Haldwani loading pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-xs border border-white/25 text-xs font-bold tracking-wider uppercase text-white/95">
          <span className="w-2 h-2 rounded-full bg-[#9EFD21] animate-pulse" />
          Haldwani&apos;s Honest Food App
        </div>
      </div>
    </div>
  );
}
