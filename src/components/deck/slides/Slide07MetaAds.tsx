"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { BrowserFrame, SlideHeader } from "@/components/deck/DeckUI";

export default function Slide07MetaAds() {
  return (
    <div className="bg-grid-light relative h-full w-full overflow-hidden bg-[#F7F6FC]">
      <SlideHeader
        eyebrow="Meta Ads Intelligence · UTM Attribution"
        title="Know Which Exact Video"
        highlight="Makes vs Burns Money"
        subtitle="UTM parameters travel from Meta Video → Landing Page → Razorpay Order Notes for 100% verified ROAS."
        dark={false}
        slideNum="07"
      />

      {/* Attribution Chain Pill */}
      <div className="relative z-10 mx-[72px] mt-[24px] flex items-center justify-center gap-4 rounded-2xl border border-violet-200 bg-white px-8 py-3.5 shadow-sm">
        {[
          "Meta Video Creative",
          "UTM Link Clicked",
          "Landing Page (/fb4)",
          "Razorpay Order Notes",
          "Exact Video ROAS ✅",
        ].map((step, i) => (
          <React.Fragment key={step}>
            <span
              className={`rounded-full px-5 py-1.5 text-[18px] font-extrabold ${
                i === 4
                  ? "bg-emerald-600 text-white"
                  : i === 0
                  ? "bg-violet-600 text-white"
                  : "bg-slate-100 text-[#0A0D2E]"
              }`}
            >
              {step}
            </span>
            {i < 4 && <ArrowRight className="h-5 w-5 text-violet-500" />}
          </React.Fragment>
        ))}
      </div>

      {/* 2 Side-by-Side Portal Screenshots */}
      <div className="relative z-10 mx-[72px] mt-[26px] grid h-[670px] grid-cols-[1.02fr_0.98fr] gap-7">
        <div className="flex flex-col gap-3">
          <BrowserFrame
            src="/portal/06-meta-ads-placements.jpg"
            alt="Meta Placement and Video Retention"
            url="leadpulse.ai/dashboard/meta-video-ads"
            dark={false}
            badge="4.55L Plays"
            className="flex-1"
          />
          <div className="flex items-center justify-between rounded-2xl bg-white px-6 py-3.5 shadow-sm border border-violet-100">
            <span className="text-[20px] font-extrabold text-[#0A0D2E]">
              FB Reels Top Winner: <span className="text-violet-700">₹89.3k</span>
            </span>
            <span className="text-[18px] font-bold text-emerald-600">
              64.2% Hook Hold · 21.6% Complete
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <BrowserFrame
            src="/portal/27-campaign-creatives.jpg"
            alt="Playable Video Creatives with ROAS"
            url="leadpulse.ai/dashboard?campaign=120250160382720510"
            dark={false}
            badge="Playable Videos"
            className="flex-1"
          />
          <div className="flex items-center justify-between rounded-2xl bg-white px-6 py-3.5 shadow-sm border border-violet-100">
            <span className="text-[20px] font-extrabold text-emerald-700">
              Winner Video: 2.45x ROAS (₹12,292)
            </span>
            <span className="text-[18px] font-extrabold text-rose-600">
              Loser Killed: 0.00x (₹4,945 saved)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
