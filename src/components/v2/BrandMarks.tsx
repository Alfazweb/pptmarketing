"use client";

import React from "react";
import { Check, AlertTriangle } from "lucide-react";

export function BrandLogo({ dark = false, size = "md" }: { dark?: boolean; size?: "sm" | "md" }) {
  const barW = size === "sm" ? 36 : 50;
  return (
    <div className="flex items-center gap-3.5">
      <svg width={barW} height={barW * 0.8} viewBox="0 0 60 48" fill="none">
        <defs>
          <linearGradient id="lpGradV2" x1="0" y1="48" x2="60" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6D28D9" />
            <stop offset="60%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
        </defs>
        <rect x="2" y="32" width="7" height="14" rx="3.5" fill="url(#lpGradV2)" />
        <rect x="13" y="24" width="7.5" height="22" rx="3.75" fill="url(#lpGradV2)" />
        <rect x="25" y="16" width="8" height="30" rx="4" fill="url(#lpGradV2)" />
        <rect x="37" y="9" width="8.5" height="37" rx="4.25" fill="url(#lpGradV2)" />
        <rect x="49.5" y="2" width="8.5" height="44" rx="4.25" fill="url(#lpGradV2)" />
      </svg>
      <div className="leading-none">
        <div
          className={`${
            size === "sm" ? "text-[24px]" : "text-[32px]"
          } font-extrabold tracking-[-0.03em] ${dark ? "text-white" : "text-[#090B2E]"}`}
        >
          LeadPulse
        </div>
        <div
          className={`mt-0.5 text-[13px] font-semibold ${
            dark ? "text-violet-200/75" : "text-slate-500"
          }`}
        >
          Revenue Intelligence OS
        </div>
      </div>
    </div>
  );
}

export function SlideTopBar({
  eyebrow,
  title,
  highlight,
  dark = false,
  num,
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  dark?: boolean;
  num: string;
}) {
  return (
    <div className="relative z-20 flex items-start justify-between px-[72px] pt-[42px]">
      <div>
        <div className="mb-2.5 flex items-center gap-3">
          <span
            className={`rounded-full px-3.5 py-1 text-[13px] font-extrabold uppercase tracking-[0.14em] ${
              dark
                ? "border border-violet-400/35 bg-violet-500/15 text-violet-200"
                : "border border-violet-200 bg-violet-100 text-violet-700"
            }`}
          >
            {eyebrow}
          </span>
        </div>
        <h1
          className={`text-[54px] font-extrabold leading-[1.06] tracking-[-0.035em] ${
            dark ? "text-white" : "text-[#090B2E]"
          }`}
        >
          {title}{" "}
          <span
            style={{
              background: dark
                ? "linear-gradient(90deg, #A78BFA 0%, #34D399 100%)"
                : "linear-gradient(90deg, #6D28D9 0%, #9333EA 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {highlight}
          </span>
        </h1>
      </div>

      <div className="flex items-center gap-4 pt-1">
        <BrandLogo dark={dark} size="sm" />
        <div
          className={`h-9 w-px ${dark ? "bg-white/15" : "bg-slate-200"}`}
        />
        <div
          className={`text-[24px] font-extrabold tabular-nums ${
            dark ? "text-white/60" : "text-slate-400"
          }`}
        >
          {num}
        </div>
      </div>
    </div>
  );
}

/**
 * Reusable n8n-style glossy square workflow node with connection ports & status badge!
 */
export function WorkflowNode({
  x,
  y,
  label,
  sub,
  icon,
  status = "ok",
  accent = "#34D399",
  size = 104,
  highlight = false,
  badgeText,
}: {
  x: number;
  y: number;
  label: string;
  sub?: string;
  icon: React.ReactNode;
  status?: "ok" | "warn" | "spin" | "none";
  accent?: string;
  size?: number;
  highlight?: boolean;
  badgeText?: string;
}) {
  return (
    <div
      style={{ left: x, top: y, width: size + 64 }}
      className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center"
    >
      <div
        style={{
          width: size,
          height: size,
          borderColor: highlight ? accent : "rgba(255,255,255,0.16)",
        }}
        className={`relative flex items-center justify-center rounded-[24px] border-2 bg-gradient-to-b from-[#23252d] to-[#17181f] shadow-[0_18px_40px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.12)] ${
          highlight ? "node-glow-final" : ""
        }`}
      >
        {/* Left & Right Connection Ports */}
        <span className="absolute -left-[6px] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-[#0b0c10] bg-slate-400" />
        <span className="absolute -right-[6px] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-[#0b0c10] bg-slate-400" />

        {badgeText && (
          <span
            style={{ backgroundColor: accent }}
            className="absolute -top-3 left-2 rounded-md px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-black shadow"
          >
            {badgeText}
          </span>
        )}

        {status === "ok" && (
          <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#0b0c10] bg-[#16C64F] text-white shadow-lg">
            <Check className="h-4 w-4" strokeWidth={3.2} />
          </span>
        )}
        {status === "warn" && (
          <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#0b0c10] bg-[#F59E0B] text-black shadow-lg">
            <AlertTriangle className="h-3.5 w-3.5" strokeWidth={3} />
          </span>
        )}
        {status === "spin" && (
          <span className="spin-slow absolute -right-2.5 -top-2.5 h-8 w-8 rounded-full border-[3px] border-cyan-400/25 border-t-cyan-300" />
        )}

        {icon}
      </div>

      <div className="mt-2.5 text-[16px] font-bold leading-tight text-white/95">
        {label}
      </div>
      {sub && (
        <div className="mt-0.5 text-[12.5px] font-medium text-white/50">
          {sub}
        </div>
      )}
    </div>
  );
}
