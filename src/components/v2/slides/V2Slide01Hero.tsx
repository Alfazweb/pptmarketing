"use client";

import React from "react";
import {
  GraduationCap,
  ShoppingCart,
  Home,
  BriefcaseMedical,
  Plane,
  Car,
  Factory,
  Building2,
  ArrowUpRight,
  ChevronRight,
  TrendingUp,
  Zap,
  ShieldCheck,
} from "lucide-react";
import { BrandLogo } from "@/components/v2/BrandMarks";

const INDUSTRIES = [
  { label: "EdTech", Icon: GraduationCap },
  { label: "E-Commerce", Icon: ShoppingCart },
  { label: "Real Estate", Icon: Home },
  { label: "Healthcare", Icon: BriefcaseMedical },
  { label: "Travel", Icon: Plane },
  { label: "Automotive", Icon: Car },
  { label: "B2B Mfg.", Icon: Factory },
  { label: "Agencies", Icon: Building2 },
];

export default function V2Slide01Hero() {
  return (
    <div className="bg-soft-dots relative h-full w-full overflow-hidden">
      {/* Ambient royal glows */}
      <div
        className="pointer-events-none absolute -top-48 right-0 h-[820px] w-[960px] rounded-full opacity-55 blur-[130px]"
        style={{ background: "radial-gradient(circle, #C4B5FD 0%, transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 h-[600px] w-[600px] rounded-full opacity-40 blur-[120px]"
        style={{ background: "radial-gradient(circle, #A7F3D0 0%, transparent 70%)" }}
      />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between px-[80px] pt-[52px]">
        <BrandLogo />
        <div className="flex items-center gap-3 rounded-full border border-violet-200 bg-white px-5 py-2.5 text-[16px] font-bold text-[#090B2E] shadow-sm">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
          By Ayurrishi Global AI · Live Revenue OS
        </div>
      </div>

      {/* Main Split Hero */}
      <div className="relative z-10 grid h-[710px] grid-cols-[1.05fr_0.95fr] items-center gap-12 px-[80px]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-violet-100 px-4 py-1.5 text-[15px] font-extrabold uppercase tracking-[0.12em] text-violet-700">
            <Zap className="h-4 w-4" /> Meta + Razorpay + Voice AI + WA AI
          </div>

          <h1 className="text-[96px] font-extrabold leading-[1.01] tracking-[-0.04em] text-[#090B2E]">
            10x Growth ka
            <br />
            <span
              className="italic pr-2"
              style={{
                background: "linear-gradient(90deg, #5B21B6 0%, #8B5CF6 55%, #10B981 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              AI Revenue OS
            </span>
          </h1>

          <p className="mt-7 max-w-[740px] text-[33px] font-medium leading-[1.35] text-slate-600">
            Leads se Bank Settlement tak — har company, har ad video aur 3 AM recovery,{" "}
            <b className="text-[#090B2E]">ek hi live system</b> mein.
          </p>

          <div className="mt-10 flex items-center gap-5">
            <div className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#6D28D9] to-[#4C1D95] px-9 py-4 text-[22px] font-extrabold text-white shadow-[0_16px_40px_rgba(109,40,217,0.38)]">
              Explore Live Deck <ArrowUpRight className="h-6 w-6" />
            </div>
            <div className="flex items-center gap-2 text-[18px] font-semibold text-slate-500">
              <ShieldCheck className="h-5 w-5 text-emerald-600" />
              Press <kbd className="rounded-md bg-white px-2 py-0.5 text-sm font-bold text-[#090B2E] border border-slate-200">Space</kbd> · <kbd className="rounded-md bg-white px-2 py-0.5 text-sm font-bold text-[#090B2E] border border-slate-200">P</kbd> Sales Guide
            </div>
          </div>
        </div>

        {/* Right Pure-Coded Floating Interactive Dashboard Widgets + 3D AI Robot */}
        <div className="relative h-[600px] w-full">
          {/* 3D AI Robot seamlessly blended on the lower-left */}
          <div className="pointer-events-none absolute -left-[95px] bottom-[30px] z-20 h-[430px] w-[420px]">
            <img
              src="/assets/slide1-robot.jpg"
              alt="LeadPulse 3D AI Assistant"
              className="h-full w-full object-contain mix-blend-multiply drop-shadow-[0_24px_40px_rgba(91,33,182,0.28)]"
            />
          </div>

          {/* Main Big Revenue Growth Card */}
          <div className="absolute right-0 top-[14px] z-10 w-[560px] rounded-[36px] border border-white bg-white/95 p-9 shadow-[0_32px_90px_rgba(76,29,149,0.18)] backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[16px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  Unified Revenue Growth
                </div>
                <div className="mt-1 text-[58px] font-extrabold leading-none tracking-[-0.03em] text-[#090B2E]">
                  ₹50,18,211
                </div>
              </div>
              <div className="flex items-center gap-1.5 rounded-2xl bg-emerald-100 px-4 py-2 text-[28px] font-extrabold text-emerald-600">
                <TrendingUp className="h-7 w-7" /> 10x
              </div>
            </div>

            {/* Animated SVG Curve + Bars */}
            <div className="relative mt-7 flex h-[220px] items-end justify-between gap-4 px-2">
              <svg viewBox="0 0 500 200" className="pointer-events-none absolute inset-0 h-full w-full z-10" fill="none">
                <path d="M 10 180 C 140 165, 290 110, 480 22" stroke="rgba(16,185,129,0.22)" strokeWidth="10" strokeLinecap="round" />
                <path d="M 10 180 C 140 165, 290 110, 480 22" stroke="#10B981" strokeWidth="7" strokeLinecap="round" className="cable-flow" />
                <circle cx="480" cy="22" r="9" fill="#10B981" />
              </svg>
              {[36, 54, 72, 98, 134, 168, 206].map((h, i) => (
                <div
                  key={i}
                  style={{ height: h, animationDelay: `${i * 80}ms` }}
                  className="bar-grow flex-1 rounded-t-xl bg-gradient-to-t from-[#5B21B6] via-[#7C3AED] to-[#A78BFA] opacity-90"
                />
              ))}
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5">
              <div>
                <div className="text-[12px] font-bold uppercase text-slate-400">Meta ROAS</div>
                <div className="text-[24px] font-extrabold text-violet-700">1.60x</div>
              </div>
              <div>
                <div className="text-[12px] font-bold uppercase text-slate-400">Conv. Rate</div>
                <div className="text-[24px] font-extrabold text-emerald-600">85.8%</div>
              </div>
              <div>
                <div className="text-[12px] font-bold uppercase text-slate-400">AI Queue</div>
                <div className="text-[24px] font-extrabold text-rose-500">37 Live</div>
              </div>
            </div>
          </div>

          {/* Floating Bottom-Left Mini Card: 3 AM AI Recovery */}
          <div className="absolute bottom-[18px] left-[2px] w-[360px] rounded-[26px] border border-violet-200 bg-[#0D0A1E] p-6 text-white shadow-[0_24px_60px_rgba(15,10,36,0.45)]">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-[12px] font-bold text-emerald-300">
                ● 3:00 AM AUTOPILOT
              </span>
              <span className="text-[13px] font-semibold text-white/50">Voice + WA</span>
            </div>
            <div className="mt-3 text-[24px] font-extrabold">₹55,463 Pool Active</div>
            <div className="mt-1 text-[15px] text-white/65">
              AI calls failed checkouts &amp; sends WhatsApp links instantly.
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Industries Pill Bar (inspired by Slide 1) */}
      <div className="absolute bottom-[46px] left-[80px] right-[80px] z-20 flex h-[112px] items-stretch overflow-hidden rounded-[32px] border border-violet-100 bg-white shadow-[0_18px_46px_rgba(91,33,182,0.12)]">
        <div
          className="flex w-[290px] shrink-0 items-center justify-between pl-8 pr-6 text-white"
          style={{
            background: "linear-gradient(135deg, #8B5CF6 0%, #5B21B6 100%)",
            clipPath: "polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%)",
          }}
        >
          <span className="text-[23px] font-extrabold leading-tight">
            Built for<br />All Industries
          </span>
          <ChevronRight className="mr-3 h-7 w-7" />
        </div>
        <div className="flex flex-1 items-center justify-around px-4">
          {INDUSTRIES.map(({ label, Icon }, i) => (
            <div
              key={label}
              className={`flex flex-1 flex-col items-center gap-1.5 ${
                i < INDUSTRIES.length - 1 ? "border-r border-slate-100" : ""
              }`}
            >
              <Icon className="h-7 w-7 text-[#090B2E]" strokeWidth={1.8} />
              <span className="text-[14px] font-bold text-slate-700">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
