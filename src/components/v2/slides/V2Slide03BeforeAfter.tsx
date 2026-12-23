"use client";

import React from "react";
import {
  ArrowRight,
  Zap,
  CreditCard,
  Users,
  BarChart3,
  Settings,
  Check,
  TrendingUp,
  Coins,
  Clock,
  Smile,
  XCircle,
} from "lucide-react";
import { BrandLogo } from "@/components/v2/BrandMarks";

const OLD_TOOLS = [
  "Meta Ads",
  "Google Ads",
  "Razorpay",
  "Cashfree",
  "GA4",
  "Zoho CRM",
  "WATI / WA",
  "Excel / Sheets",
];

const AFTER_ITEMS = [
  { t: "Automated Leads & 3 AM Calls", Icon: Zap },
  { t: "Payment & Instant Recovery", Icon: CreditCard },
  { t: "Multi-Company & Team Tracking", Icon: Users },
  { t: "Real-Time Verified Video ROAS", Icon: BarChart3 },
  { t: "CEO WhatsApp AI Analyst", Icon: Settings },
];

export default function V2Slide03BeforeAfter() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#120e1c]">
      {/* Left Dark Chaos + Emotional Sad Founder Portrait */}
      <div
        className="absolute inset-0 flex flex-col justify-between p-[72px] pr-[54%]"
        style={{
          background: "linear-gradient(145deg, #16111f 0%, #2a1324 100%)",
          clipPath: "polygon(0 0, 54% 0, 44% 100%, 0 100%)",
        }}
      >
        <img
          src="/assets/slide4-before-man.jpg"
          alt="Stressed business owner before LeadPulse"
          className="pointer-events-none absolute left-0 top-0 h-full w-[58%] object-cover object-center opacity-45 mix-blend-luminosity"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: "linear-gradient(180deg, rgba(18,12,26,0.88) 0%, rgba(28,14,24,0.62) 50%, rgba(18,10,20,0.92) 100%)",
          }}
        />
        <div className="relative z-10 mt-14">
          <span className="inline-block rounded-full border border-rose-400/50 bg-rose-500/15 px-6 py-1.5 text-[20px] font-bold text-rose-300">
            Before LeadPulse
          </span>
          <h2 className="mt-5 text-[54px] font-extrabold leading-[1.08] text-white">
            Scattered Tools.
            <br />
            <span className="text-rose-400">Business Under Pressure.</span>
          </h2>
        </div>

        {/* 6 Red Chaos Cards */}
        <div className="relative z-10 grid grid-cols-2 gap-4 pr-10">
          {[
            "Growth ya Loss?",
            "Total Leads Kitni?",
            "Ads Spend High?",
            "Team Kaam Kar Rahi?",
            "Real Profit Kitna?",
            "Data Kahan Check Karu?",
          ].map((txt) => (
            <div
              key={txt}
              className="flex items-center gap-3 rounded-2xl border border-rose-500/25 bg-white/[0.06] px-5 py-4 text-[21px] font-bold text-white/90"
            >
              <XCircle className="h-6 w-6 shrink-0 text-rose-400" />
              {txt}
            </div>
          ))}
        </div>

        {/* Old 8 Disconnected Tool Badges */}
        <div className="relative z-10 grid grid-cols-4 gap-3 pr-10">
          {OLD_TOOLS.map((t) => (
            <div
              key={t}
              className="rounded-xl bg-white/90 px-3 py-2.5 text-center text-[15px] font-extrabold text-[#090B2E] shadow"
            >
              {t}
            </div>
          ))}
        </div>
      </div>

      {/* Right Bright Clarity + Happy Relaxed Founder Portrait */}
      <div
        className="absolute inset-0 flex flex-col justify-between p-[72px] pl-[52%]"
        style={{
          background: "linear-gradient(145deg, #F5F3FF 0%, #EDE9FE 60%, #ECFDF5 100%)",
          clipPath: "polygon(54% 0, 100% 0, 100% 100%, 44% 100%)",
        }}
      >
        <img
          src="/assets/slide4-after-man.jpg"
          alt="Happy relieved business owner after LeadPulse"
          className="pointer-events-none absolute right-0 top-0 h-full w-[58%] object-cover object-center opacity-28"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: "linear-gradient(180deg, rgba(245,243,255,0.82) 0%, rgba(255,255,255,0.45) 55%, rgba(236,253,245,0.85) 100%)",
          }}
        />
        <div className="relative z-10 mt-14">
          <span className="inline-block rounded-full bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] px-6 py-1.5 text-[20px] font-bold text-white shadow-lg">
            After LeadPulse
          </span>
          <h2 className="mt-5 text-[54px] font-extrabold leading-[1.08] text-[#090B2E]">
            One AI Platform.
            <br />
            <span className="text-[#6D28D9]">10x Business Growth.</span>
          </h2>
        </div>

        {/* 5 Crisp White Check Cards */}
        <div className="relative z-10 flex flex-col gap-4 pl-6">
          {AFTER_ITEMS.map(({ t, Icon }) => (
            <div
              key={t}
              className="flex items-center justify-between rounded-[22px] border border-violet-100 bg-white px-6 py-4 shadow-[0_14px_30px_rgba(76,29,149,0.1)]"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-[#6D28D9]">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-[24px] font-extrabold text-[#090B2E]">{t}</span>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#16C64F] text-white shadow">
                <Check className="h-6 w-6" strokeWidth={3.2} />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom 4-item purple bar */}
        <div
          className="relative z-10 ml-6 flex h-[106px] items-center justify-around rounded-full px-6 text-white shadow-2xl"
          style={{ background: "linear-gradient(90deg, #7C3AED 0%, #4C1D95 100%)" }}
        >
          {[
            { l: "More Leads", Icon: TrendingUp },
            { l: "Higher Profit", Icon: Coins },
            { l: "Zero Manual", Icon: Clock },
            { l: "Stress Free", Icon: Smile },
          ].map(({ l, Icon }) => (
            <div key={l} className="flex flex-col items-center gap-1">
              <Icon className="h-7 w-7" />
              <span className="text-[15px] font-bold">{l}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Top Centered Brand */}
      <div className="pointer-events-none absolute top-[28px] left-1/2 z-30 -translate-x-1/2 rounded-2xl bg-[#0c081a]/85 px-7 py-2.5 backdrop-blur-md border border-white/15 shadow-xl">
        <BrandLogo dark size="sm" />
      </div>

      {/* Center Diagonal Glow Line + Arrow */}
      <svg viewBox="0 0 1920 1080" className="pointer-events-none absolute inset-0 z-20 h-full w-full">
        <line x1="1037" y1="0" x2="845" y2="1080" stroke="#C4B5FD" strokeWidth="10" strokeOpacity="0.4" />
        <line x1="1037" y1="0" x2="845" y2="1080" stroke="#FFFFFF" strokeWidth="3.5" className="cable-flow" />
      </svg>
      <div className="absolute left-[893px] top-[492px] z-30 flex h-[96px] w-[96px] items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-[#7C3AED] to-[#4C1D95] text-white shadow-[0_0_40px_rgba(124,58,237,0.85)]">
        <ArrowRight className="h-11 w-11" strokeWidth={2.8} />
      </div>
    </div>
  );
}
