"use client";

import React from "react";
import { ArrowRight, Database, PhoneCall, MessageCircle, Coins } from "lucide-react";
import { SlideTopBar } from "@/components/v2/BrandMarks";

const PILLARS = [
  { t: "Identity", c: "border-violet-400/50 bg-violet-500/12", cols: ["Customer Profile", "Phone & Email", "Landing Funnel", "Language", "Product Plan", "Upgrade Taken"] },
  { t: "Razorpay", c: "border-emerald-400/50 bg-emerald-500/12", cols: ["Failed Attempts", "Final Status", "Captured Rev", "Net Settlement", "Order / Pay ID", "Failure Reason"] },
  { t: "AI Voice", c: "border-pink-400/50 bg-pink-500/12", cols: ["Telemate Status", "AI Calls", "AI Duration", "Call Outcome", "AI Recovery", "Sentiment & Audio"] },
  { t: "Meta UTM", c: "border-blue-400/50 bg-blue-500/12", cols: ["Meta Campaign", "Meta Ad Set", "Ad & Creative", "Placement", "Spend Day", "Attribution"] },
  { t: "360° Action", c: "border-amber-400/50 bg-amber-500/12", cols: ["AI Score & Bucket", "AI Next Action", "Property / Dir", "Last Activity IST", "WA & Email Logs", "Journey Drawer"] },
];

export default function V2Slide10JourneyOldData() {
  return (
    <div className="bg-n8n-dots relative h-full w-full overflow-hidden text-white">
      <SlideTopBar
        eyebrow="31-Column Customer Lifecycle + Bulk Revival"
        title="1 Row = 1 Customer."
        highlight="Revive 2-Year Old Data."
        dark
        num="10"
      />

      {/* 5 Pillars Anatomy */}
      <div className="mx-[72px] mt-[38px] grid grid-cols-5 gap-5">
        {PILLARS.map(({ t, c, cols }) => (
          <div key={t} className={`rounded-[26px] border-2 p-6 backdrop-blur-md ${c}`}>
            <div className="mb-3 text-[22px] font-extrabold text-white">{t}</div>
            <div className="flex flex-col gap-2">
              {cols.map((col) => (
                <div key={col} className="rounded-lg bg-black/35 px-3 py-1.5 text-[15px] font-semibold text-white/85">
                  {col}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Coded Sample Row Preview */}
      <div className="mx-[72px] mt-[28px] overflow-hidden rounded-[24px] border border-white/15 bg-[#161822]">
        <div className="grid grid-cols-6 border-b border-white/10 bg-white/[0.04] px-7 py-3 text-[13px] font-bold uppercase tracking-wider text-white/45">
          <span>Customer Profile</span>
          <span>Funnel &amp; Plan</span>
          <span>Captured / Net</span>
          <span>AI Call Status</span>
          <span>Meta Creative</span>
          <span className="text-right">Journey 360°</span>
        </div>
        {[
          { n: "Atul Suresh Nikam", f: "/sales · Hindi", r: "₹1,499 → ₹1,458", a: "Direct Paid", m: "VW_55 (1.26x)", s: "emerald" },
          { n: "Manisha N Sharma", f: "/sales · Failed", r: "₹1,499 Pool", a: "AI Dialing 3 AM", m: "VW_50 (1.86x)", s: "rose" },
        ].map((row) => (
          <div key={row.n} className="grid grid-cols-6 items-center border-b border-white/5 px-7 py-4 text-[17px] font-semibold last:border-0">
            <span className="font-extrabold text-white">{row.n}</span>
            <span className="text-violet-300">{row.f}</span>
            <span className={row.s === "emerald" ? "text-emerald-400" : "text-rose-400"}>{row.r}</span>
            <span className="text-pink-300">{row.a}</span>
            <span className="text-blue-300">{row.m}</span>
            <span className="text-right">
              <span className="rounded-full bg-violet-600/35 px-3.5 py-1 text-[13px] font-bold text-violet-200 border border-violet-400/40">
                Open 360° →
              </span>
            </span>
          </div>
        ))}
      </div>

      {/* Bottom 2-Year Old Database Revival Pipeline */}
      <div className="mx-[72px] mt-[30px] flex h-[156px] items-center justify-between rounded-[30px] border border-emerald-400/35 bg-gradient-to-r from-[#131722] via-[#1c1638] to-[#0f2420] px-10 shadow-2xl">
        <div className="w-[270px]">
          <div className="text-[13px] font-black uppercase tracking-[0.14em] text-emerald-300">
            Bonus Growth Weapon
          </div>
          <div className="text-[28px] font-extrabold leading-tight">
            2-Year Old Data Revival
          </div>
        </div>

        <div className="flex items-center gap-5">
          {[
            { l: "Old Leads DB", Icon: Database, c: "text-blue-300" },
            { l: "Custom AI Agent", Icon: PhoneCall, c: "text-pink-300" },
            { l: "WA / WATI Follow-up", Icon: MessageCircle, c: "text-emerald-300" },
            { l: "Recovered Sales ₹", Icon: Coins, c: "text-amber-300" },
          ].map(({ l, Icon, c }, i) => (
            <React.Fragment key={l}>
              <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] px-6 py-4">
                <Icon className={`h-7 w-7 ${c}`} />
                <span className="text-[19px] font-bold">{l}</span>
              </div>
              {i < 3 && <ArrowRight className="h-6 w-6 text-emerald-400" />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
