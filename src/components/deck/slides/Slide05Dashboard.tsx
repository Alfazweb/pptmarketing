"use client";

import React from "react";
import { SlideHeader, BrowserFrame } from "@/components/deck/DeckUI";

export default function Slide05Dashboard() {
  return (
    <div className="bg-grid-light relative h-full w-full overflow-hidden bg-[#F7F6FC]">
      <SlideHeader
        eyebrow="Live Command Center"
        title="Meta Ads + Razorpay,"
        highlight="Finally One Screen."
        subtitle="See exact Gross Revenue, Net Bank Payout, Ad Spend, True ROAS, and AI Recovery Pool in real time."
        dark={false}
        slideNum="05"
      />

      <div className="relative z-10 mx-[72px] mt-[30px] grid h-[748px] grid-cols-[1.42fr_0.58fr] gap-8">
        <BrowserFrame
          src="/portal/04-dashboard-unified.jpg"
          alt="Unified Overview Dashboard"
          url="leadpulse.ai/dashboard?company=globalinch"
          dark={false}
          badge="LIVE MERGED"
          className="h-full"
        />

        {/* Right Highlight Callout Stack */}
        <div className="flex flex-col justify-between gap-4">
          {[
            {
              tag: "RAZORPAY VERIFIED",
              val: "₹4,02,740",
              sub: "Net ₹3,91,951 after Fee & GST",
              color: "border-emerald-200 bg-emerald-50/70",
              valColor: "text-emerald-700",
            },
            {
              tag: "META ADS MERGED",
              val: "1.60x ROAS",
              sub: "₹2,52,261 spend · Real bank return",
              color: "border-violet-200 bg-violet-50/70",
              valColor: "text-violet-700",
            },
            {
              tag: "CONVERSION FUNNEL",
              val: "85.8% Paid",
              sub: "176 Direct · 48 Self-Recovered · 18 Upgrades",
              color: "border-blue-200 bg-blue-50/70",
              valColor: "text-blue-700",
            },
            {
              tag: "AI TELEMATE QUEUE",
              val: "37 Leads",
              sub: "₹55,463 failed/abandoned pool waiting for AI",
              color: "border-rose-200 bg-rose-50/70",
              valColor: "text-rose-600",
            },
          ].map(({ tag, val, sub, color, valColor }) => (
            <div
              key={tag}
              className={`flex flex-1 flex-col justify-center rounded-[24px] border-2 px-7 shadow-[0_12px_28px_rgba(76,29,149,0.06)] ${color}`}
            >
              <div className="text-[14px] font-extrabold uppercase tracking-[0.12em] text-slate-500">
                {tag}
              </div>
              <div className={`mt-1 text-[44px] font-extrabold leading-none ${valColor}`}>
                {val}
              </div>
              <div className="mt-2 text-[19px] font-semibold text-slate-700">{sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
