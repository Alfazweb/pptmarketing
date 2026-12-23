"use client";

import React from "react";
import { AlertCircle, CheckCircle2, Globe } from "lucide-react";
import { SlideTopBar } from "@/components/v2/BrandMarks";

const WATERFALL = [
  { l: "Gross Captured", v: "₹4,02,753", p: "100%", w: "100%", c: "bg-[#6D28D9]" },
  { l: "Razorpay MDR Fee", v: "-₹9,439", p: "2.3%", w: "18%", c: "bg-amber-400" },
  { l: "GST (18% on Fee)", v: "-₹1,351", p: "0.3%", w: "9%", c: "bg-orange-400" },
  { l: "Refunds & Disputes", v: "₹0", p: "0.0%", w: "2%", c: "bg-rose-400" },
  { l: "Net Bank Settlement", v: "₹3,91,963", p: "97.3%", w: "97%", c: "bg-[#10B981]" },
];

const PAGES = [
  { path: "/fb4", rev: "₹11,25,666", conv: "82.4%", aov: "₹1,767", fail: 134, ok: true },
  { path: "/direct", rev: "₹4,93,743", conv: "83.0%", aov: "₹1,444", fail: 67, ok: true },
  { path: "/sales", rev: "₹4,25,523", conv: "96.4%", aov: "₹2,251", fail: 7, ok: true },
  { path: "/main", rev: "₹1,77,288", conv: "87.8%", aov: "₹2,061", fail: 12, ok: true },
  { path: "/fb1", rev: "₹1,52,300", conv: "71.3%", aov: "₹1,655", fail: 36, ok: false },
  { path: "/qr_direct", rev: "₹26,793", conv: "100.0%", aov: "₹2,436", fail: 0, ok: true },
];

export default function V2Slide09PaymentsFunnels() {
  return (
    <div className="bg-soft-dots relative h-full w-full overflow-hidden">
      <SlideTopBar
        eyebrow="Razorpay Gateway & Funnel Health"
        title="Bank Payout Waterfall +"
        highlight="Landing Page Leak Finder"
        num="09"
      />

      <div className="mx-[72px] mt-[40px] grid h-[720px] grid-cols-[0.92fr_1.08fr] gap-8">
        {/* Left: Settlement Waterfall + Rail Mix */}
        <div className="flex flex-col justify-between gap-6">
          <div className="rounded-[32px] border border-violet-100 bg-white p-8 shadow-[0_20px_50px_rgba(76,29,149,0.08)]">
            <h3 className="text-[28px] font-extrabold text-[#090B2E]">
              Settlement Waterfall
            </h3>
            <p className="text-[16px] text-slate-500">
              Exact bank credit reconciliation · 2.68% effective TDR
            </p>

            <div className="mt-7 space-y-5">
              {WATERFALL.map(({ l, v, p, w, c }) => (
                <div key={l}>
                  <div className="mb-1.5 flex items-center justify-between text-[18px] font-bold">
                    <span className="text-slate-700">{l}</span>
                    <span className="text-[#090B2E]">
                      {v} <span className="ml-2 text-[14px] text-slate-400">{p}</span>
                    </span>
                  </div>
                  <div className="h-4 w-full overflow-hidden rounded-full bg-slate-100">
                    <div style={{ width: w }} className={`h-full rounded-full ${c}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="rounded-[26px] border border-emerald-200 bg-emerald-50/70 p-6">
              <div className="text-[14px] font-bold uppercase text-emerald-700">UPI Rail</div>
              <div className="mt-1 text-[42px] font-extrabold text-[#090B2E]">73%</div>
              <div className="text-[16px] font-semibold text-slate-600">₹373.4k · 255/349 Paid</div>
            </div>
            <div className="rounded-[26px] border border-violet-200 bg-violet-50/70 p-6">
              <div className="text-[14px] font-bold uppercase text-violet-700">Card Rail</div>
              <div className="mt-1 text-[42px] font-extrabold text-[#090B2E]">95%</div>
              <div className="text-[16px] font-semibold text-slate-600">₹29.4k · 19/20 Paid</div>
            </div>
          </div>
        </div>

        {/* Right: Coded Landing Pages Grid */}
        <div className="flex flex-col rounded-[32px] border border-violet-100 bg-white p-8 shadow-[0_20px_50px_rgba(76,29,149,0.08)]">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-[28px] font-extrabold text-[#090B2E]">
                Landing Pages &amp; Funnels (10 Active)
              </h3>
              <p className="text-[16px] text-slate-500">
                Spot which page converts at 96% and which bleeds failed checkouts
              </p>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-2 gap-5">
            {PAGES.map((pg) => (
              <div
                key={pg.path}
                className={`flex flex-col justify-between rounded-[24px] border-2 p-5 ${
                  pg.ok
                    ? "border-slate-100 bg-[#FAF9FF]"
                    : "border-rose-300 bg-rose-50/60"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-3.5 py-1 text-[16px] font-extrabold text-violet-800">
                    <Globe className="h-4 w-4" /> {pg.path}
                  </span>
                  {pg.ok ? (
                    <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                  ) : (
                    <AlertCircle className="h-6 w-6 text-rose-500" />
                  )}
                </div>
                <div className="my-2 text-[32px] font-extrabold text-[#090B2E]">
                  {pg.rev}
                </div>
                <div className="flex items-center justify-between text-[15px] font-bold">
                  <span className={pg.ok ? "text-emerald-700" : "text-rose-600"}>
                    {pg.conv} Conv
                  </span>
                  <span className="text-slate-500">AOV {pg.aov}</span>
                  <span className={pg.fail > 20 ? "text-rose-600" : "text-slate-500"}>
                    {pg.fail} Failed
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
