"use client";

import React from "react";

export function LeadPulseMark({ size = 34 }: { size?: number }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#5B21B6] shadow-[0_6px_18px_rgba(124,58,237,0.45)]"
    >
      <svg
        width={size * 0.62}
        height={size * 0.62}
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 13h4l3-7 4 12 3-5h4" />
      </svg>
    </div>
  );
}

export function SlideHeader({
  eyebrow,
  title,
  highlight,
  subtitle,
  dark = true,
  slideNum,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  dark?: boolean;
  slideNum: string;
}) {
  return (
    <header className="relative z-20 flex items-start justify-between px-[72px] pt-[46px]">
      <div className="max-w-[1440px]">
        <div className="mb-3 flex items-center gap-3">
          <span
            className={`rounded-full px-4 py-1 text-[16px] font-bold uppercase tracking-[0.12em] ${
              dark
                ? "border border-violet-400/35 bg-violet-500/15 text-violet-200"
                : "border border-violet-200 bg-violet-100 text-violet-700"
            }`}
          >
            {eyebrow}
          </span>
          <span
            className={`text-[15px] font-semibold tracking-[0.06em] uppercase ${
              dark ? "text-white/40" : "text-slate-400"
            }`}
          >
            LeadPulse · Revenue Intelligence OS
          </span>
        </div>

        <h1
          className={`text-[54px] font-extrabold leading-[1.06] tracking-[-0.03em] ${
            dark ? "text-white" : "text-[#0A0D2E]"
          }`}
        >
          {title}{" "}
          {highlight && (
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
          )}
        </h1>

        {subtitle && (
          <p
            className={`mt-2.5 text-[24px] font-medium ${
              dark ? "text-white/68" : "text-slate-600"
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-3.5 pt-1">
        <LeadPulseMark size={40} />
        <div className="text-right leading-tight">
          <div
            className={`text-[13px] font-bold uppercase tracking-[0.14em] ${
              dark ? "text-white/45" : "text-slate-400"
            }`}
          >
            Slide
          </div>
          <div
            className={`text-[28px] font-extrabold tabular-nums ${
              dark ? "text-white" : "text-[#0A0D2E]"
            }`}
          >
            {slideNum}
          </div>
        </div>
      </div>
    </header>
  );
}

export function BrowserFrame({
  src,
  alt,
  url,
  className = "",
  imgClassName = "",
  dark = true,
  badge,
}: {
  src: string;
  alt: string;
  url?: string;
  className?: string;
  imgClassName?: string;
  dark?: boolean;
  badge?: string;
}) {
  return (
    <div
      className={`group relative flex flex-col overflow-hidden rounded-[22px] border shadow-2xl ${
        dark
          ? "border-white/15 bg-[#0f0b1f] shadow-[0_28px_70px_rgba(0,0,0,0.55)]"
          : "border-slate-200/90 bg-white shadow-[0_24px_60px_rgba(76,29,149,0.16)]"
      } ${className}`}
    >
      <div
        className={`flex h-[38px] shrink-0 items-center gap-2 border-b px-4 ${
          dark ? "border-white/10 bg-[#18122f]" : "border-slate-100 bg-slate-50"
        }`}
      >
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
        <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]" />
        {url && (
          <div
            className={`ml-3 flex-1 truncate rounded-md px-3 py-0.5 text-[12px] font-medium ${
              dark ? "bg-white/5 text-white/55" : "bg-white text-slate-500 border border-slate-200/70"
            }`}
          >
            {url}
          </div>
        )}
        {badge && (
          <span className="ml-auto rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400">
            {badge}
          </span>
        )}
      </div>
      <div className="relative flex-1 overflow-hidden bg-slate-950">
        <img
          src={src}
          alt={alt}
          className={`h-full w-full object-cover object-top ${imgClassName}`}
        />
      </div>
    </div>
  );
}
