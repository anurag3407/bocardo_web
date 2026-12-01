import React from "react";

function NoSurgeSvg() {
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-28 h-24 shrink-0"
      aria-hidden="true"
    >
      {/* Storm cloud */}
      <path
        d="M30 44C21.7 44 15 37.5 15 29.5C15 22.3 20.4 16.3 27.4 15.2C30.4 8.6 37 4 44.8 4C54.9 4 63.2 11.8 64 21.7C70.2 22.6 75 27.9 75 34.4C75 39.7 70.7 44 65.4 44H30Z"
        fill="#FFFFFF"
        stroke="#071822"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Golden bolt inside cloud */}
      <path
        d="M47 21L39 33H46L43 43L54 29H47L47 21Z"
        fill="#FFCC02"
        stroke="#071822"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Animated rain drops */}
      <line
        x1="27"
        y1="52"
        x2="24"
        y2="62"
        stroke="#071822"
        strokeWidth="2.8"
        strokeLinecap="round"
        className="animate-rain-1"
      />
      <line
        x1="40"
        y1="54"
        x2="37"
        y2="64"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
        className="animate-rain-2"
      />
      <line
        x1="54"
        y1="52"
        x2="51"
        y2="62"
        stroke="#071822"
        strokeWidth="2.8"
        strokeLinecap="round"
        className="animate-rain-3"
      />
      {/* Steady locked price shield */}
      <g className="animate-gentle-bob">
        <path
          d="M84 36L108 44V63C108 77.5 97.6 88.8 84 93C70.4 88.8 60 77.5 60 63V44L84 36Z"
          fill="#9EFD21"
          stroke="#071822"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <text
          x="84"
          y="63"
          textAnchor="middle"
          fill="#071822"
          fontSize="13"
          fontWeight="900"
          fontFamily="system-ui, sans-serif"
        >
          ₹0
        </text>
        <text
          x="84"
          y="75"
          textAnchor="middle"
          fill="#071822"
          fontSize="7.5"
          fontWeight="800"
          fontFamily="system-ui, sans-serif"
          letterSpacing="0.6"
        >
          SURGE
        </text>
      </g>
    </svg>
  );
}

function NoFeesSvg() {
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-28 h-24 shrink-0"
      aria-hidden="true"
    >
      {/* Receipt body */}
      <g className="animate-gentle-bob">
        <path
          d="M24 12H80V86L72 80L64 86L56 80L48 86L40 80L32 86L24 80V12Z"
          fill="#FFFFFF"
          stroke="#071822"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Clean food line items */}
        <line x1="34" y1="26" x2="68" y2="26" stroke="#071822" strokeWidth="3" strokeLinecap="round" />
        <line x1="34" y1="37" x2="58" y2="37" stroke="#00C2E8" strokeWidth="3" strokeLinecap="round" />

        {/* Crossed-out fee line */}
        <rect x="33" y="48" width="38" height="14" rx="5" fill="#FFCC02" stroke="#071822" strokeWidth="2" />
        <text
          x="52"
          y="58"
          textAnchor="middle"
          fill="#071822"
          fontSize="8.5"
          fontWeight="900"
          fontFamily="system-ui, sans-serif"
        >
          FEES
        </text>
        <line
          x1="31"
          y1="62"
          x2="73"
          y2="47"
          stroke="#071822"
          strokeWidth="3.2"
          strokeLinecap="round"
          className="animate-slash-draw"
        />
      </g>

      {/* Popping ₹0 verified badge */}
      <g className="animate-check-pop">
        <circle cx="90" cy="64" r="19" fill="#00C2E8" stroke="#071822" strokeWidth="3" />
        <text
          x="90"
          y="69"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="14"
          fontWeight="900"
          fontFamily="system-ui, sans-serif"
        >
          ₹0
        </text>
      </g>

      {/* Sparkle accents */}
      <path
        d="M98 18L100 24L106 26L100 28L98 34L96 28L90 26L96 24L98 18Z"
        fill="#FFFFFF"
        stroke="#071822"
        strokeWidth="1.5"
        className="animate-sparkle"
      />
    </svg>
  );
}

