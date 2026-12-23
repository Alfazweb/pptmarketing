"use client";

import React from "react";
import { BrowserFrame, SlideHeader } from "@/components/deck/DeckUI";

export default function Slide08RazorpayPages() {
  return (
    <div className="bg-grid-light relative h-full w-full overflow-hidden bg-[#F7F6FC]">
      <SlideHeader
        eyebrow="Financial Reconciliation & Funnel Health"
        title="Razorpay Settlements +"
        highlight="Landing Page Leak Finder"
        subtitle="Audit every rupee from Gross → Fee → 18% GST → Bank Payout, and find which landing page drops buyers."
        dark={false}
        slideNum="08"
      />

      <div className="relative z-10 mx-[72px] mt-[34px] grid h-[718px] grid-cols-2 gap-8">
        <div className="flex flex-col gap-4">
          <BrowserFrame
            src="/portal/07-razorpay-top.jpg"
            alt="Razorpay Financial Gateway"
            url="leadpulse.ai/dashboard/razorpay-settlements"
            dark={false}
            badge="97.3% Net"
            className="flex-1"
          />
          <div className="grid grid-cols-3 gap-4">
            {[
              { k: "Gross Captured", v: "₹4,02,753", c: "text-emerald-700" },
              { k: "Fee + 18% GST", v: "₹10,790", c: "text-amber-600" },
              { k: "Failed Attempts", v: "110 Decline", c: "text-rose-600" },
            ].map(({ k, v, c }) => (
              <div key={k} className="rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-center shadow-sm">
                <div className="text-[13px] font-bold uppercase tracking-wider text-slate-400">{k}</div>
                <div className={`mt-1 text-[26px] font-extrabold ${c}`}>{v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <BrowserFrame
            src="/portal/18-landing-pages.jpg"
            alt="Landing Pages & Funnels"
            url="leadpulse.ai/dashboard/landing-pages"
            dark={false}
            badge="10 Funnels"
            className="flex-1"
          />
          <div className="grid grid-cols-3 gap-4">
            {[
              { k: "/fb4 Revenue", v: "₹11,25,666", c: "text-violet-700" },
              { k: "/sales Conv %", v: "96.4% Paid", c: "text-emerald-700" },
              { k: "Instant Fix", v: "134 Failed", c: "text-rose-600" },
            ].map(({ k, v, c }) => (
              <div key={k} className="rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-center shadow-sm">
                <div className="text-[13px] font-bold uppercase tracking-wider text-slate-400">{k}</div>
                <div className={`mt-1 text-[26px] font-extrabold ${c}`}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
