"use client";

import React from "react";

interface BrandHeaderProps {
  variant?: "light" | "dark";
  className?: string;
}

export function LeadPulseLogoMark({
  size = 48,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size * 0.82}
      viewBox="0 0 60 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="lpBarGrad" x1="0" y1="50" x2="60" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6D28D9" />
          <stop offset="55%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
      </defs>
      <rect x="2" y="34" width="7" height="12" rx="3.5" fill="url(#lpBarGrad)" />
      <rect x="13" y="26" width="7.5" height="20" rx="3.75" fill="url(#lpBarGrad)" />
      <rect x="25" y="18" width="8" height="28" rx="4" fill="url(#lpBarGrad)" />
      <rect x="37" y="10" width="8.5" height="36" rx="4.25" fill="url(#lpBarGrad)" />
      <rect x="49.5" y="2" width="8.5" height="44" rx="4.25" fill="url(#lpBarGrad)" />
    </svg>
  );
}

export function BrandHeader({ variant = "light", className = "" }: BrandHeaderProps) {
  const isDark = variant === "dark";
  return (
    <div className={`flex items-center gap-6 ${className}`}>
      <div className="flex items-center gap-4">
        <LeadPulseLogoMark size={64} />
        <div className="leading-none">
          <div
            className={`text-[46px] font-extrabold tracking-[-0.03em] ${
              isDark ? "text-white" : "text-[#090B2E]"
            }`}
          >
            LeadPulse
          </div>
          <div
            className={`mt-1 text-[19px] font-medium tracking-[-0.01em] ${
              isDark ? "text-white/80" : "text-[#33385A]"
            }`}
          >
            By Ayurrishi Global AI
          </div>
        </div>
      </div>

      <div
        className={`h-[66px] w-[2px] ${
          isDark ? "bg-white/35" : "bg-[#5B607A]/60"
        }`}
      />

      <div
        className={`text-[28px] font-medium leading-[1.2] tracking-[-0.01em] ${
          isDark ? "text-white/95" : "text-[#1E2346]"
        }`}
      >
        AI Business
        <br />
        Growth Platform
      </div>
    </div>
  );
}
