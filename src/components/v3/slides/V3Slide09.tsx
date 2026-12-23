"use client";

import React from "react";
import { SlideFrame } from "@/components/v3/DeckChrome";

const WATERFALL = [
  { l: "Gross Gateway Captured", v: "₹4,02,753", p: "100.0%", w: "100%", c: "bg-[#0a0b0f]" },
  { l: "Razorpay MDR / Fee", v: "-₹9,439", p: "2.3%", w: "16%", c: "bg-[#d97706]" },
  { l: "GST (18% on Fee)", v: "-₹1,351", p: "0.3%", w: "8%", c: "bg-[#f59e0b]" },
  { l: "Refunds & Disputes", v: "₹0", p: "0.0%", w: "1%", c: "bg-[#ef4444]" },
  { l: "Net Bank Settlement", v: "₹3,91,963", p: "97.3%", w: "97%", c: "bg-[#059669]" },
];

const FUNNELS = [
  { path: "/fb4", rev: "₹11,25,666", conv: "82.4%", aov: "₹1,767", fail: 134, flag: false },
  { path: "/direct", rev: "₹4,93,743", conv: "83.0%", aov: "₹1,444", fail: 67, flag: false },
  { path: "/sales", rev: "₹4,25,523", conv: "96.4%", aov: "₹2,251", fail: 7, flag: false },
  { path: "/main", rev: "₹1,77,288", conv: "87.8%", aov: "₹2,061", fail: 12, flag: false },
  { path: "/fb1", rev: "₹1,52,300", conv: "71.3%", aov: "₹1,655", fail: 36, flag: true },
  { path: "/qr_direct", rev: "₹26,793", conv: "100.0%", aov: "₹2,436", fail: 0, flag: false },
];

export default function V3Slide09() {
  return (
    <SlideFrame
      section="Financial Reconciliation & Funnel Health"
      title="Exact settlement waterfall and landing page diagnostics"
      subtitle="Audit every rupee from Gross Capture to Net Bank Credit while isolating underperforming checkout routes."
      num="09"
    >
      <div className="grid h-[700px] grid-cols-[0.95fr_1.05fr] gap-8">
        <div className="flex flex-col justify-between gap-6">
          <div className="rounded-2xl border border-[#e5e7eb] bg-white p-8">
            <h3 className="text-[20px] font-semibold text-[#0a0b0f]">Settlement Waterfall</h3>
            <p className="mt-1 text-[13px] text-[#6b7280]">Effective TDR: 2.68% · Reconciled to bank statement</p>

            <div className="mt-8 space-y-6">
              {WATERFALL.map((w) => (
                <div key={w.l}>
                  <div className="mb-2 flex items-center justify-between text-[15px]">
                    <span className="font-medium text-[#374151]">{w.l}</span>
                    <span className="font-semibold text-[#0a0b0f] tabular-nums">
                      {w.v} <span className="ml-2 text-[#9ca3af]">{w.p}</span>
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#f3f4f6]">
                    <div style={{ width: w.w }} className={`h-full rounded-full ${w.c}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="rounded-2xl border border-[#e5e7eb] bg-[#fafafa] p-6">
              <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6b7280]">UPI Success Rate</div>
              <div className="mt-2 text-[40px] font-semibold text-[#0a0b0f] tabular-nums">73%</div>
              <div className="text-[14px] text-[#525866]">₹3,73,400 · 255 / 349 attempts</div>
            </div>
            <div className="rounded-2xl border border-[#e5e7eb] bg-[#fafafa] p-6">
              <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6b7280]">Card Success Rate</div>
              <div className="mt-2 text-[40px] font-semibold text-[#059669] tabular-nums">95%</div>
              <div className="text-[14px] text-[#525866]">₹29,400 · 19 / 20 attempts</div>
            </div>
          </div>
        </div>

        {/* Landing Pages Table */}
        <div className="flex flex-col rounded-2xl border border-[#e5e7eb] bg-white p-8">
          <h3 className="text-[20px] font-semibold text-[#0a0b0f]">Landing Page Funnel Performance</h3>
          <p className="mt-1 text-[13px] text-[#6b7280]">10 active routes tracked automatically via Razorpay notes</p>

          <div className="mt-7 grid grid-cols-[0.9fr_1fr_0.75fr_0.75fr_0.65fr] border-b border-[#e5e7eb] pb-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6b7280]">
            <span>Route</span>
            <span>Revenue</span>
            <span>Conv %</span>
            <span>AOV</span>
            <span className="text-right">Failed</span>
          </div>

          <div className="flex-1 divide-y divide-[#f3f4f6]">
            {FUNNELS.map((f) => (
              <div key={f.path} className="grid grid-cols-[0.9fr_1fr_0.75fr_0.75fr_0.65fr] items-center py-6">
                <span className="font-mono text-[15px] font-semibold text-[#5b21b6]">{f.path}</span>
                <span className="text-[17px] font-semibold text-[#0a0b0f] tabular-nums">{f.rev}</span>
                <span className={`text-[15px] font-semibold tabular-nums ${f.flag ? "text-[#dc2626]" : "text-[#059669]"}`}>
                  {f.conv}
                </span>
                <span className="text-[15px] text-[#525866] tabular-nums">{f.aov}</span>
                <span className={`text-right text-[15px] font-semibold tabular-nums ${f.flag || f.fail > 50 ? "text-[#dc2626]" : "text-[#6b7280]"}`}>
                  {f.fail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
