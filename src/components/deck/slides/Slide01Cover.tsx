"use client";

import React from "react";
import { ArrowRight, ShieldCheck, Zap, TrendingUp, Layers } from "lucide-react";
import { LeadPulseMark } from "@/components/deck/DeckUI";

export default function Slide01Cover() {
  return (
    <div className="bg-grid-dark relative h-full w-full overflow-hidden bg-[#070514] text-white">
      {/* Ambient glows */}
      <div
        className="pointer-events-none absolute -top-40 -left-24 h-[780px] w-[780px] rounded-full opacity-55 blur-[130px]"
        style={{ background: "radial-gradient(circle, #6D28D9 0%, transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute -bottom-52 -right-10 h-[820px] w-[820px] rounded-full opacity-40 blur-[140px]"
        style={{ background: "radial-gradient(circle, #10B981 0%, transparent 70%)" }}
      />

      {/* Animated electric background lines */}
      <svg
        viewBox="0 0 1920 1080"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
        fill="none"
      >
        <path d="M-40 260 Q 480 120 960 360 T 1980 200" stroke="#7C3AED" strokeWidth="2" strokeOpacity="0.35" />
        <path d="M-40 260 Q 480 120 960 360 T 1980 200" stroke="#A78BFA" strokeWidth="3" className="wire-current-slow" />
        <path d="M-40 820 Q 520 640 1040 840 T 1980 680" stroke="#10B981" strokeWidth="2" strokeOpacity="0.25" />
        <path d="M-40 820 Q 520 640 1040 840 T 1980 680" stroke="#34D399" strokeWidth="3" className="wire-current-slow" />
      </svg>

      {/* Top brand bar */}
      <div className="relative z-10 flex items-center justify-between px-[82px] pt-[54px]">
        <div className="flex items-center gap-4">
          <LeadPulseMark size={56} />
          <div>
            <div className="text-[34px] font-extrabold leading-none tracking-[-0.03em]">
              LeadPulse
            </div>
            <div className="mt-1 text-[16px] font-medium text-violet-200/75">
              By Ayurrishi Global AI
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-5 py-2.5 text-[16px] font-bold text-emerald-300">
          <span className="relative flex h-3 w-3">
            <span className="beacon-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />
          </span>
          LIVE ENTERPRISE REVENUE OS · 2026
        </div>
      </div>

      {/* Main split hero */}
      <div className="relative z-10 grid h-[820px] grid-cols-[1.08fr_0.92fr] items-center gap-12 px-[82px]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-violet-400/35 bg-violet-500/15 px-5 py-2 text-[17px] font-semibold text-violet-200">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            Meta Ads + Razorpay + Voice AI + WhatsApp AI
          </div>

          <h1 className="text-[92px] font-extrabold leading-[1.02] tracking-[-0.038em]">
            Stop Losing
            <br />
            Revenue in{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #A78BFA 0%, #34D399 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Blind Spots.
            </span>
          </h1>

          <p className="mt-7 max-w-[780px] text-[31px] font-medium leading-[1.36] text-white/75">
            One unified AI Operating System that connects every company, every ad, every payment, and recovers lost customers 24×7 — automatically.
          </p>

          {/* 4 live KPI pills */}
          <div className="mt-10 grid grid-cols-4 gap-4">
            {[
              { k: "₹50.18L+", l: "Synced Revenue", Icon: TrendingUp, c: "text-emerald-400" },
              { k: "24×7", l: "3 AM AI Recovery", Icon: Zap, c: "text-violet-300" },
              { k: "1.60x+", l: "Verified ROAS", Icon: ShieldCheck, c: "text-cyan-300" },
              { k: "10 → 1", l: "Tools Unified", Icon: Layers, c: "text-amber-300" },
            ].map(({ k, l, Icon, c }) => (
              <div
                key={l}
                className="rounded-2xl border border-white/12 bg-white/[0.05] px-5 py-4 backdrop-blur-md"
              >
                <Icon className={`mb-2 h-6 w-6 ${c}`} />
                <div className="text-[30px] font-extrabold leading-none">{k}</div>
                <div className="mt-1.5 text-[14px] font-semibold text-white/55">{l}</div>
              </div>
            ))}
          </div>

          <div className="mt-9 inline-flex items-center gap-3 text-[20px] font-bold text-violet-200">
            <span>Press</span>
            <kbd className="rounded-lg border border-white/25 bg-white/10 px-3 py-1 text-[16px]">
              Space
            </kbd>
            <span>or</span>
            <kbd className="rounded-lg border border-white/25 bg-white/10 px-3 py-1 text-[16px]">
              →
            </kbd>
            <span className="text-white/55 font-medium">to explore ·</span>
            <kbd className="rounded-lg border border-violet-400/40 bg-violet-500/20 px-3 py-1 text-[16px] text-violet-200">
              P
            </kbd>
            <span className="text-white/55 font-medium">for Sales Questions</span>
            <ArrowRight className="ml-1 h-5 w-5 text-emerald-400" />
          </div>
        </div>

        {/* Right Floating Layered Portal Preview */}
        <div className="relative flex h-[640px] items-center justify-center">
          <div className="float-gentle relative z-20 w-[760px] overflow-hidden rounded-[26px] border border-white/20 bg-[#120d26] shadow-[0_38px_100px_rgba(109,40,217,0.45)]">
            <div className="flex h-[36px] items-center gap-2 border-b border-white/10 bg-[#1a1335] px-4">
              <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
              <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
              <span className="h-3 w-3 rounded-full bg-[#28C840]" />
              <span className="ml-3 text-[12px] font-semibold text-white/55">
                leadpulse.ai/dashboard · Live Revenue Intelligence
              </span>
            </div>
            <img
              src="/portal/04-dashboard-unified.jpg"
              alt="LeadPulse Live Unified Dashboard"
              className="w-full object-cover"
            />
          </div>

          {/* Floating badge cards */}
          <div className="glow-pulse absolute -left-8 bottom-[78px] z-30 rounded-2xl border border-emerald-400/40 bg-[#0d1f1b]/95 px-5 py-3.5 shadow-2xl backdrop-blur-md">
            <div className="text-[12px] font-bold uppercase tracking-wider text-emerald-300">
              Gross Captured
            </div>
            <div className="text-[32px] font-extrabold text-white">₹4,02,740</div>
            <div className="text-[13px] font-semibold text-emerald-400">Net ₹3,91,951 · Bank Synced</div>
          </div>

          <div className="absolute -right-6 top-[64px] z-30 rounded-2xl border border-violet-400/40 bg-[#1b1138]/95 px-5 py-3.5 shadow-2xl backdrop-blur-md">
            <div className="text-[12px] font-bold uppercase tracking-wider text-violet-300">
              AI Telemate Queue
            </div>
            <div className="text-[32px] font-extrabold text-rose-400">37 Leads</div>
            <div className="text-[13px] font-semibold text-white/70">₹55,463 Ready to Recover</div>
          </div>
        </div>
      </div>
    </div>
  );
}
