"use client";

import React from "react";
import { ArrowRight, Play, TrendingUp, Flame } from "lucide-react";
import { SlideTopBar } from "@/components/v2/BrandMarks";

const VIDEOS = [
  { name: "VW_Img01 — Ghar me paisa", rev: "₹12,292", spend: "₹5,021", roas: "2.45x", win: true, w: "100%" },
  { name: "VW_50 — Rishton mein...", rev: "₹10,493", spend: "₹5,631", roas: "1.86x", win: true, w: "78%" },
  { name: "VW_55 — Jab se Naye Ghar", rev: "₹19,787", spend: "₹15,661", roas: "1.26x", win: true, w: "58%" },
  { name: "VW_49 — Ye vastu report...", rev: "₹2,998", spend: "₹4,254", roas: "0.70x", win: false, w: "30%" },
  { name: "VW_56 — Wo energy jaha...", rev: "₹0", spend: "₹4,945", roas: "0.00x", win: false, w: "8%" },
];

const PLACEMENTS = [
  { name: "FB Reels", val: "₹89.3k", h: 210, c: "from-[#7C3AED] to-[#A78BFA]" },
  { name: "IG Reels", val: "₹60.6k", h: 155, c: "from-[#10B981] to-[#34D399]" },
  { name: "IG Feed", val: "₹48.6k", h: 126, c: "from-[#0EA5E9] to-[#38BDF8]" },
  { name: "FB Feed", val: "₹39.9k", h: 104, c: "from-[#6366F1] to-[#818CF8]" },
  { name: "IG Story", val: "₹9.6k", h: 36, c: "from-[#F59E0B] to-[#FCD34D]" },
  { name: "Aud Net", val: "₹7.5k", h: 28, c: "from-[#64748B] to-[#94A3B8]" },
];

export default function V2Slide08VideoROAS() {
  return (
    <div className="bg-soft-dots relative h-full w-full overflow-hidden">
      <SlideTopBar
        eyebrow="Meta Ads Intelligence · UTM Stitching"
        title="Exact Video-to-Bank"
        highlight="ROAS Attribution"
        num="08"
      />

      {/* UTM Pipeline */}
      <div className="mx-[72px] mt-[32px] flex items-center justify-between rounded-2xl border border-violet-200 bg-white px-8 py-4 shadow-sm">
        {[
          { t: "Meta Video Ad", s: "4.55L Plays", bg: "bg-violet-600 text-white" },
          { t: "UTM Link Click", s: "9,820 Clicks", bg: "bg-violet-100 text-violet-800" },
          { t: "Landing Funnel", s: "/fb4 · /sales", bg: "bg-blue-100 text-blue-800" },
          { t: "Razorpay Order Notes", s: "Bank Verified", bg: "bg-emerald-100 text-emerald-800" },
          { t: "True Video Profit", s: "Kill Losers Fast ✅", bg: "bg-emerald-600 text-white" },
        ].map(({ t, s, bg }, i) => (
          <React.Fragment key={t}>
            <div className={`rounded-2xl px-6 py-2.5 text-center ${bg}`}>
              <div className="text-[19px] font-extrabold">{t}</div>
              <div className="text-[13px] font-semibold opacity-85">{s}</div>
            </div>
            {i < 4 && <ArrowRight className="h-6 w-6 text-violet-400" />}
          </React.Fragment>
        ))}
      </div>

      {/* 2 Coded Analytics Cards */}
      <div className="mx-[72px] mt-[30px] grid h-[640px] grid-cols-[1.22fr_0.78fr] gap-8">
        {/* Left: Video Creative ROAS Scorecard */}
        <div className="flex flex-col rounded-[32px] border border-violet-100 bg-white p-8 shadow-[0_20px_50px_rgba(76,29,149,0.08)]">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-[28px] font-extrabold text-[#090B2E]">
                Playable Video Creative Scorecard
              </h3>
              <p className="text-[17px] text-slate-500">
                Real Razorpay revenue attributed to every single Meta video
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-4 py-1.5 text-[15px] font-extrabold text-emerald-700">
              <TrendingUp className="h-4 w-4" /> Scale Winners
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-4">
            {VIDEOS.map((v) => (
              <div
                key={v.name}
                className={`flex items-center gap-5 rounded-2xl border p-4 ${
                  v.win
                    ? "border-emerald-200 bg-emerald-50/40"
                    : "border-rose-200 bg-rose-50/45"
                }`}
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white ${
                    v.win ? "bg-violet-600" : "bg-rose-500"
                  }`}
                >
                  {v.win ? <Play className="h-5 w-5 fill-white" /> : <Flame className="h-5 w-5" />}
                </div>
                <div className="w-[310px] shrink-0">
                  <div className="text-[19px] font-extrabold text-[#090B2E]">{v.name}</div>
                  <div className="text-[14px] font-semibold text-slate-500">
                    Rev {v.rev} · Spend {v.spend}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="h-4 w-full overflow-hidden rounded-full bg-white">
                    <div
                      style={{ width: v.w }}
                      className={`h-full rounded-full ${
                        v.win
                          ? "bg-gradient-to-r from-emerald-500 to-teal-400"
                          : "bg-gradient-to-r from-rose-500 to-red-400"
                      }`}
                    />
                  </div>
                </div>
                <div
                  className={`w-[100px] text-right text-[24px] font-extrabold ${
                    v.win ? "text-emerald-700" : "text-rose-600"
                  }`}
                >
                  {v.roas}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Placement Bar Chart */}
        <div className="flex flex-col rounded-[32px] border border-violet-100 bg-white p-8 shadow-[0_20px_50px_rgba(76,29,149,0.08)]">
          <h3 className="text-[28px] font-extrabold text-[#090B2E]">
            Placement Revenue Split
          </h3>
          <p className="text-[17px] text-slate-500">
            Facebook Reels leads with ₹89.3k (71.6% paid)
          </p>

          <div className="mt-auto flex h-[310px] items-end justify-between gap-4 border-b border-slate-200 pb-3 pt-10">
            {PLACEMENTS.map((p, i) => (
              <div key={p.name} className="flex flex-1 flex-col items-center">
                <span className="mb-2 text-[16px] font-extrabold text-[#090B2E]">{p.val}</span>
                <div
                  style={{ height: p.h, animationDelay: `${i * 70}ms` }}
                  className={`bar-grow w-full rounded-t-2xl bg-gradient-to-t ${p.c} shadow-md`}
                />
                <span className="mt-3 text-[15px] font-bold text-slate-600">{p.name}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-violet-50 p-4 text-center">
              <div className="text-[13px] font-bold uppercase text-violet-600">Hook Hold</div>
              <div className="text-[30px] font-extrabold text-[#090B2E]">64.2%</div>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-4 text-center">
              <div className="text-[13px] font-bold uppercase text-emerald-600">Full Watch</div>
              <div className="text-[30px] font-extrabold text-[#090B2E]">21.6%</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
