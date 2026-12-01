import React from "react";

interface BocardoAnimatedMarkProps {
  size?: number;
  animate?: boolean;
  className?: string;
}

/**
 * Vector reconstruction of the Bocardo route-"B" emblem with logo colors:
 * bluish-teal (#08d8f8), lime green (#9efd21), and golden yellow (#ffcc02).
 */
export default function BocardoAnimatedMark({
  size = 96,
  animate = true,
  className = "",
}: BocardoAnimatedMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer white ring */}
      <circle cx="60" cy="60" r="56" fill="#FFFFFF" />
      {/* Inner bluish-teal badge */}
      <circle cx="60" cy="60" r="47" fill="#08D8F8" />

      {/* Upper loop fill (logo greenish lime) */}
      <path
        d="M46 53 V37 C46 28 53 25 62 25 C70 25 74 30 74 37 C74 45 68 50 56 52 Z"
        fill="#9EFD21"
        className={animate ? "animate-loop-fill" : undefined}
      />

      {/* Lower loop fill (logo yellow) */}
      <path
        d="M46 54 L63 54 C74 54 80 60 80 67 C80 75 73 79 62 79 L46 79 Z"
        fill="#FFCC02"
        className={animate ? "animate-loop-fill" : undefined}
      />

      {/* Black road outline forming the 'B' & downward route */}
      <path
        d="M46 86 V37 C46 28 53 25 62 25 C70 25 74 30 74 37 C74 45 67 51 54 53 L46 54 M46 54 H63 C74 54 80 60 80 67 C80 75 73 79 62 79 H46"
        stroke="#0A0F14"
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animate ? "animate-road-draw" : undefined}
      />

      {/* Dashed white road center markings */}
      <path
        d="M46 84 V37 C46 28 53 25 62 25 C70 25 74 30 74 37 C74 45 67 51 54 53 L46 54 M46 54 H63 C74 54 80 60 80 67 C80 75 73 79 62 79 H46"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animate ? "animate-road-dash" : "opacity-90"}
      />

      {/* Downward route arrow */}
      <polygon points="46,96 38,83 54,83" fill="#0A0F14" />

      {/* Green route waypoint dot */}
      <circle cx="46" cy="54" r="3.4" fill="#9EFD21" stroke="#0A0F14" strokeWidth="1.2" />
    </svg>
  );
}
