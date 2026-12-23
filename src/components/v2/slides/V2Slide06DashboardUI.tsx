"use client";

import React from "react";
import {
  Home,
  BarChart3,
  Users,
  Zap,
  CreditCard,
  Video,
  PhoneCall,
  MessageCircle,
  TrendingUp,
} from "lucide-react";
import { BrandLogo, SlideTopBar } from "@/components/v2/BrandMarks";

/**
 * Pure coded sleek LeadPulse Command Center UI mockup — ZERO screenshots!
 */
export default function V2Slide06DashboardUI() {
  return (
    <div className="bg-soft-dots relative h-full w-full overflow-hidden">
      <SlideTopBar
        eyebrow="Unified Command Center · Live UI"
        title="Meta Ads + Razorpay,"
        highlight="One Real-Time Brain."
        num="06"
      />

      {/* Coded Full App Frame */}
      <div className="mx-[72px] mt-[38px] flex h-[748px] overflow-hidden rounded-[32px] border border-violet-200/80 bg-[#F8F7FF] shadow-[0_34px_90px_rgba(76,29,149,0.2)]">
        {/* Sidebar */}
        <aside className="flex w-[264px] shrink-0 flex-col bg-[#0F0B24] p-6 text-white">
          <BrandLogo dark size="sm" />
          <div className="mt-9 space-y-2">
            {[
              { l: "Unified Dashboard", Icon: Home, active: true },
              { l: "Analytics & ROAS", Icon: BarChart3 },
              { l: "Lead Journey 360°", Icon: Users },
              { l: "Automation Hub", Icon: Zap },
              { l: "Razorpay Ledger", Icon: CreditCard },
              { l: "Meta Video Ads", Icon: Video },
              { l: "AI Voice Telemate", Icon: PhoneCall },
              { l: "AI WhatsApp Mate", Icon: MessageCircle },
            ].map(({ l, Icon, active }) => (
              <div
                key={l}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-[16px] font-semibold ${
                  active
                    ? "bg-gradient-to-r from-[#7C3AED] to-[#5B21B6] text-white shadow-lg"
                    : "text-white/65"
                }`}
              >
                <Icon className="h-5 w-5" />
                {l}
              </div>
            ))}
          </div>
          <div className="mt-auto rounded-2xl border border-emerald-400/25 bg-emerald-500/10 p-4">
            <div className="text-[12px] font-bold uppercase text-emerald-300">● Live Scope</div>
            <div className="mt-0.5 text-[17px] font-extrabold">GlobalInch · Vastu</div>
          </div>
        </aside>

        {/* Main Panel */}
        <div className="flex flex-1 flex-col gap-6 p-8">
          {/* Tabs */}
          <div className="flex items-center justify-between">
            <div className="flex gap-2 rounded-2xl bg-white p-1.5 shadow-sm border border-violet-100">
              <span className="rounded-xl bg-[#6D28D9] px-5 py-2 text-[15px] font-bold text-white">
                All Unified Overview
              </span>
              <span className="px-5 py-2 text-[15px] font-bold text-slate-600">
                Meta Ads API
              </span>
              <span className="px-5 py-2 text-[15px] font-bold text-slate-600">
                Razorpay Settlements
              </span>
            </div>
            <span className="rounded-xl bg-white px-4 py-2 text-[15px] font-bold text-slate-700 border border-slate-200">
              Period: 01–30 Nov
            </span>
          </div>

          {/* 4 KPI Cards */}
          <div className="grid grid-cols-4 gap-5">
            {[
              { k: "Gross Captured Revenue", v: "₹4,02,740", b: "Net ₹3,91,951", c: "text-emerald-600 bg-emerald-50", bars: [34, 48, 72, 28] },
              { k: "Meta Ad Spend & ROAS", v: "₹2,52,261", b: "1.60x ROAS", c: "text-violet-700 bg-violet-50", bars: [40, 62, 78, 32] },
              { k: "Customer Conversion", v: "85.8%", b: "224 / 261 Paid", c: "text-amber-700 bg-amber-50", bars: [72, 60, 44, 24] },
              { k: "AI Telemate Queue", v: "37 Leads", b: "₹55,463 Pool", c: "text-rose-600 bg-rose-50", bars: [24, 40, 68, 52] },
            ].map(({ k, v, b, c, bars }) => (
              <div
                key={k}
                className="flex items-end justify-between rounded-[24px] border border-violet-100 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="text-[14px] font-bold text-slate-500">{k}</div>
                  <div className="mt-2 text-[32px] font-extrabold leading-none text-[#090B2E]">
                    {v}
                  </div>
                  <span className={`mt-3 inline-block rounded-lg px-2.5 py-1 text-[13px] font-bold ${c}`}>
                    {b}
                  </span>
                </div>
                <div className="flex h-[78px] items-end gap-1.5">
                  {bars.map((h, i) => (
                    <div
                      key={i}
                      style={{ height: h }}
                      className="bar-grow w-3.5 rounded-t bg-gradient-to-t from-violet-500 to-emerald-400"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Chart + Funnel */}
          <div className="grid flex-1 grid-cols-[1.55fr_0.85fr] gap-6">
            {/* Revenue Performance SVG Chart */}
            <div className="flex flex-col rounded-[26px] border border-violet-100 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[22px] font-extrabold text-[#090B2E]">
                    Revenue Performance vs Meta Spend
                  </div>
                  <div className="text-[14px] text-slate-500">
                    Captured · Net Payout · Ad Spend · Failed Attempts
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-[14px] font-extrabold text-emerald-700">
                  <TrendingUp className="h-4 w-4" /> Daily Live
                </span>
              </div>

              <svg viewBox="0 0 820 260" className="mt-4 flex-1 w-full" fill="none">
                <defs>
                  <linearGradient id="revFillV2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[50, 110, 170, 230].map((y) => (
                  <line key={y} x1="0" y1={y} x2="820" y2={y} stroke="#EEF2FF" strokeWidth="2" />
                ))}
                <path
                  d="M0 190 Q 90 120 180 165 T 360 110 T 540 50 T 720 130 L 820 95 L 820 250 L 0 250 Z"
                  fill="url(#revFillV2)"
                />
                <path
                  d="M0 190 Q 90 120 180 165 T 360 110 T 540 50 T 720 130 L 820 95"
                  stroke="#7C3AED"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M0 210 Q 110 175 220 195 T 420 155 T 600 130 T 820 168"
                  stroke="#10B981"
                  strokeWidth="4"
                  strokeDasharray="10 8"
                  strokeLinecap="round"
                  className="cable-flow"
                />
                <path
                  d="M0 232 Q 120 215 260 225 T 500 190 T 700 220 L 820 210"
                  stroke="#F43F5E"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            {/* Checkout Conversion Funnel */}
            <div className="flex flex-col justify-between rounded-[26px] border border-violet-100 bg-white p-6 shadow-sm">
              <div className="text-[22px] font-extrabold text-[#090B2E]">
                Checkout Funnel
              </div>
              {[
                { l: "Checkouts Started", v: "261", p: "100%", w: "100%", c: "bg-[#6D28D9]" },
                { l: "Final Paid Buyers", v: "224", p: "85.8%", w: "86%", c: "bg-[#10B981]" },
                { l: "First-Attempt Paid", v: "176", p: "67.4%", w: "67%", c: "bg-[#3B82F6]" },
                { l: "Self-Recovered", v: "48", p: "18.4%", w: "28%", c: "bg-[#F59E0B]" },
                { l: "Post-Purchase Upgrades", v: "18", p: "6.9%", w: "14%", c: "bg-[#EC4899]" },
              ].map(({ l, v, p, w, c }) => (
                <div key={l}>
                  <div className="mb-1.5 flex items-center justify-between text-[16px] font-bold">
                    <span className="text-slate-700">{l}</span>
                    <span className="text-[#090B2E]">
                      {v} <span className="ml-1 text-[13px] text-slate-400">{p}</span>
                    </span>
                  </div>
                  <div className="h-3.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div style={{ width: w }} className={`h-full rounded-full ${c}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
