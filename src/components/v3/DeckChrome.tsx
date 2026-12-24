"use client";

import React from "react";
import { Check, AlertCircle } from "lucide-react";

export function LPWordmark({ dark = false }: { dark?: boolean }) {
  const ringColor = dark ? "#FFFFFF" : "#071D49";
  const accentBlue = dark ? "#3B82F6" : "#0038FF";
  return (
    <div className="flex items-center gap-3">
      <svg width="38" height="38" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        {/* Split-ring outer arcs matching Global AI brand mark */}
        <path
          d="M 10.2 31.8 A 16.5 16.5 0 0 1 29.8 8.6"
          stroke={ringColor}
          strokeWidth="6.2"
          strokeLinecap="butt"
        />
        <path
          d="M 37.8 16.2 A 16.5 16.5 0 0 1 18.2 39.4"
          stroke={ringColor}
          strokeWidth="6.2"
          strokeLinecap="butt"
        />
        {/* Electric royal blue center dot */}
        <circle cx="24" cy="24" r="7.2" fill={accentBlue} />
      </svg>
      <div className="flex items-baseline gap-1.5 leading-none tracking-[-0.03em]">
        <span
          className={`text-[26px] font-bold ${
            dark ? "text-white" : "text-[#071D49]"
          }`}
        >
          Global
        </span>
        <span
          className="text-[26px] font-bold"
          style={{ color: accentBlue }}
        >
          AI
        </span>
      </div>
    </div>
  );
}

export function SlideFrame({
  section,
  title,
  subtitle,
  num,
  dark = false,
  children,
}: {
  section: string;
  title: string;
  subtitle?: string;
  num: string;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden ${
        dark ? "canvas-grid-dark text-white" : "bg-white text-[#0a0b0f]"
      }`}
    >
      {/* Clean hairline top rail */}
      <header
        className={`flex h-[82px] shrink-0 items-center justify-between border-b px-[80px] ${
          dark ? "border-white/[0.09]" : "border-[#e5e7eb]"
        }`}
      >
        <div className="flex items-center gap-6">
          <LPWordmark dark={dark} />
          <span className={`h-6 w-px ${dark ? "bg-white/15" : "bg-[#e5e7eb]"}`} />
          <span
            className={`text-[15px] font-semibold uppercase tracking-[0.09em] ${
              dark ? "text-white/60" : "text-[#525866]"
            }`}
          >
            {section}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span
            className={`rounded-lg border px-3.5 py-1.5 text-[16px] font-semibold tabular-nums ${
              dark
                ? "border-white/14 bg-white/[0.05] text-white/85"
                : "border-[#e5e7eb] bg-[#f9fafb] text-[#111827]"
            }`}
          >
            {num} / 17
          </span>
        </div>
      </header>

      {/* Bold Readable Title Block */}
      <div className="px-[80px] pt-[38px]">
        <h1
          className={`text-[54px] font-semibold leading-[1.08] tracking-[-0.032em] ${
            dark ? "text-white" : "text-[#0a0b0f]"
          }`}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className={`mt-2 max-w-[1320px] text-[22px] font-normal leading-[1.4] ${
              dark ? "text-white/68" : "text-[#4b5563]"
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>

      {/* Main Content Slot */}
      <div className="relative flex-1 px-[80px] pb-[48px] pt-[28px]">{children}</div>
    </div>
  );
}

/**
 * Larger, sharper, conference-room-readable AI automation tree node
 */
export function ExecNode({
  x,
  y,
  label,
  meta,
  icon,
  status = "ok",
  accent = "#10b981",
  w = 236,
  h = 98,
  active = false,
}: {
  x: number;
  y: number;
  label: string;
  meta?: string;
  icon: React.ReactNode;
  status?: "ok" | "alert" | "none";
  accent?: string;
  w?: number;
  h?: number;
  active?: boolean;
}) {
  return (
    <div
      style={{ left: x, top: y, width: w, height: h }}
      className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-4 rounded-2xl border px-4.5 ${
        active
          ? "border-[#8b5cf6] bg-[#18142b] shadow-[0_0_0_1px_rgba(139,92,246,0.5),0_20px_44px_rgba(0,0,0,0.6)]"
          : "border-white/[0.14] bg-[#13161d] shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
      }`}
    >
      {/* Top/Bottom/Side Anchor Dots */}
      {status === "ok" && (
        <span
          style={{ backgroundColor: accent }}
          className="absolute -right-2.5 -top-2.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#090a0e] text-[#090a0e]"
        >
          <Check className="h-3.5 w-3.5" strokeWidth={3} />
        </span>
      )}
      {status === "alert" && (
        <span className="absolute -right-2.5 -top-2.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#090a0e] bg-[#f59e0b] text-[#090a0e]">
          <AlertCircle className="h-3.5 w-3.5" strokeWidth={3} />
        </span>
      )}

      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.05]">
        {icon}
      </div>
      <div className="min-w-0 leading-tight">
        <div className="truncate text-[17.5px] font-semibold tracking-[-0.015em] text-white">
          {label}
        </div>
        {meta && (
          <div className="mt-1 truncate text-[14px] font-medium text-white/58">
            {meta}
          </div>
        )}
      </div>
    </div>
  );
}
