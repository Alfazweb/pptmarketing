"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { SlideFrame } from "@/components/v3/DeckChrome";

const GROUPS = [
  { t: "01 · Identity & Funnel", items: ["Customer Profile", "Phone & Email", "Landing Funnel", "Report Language", "Product Plan", "Upgrade Taken"] },
  { t: "02 · Razorpay Ledger", items: ["Failed Attempts", "Final Status", "Captured Revenue", "Net Settlement", "Order / Pay ID", "Failure Reason"] },
  { t: "03 · AI Voice Telemate", items: ["Telemate Status", "AI Calls Count", "Call Duration", "Call Outcome", "AI Recovery", "Sentiment & Audio"] },
  { t: "04 · Meta UTM Source", items: ["Meta Campaign", "Meta Ad Set", "Ad & Creative", "Placement", "Ad Spend Day", "Attribution"] },
  { t: "05 · Action & 360°", items: ["AI Score & Bucket", "AI Next Action", "Property / Dir.", "Last Activity IST", "WA & Email Logs", "Journey Drawer"] },
];

export default function V3Slide10() {
  return (
    <SlideFrame
      section="Product 04 of 05 · Human + AI CRM"
      title="AI filters thousands of leads. Your team closes only hot buyers."
      subtitle="One row per customer across 31 live columns — plus one-click AI revival for 2-year-old dormant databases."
      num="15"
      dark
    >
      <div className="grid grid-cols-5 gap-4">
        {GROUPS.map((g) => (
          <div key={g.t} className="rounded-xl border border-white/[0.1] bg-[#12141a] p-5">
            <div className="mb-3 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#a78bfa]">
              {g.t}
            </div>
            <div className="space-y-2">
              {g.items.map((col) => (
                <div key={col} className="border-b border-white/[0.05] pb-1.5 text-[14px] text-white/80 last:border-0">
                  {col}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Live Sample Table */}
      <div className="mt-7 overflow-hidden rounded-xl border border-white/[0.1] bg-[#12141a]">
        <div className="grid grid-cols-[1.2fr_0.9fr_0.9fr_0.9fr_0.9fr_0.7fr] border-b border-white/[0.08] bg-white/[0.02] px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-white/45">
          <span>Customer Profile</span>
          <span>Route / Language</span>
          <span>Captured / Net</span>
          <span>AI Recovery</span>
          <span>Attributed Video</span>
          <span className="text-right">Status</span>
        </div>
        {[
          { n: "Atul Suresh Nikam", f: "/sales · Hindi", r: "₹1,499 / ₹1,458", a: "Direct Paid", m: "VW_55 · 1.26x", ok: true },
          { n: "Meenakshi Joshi", f: "/fb4 · Hindi", r: "₹1,499 / ₹1,458", a: "Recovered (AI)", m: "VW_50 · 1.86x", ok: true },
          { n: "Manisha N Sharma", f: "/sales · English", r: "₹1,499 Pool", a: "Queued · 3 AM", m: "VW_Img01 · 2.45x", ok: false },
        ].map((row) => (
          <div key={row.n} className="grid grid-cols-[1.2fr_0.9fr_0.9fr_0.9fr_0.9fr_0.7fr] items-center border-b border-white/[0.05] px-6 py-4 text-[15px] last:border-0">
            <span className="font-semibold text-white">{row.n}</span>
            <span className="text-white/65">{row.f}</span>
            <span className="tabular-nums text-white/85">{row.r}</span>
            <span className={row.ok ? "text-[#34d399]" : "text-[#fbbf24]"}>{row.a}</span>
            <span className="text-white/70">{row.m}</span>
            <span className="text-right">
              <span className={`rounded px-2.5 py-1 text-[12px] font-semibold ${row.ok ? "bg-[#10b981]/15 text-[#34d399]" : "bg-[#f59e0b]/15 text-[#fbbf24]"}`}>
                {row.ok ? "Captured" : "Pending"}
              </span>
            </span>
          </div>
        ))}
      </div>

      {/* 2-Year Database Revival */}
      <div className="mt-7 flex items-center justify-between rounded-xl border border-white/[0.1] bg-[#141720] px-8 py-5">
        <div>
          <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#34d399]">Bulk Campaign Engine</div>
          <div className="mt-0.5 text-[20px] font-semibold text-white">Revive 2-year-old dormant leads with custom AI agents</div>
        </div>
        <div className="flex items-center gap-4 text-[14px] font-medium text-white/75">
          <span>Select Historical DB</span>
          <ArrowRight className="h-4 w-4 text-white/40" />
          <span>Attach Knowledge Base</span>
          <ArrowRight className="h-4 w-4 text-white/40" />
          <span>Launch Voice / WA</span>
          <ArrowRight className="h-4 w-4 text-white/40" />
          <span className="font-semibold text-[#34d399]">Auto-Log Sales</span>
        </div>
      </div>
    </SlideFrame>
  );
}