function MenuPricingSvg() {
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-28 h-24 shrink-0"
      aria-hidden="true"
    >
      {/* Open restaurant menu */}
      <rect
        x="16"
        y="16"
        width="56"
        height="70"
        rx="10"
        fill="#FFFFFF"
        stroke="#071822"
        strokeWidth="3"
      />
      <rect x="24" y="26" width="40" height="12" rx="4" fill="#00C2E8" stroke="#071822" strokeWidth="2" />
      <text
        x="44"
        y="35"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="8"
        fontWeight="900"
        fontFamily="system-ui, sans-serif"
        letterSpacing="0.8"
      >
        MENU
      </text>
      <line x1="25" y1="49" x2="54" y2="49" stroke="#071822" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="61" cy="49" r="2.2" fill="#071822" />
      <line x1="25" y1="60" x2="50" y2="60" stroke="#071822" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="61" cy="60" r="2.2" fill="#071822" />
      <line x1="25" y1="71" x2="46" y2="71" stroke="#00C2E8" strokeWidth="2.8" strokeLinecap="round" />

      {/* Swinging price-match tag */}
      <g className="animate-tag-swing">
        <path
          d="M72 28H98L108 42V76C108 79.3 105.3 82 102 82H72C68.7 82 66 79.3 66 76V34C66 30.7 68.7 28 72 28Z"
          fill="#9EFD21"
          stroke="#071822"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="87" cy="39" r="3.5" fill="#FFFFFF" stroke="#071822" strokeWidth="2" />
        <text
          x="87"
          y="58"
          textAnchor="middle"
          fill="#071822"
          fontSize="11"
          fontWeight="900"
          fontFamily="system-ui, sans-serif"
        >
          1:1
        </text>
        <text
          x="87"
          y="70"
          textAnchor="middle"
          fill="#071822"
          fontSize="7.5"
          fontWeight="800"
          fontFamily="system-ui, sans-serif"
        >
          SAME
        </text>
      </g>

      {/* Checkmark seal */}
      <g className="animate-check-pop">
        <circle cx="102" cy="20" r="10" fill="#00C2E8" stroke="#071822" strokeWidth="2.5" />
        <path
          d="M97.5 20.5L100.5 23.5L106.5 17"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

const FEATURES = [
  {
    step: "01 · ALWAYS STEADY",
    title: "No surge charge",
    text: "Rainstorms, weekend rush, or late-night cravings — our delivery rates never spike. Pay the exact same fair fare no matter the weather or hour.",
    footerNote: "Flat rates · Rain or shine",
    bgClass: "bg-[#00C2E8] bg-gradient-to-br from-[#19D4F8] via-[#00C2E8] to-[#00A8CC]",
    pillClass: "bg-white/90 text-[#071822]",
    footerClass: "bg-[#071822]/10 text-[#071822] border-[#071822]/10",
    Illustration: NoSurgeSvg,
  },
  {
    step: "02 · ZERO HIDDEN CUTS",
    title: "No processing fees",
    text: "Skip the sneaky platform fees, packing surcharges, and surprise checkout add-ons. What you see on your meal total is genuinely all you pay.",
    footerNote: "₹0 platform fee · Every order",
    bgClass: "bg-[#9EFD21] bg-gradient-to-br from-[#B5FF4D] via-[#9EFD21] to-[#87E60E]",
    pillClass: "bg-[#071822] text-white",
    footerClass: "bg-[#071822]/10 text-[#071822] border-[#071822]/10",
    Illustration: NoFeesSvg,
  },
  {
    step: "03 · HONEST MENUS",
    title: "Menu pricing",
    text: "Every biryani, pizza, and chai is listed at the exact same price printed on the restaurant's dine-in menu. Zero inflated dish markups, ever.",
    footerNote: "100% dine-in menu rate",
    bgClass: "bg-[#FFCC02] bg-gradient-to-br from-[#FFD93B] via-[#FFCC02] to-[#F0BA00]",
    pillClass: "bg-white/95 text-[#071822]",
    footerClass: "bg-[#071822]/10 text-[#071822] border-[#071822]/10",
    Illustration: MenuPricingSvg,
  },
];

export default function Features() {
  return (
    <section id="why-bocardo" className="py-24 sm:py-32 bg-white scroll-mt-8">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00C2E8]/12 text-[#0086A3] text-xs font-extrabold uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-[#00C2E8]" />
              Built for Haldwani
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-black tracking-tight text-[#071822] max-w-3xl leading-[1.08]">
              Why people order with Bocardo
            </h2>
          </div>
          <p className="text-base sm:text-lg text-slate-500 max-w-md leading-relaxed">
            No inflated prices, no surprise checkout math — just great local food delivered straight.
          </p>
        </div>

        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {FEATURES.map(({ step, title, text, footerNote, bgClass, pillClass, footerClass, Illustration }) => (
            <article
              key={title}
              className={`group relative rounded-[32px] p-8 lg:p-9 text-[#071822] ${bgClass} shadow-[0_20px_45px_-20px_rgba(7,24,34,0.22)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_55px_-18px_rgba(7,24,34,0.28)] flex flex-col justify-between overflow-hidden`}
            >
              {/* Subtle top-right gloss arc */}
              <div
                aria-hidden="true"
                className="absolute -right-12 -top-12 w-44 h-44 rounded-full bg-white/20 pointer-events-none transition-transform duration-500 group-hover:scale-110"
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`inline-block whitespace-nowrap px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider shadow-xs ${pillClass}`}
                  >
                    {step}
                  </span>
                  <Illustration />
                </div>

                <h3 className="mt-6 text-2xl sm:text-[1.75rem] font-black tracking-tight leading-tight text-[#071822]">
                  {title}
                </h3>
                <p className="mt-3.5 text-[15px] sm:text-base font-medium text-[#071822]/85 leading-relaxed">
                  {text}
                </p>
              </div>

              <div
                className={`relative z-10 mt-8 inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full border text-xs font-extrabold tracking-wide ${footerClass}`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#071822]" />
                {footerNote}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
