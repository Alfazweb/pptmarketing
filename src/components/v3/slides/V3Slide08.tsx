"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { SlideFrame } from "@/components/v3/DeckChrome";

const CREATIVES = [
  { id: "VW_Img01", title: "Ghar me paisa", spend: "₹5,021", rev: "₹12,292", roas: "2.45x", ok: true, w: "100%" },
  { id: "VW_50", title: "Rishton mein", spend: "₹5,631", rev: "₹10,493", roas: "1.86x", ok: true, w: "76%" },
  { id: "VW_55", title: "Jab se Naye Ghar", spend: "₹15,661", rev: "₹19,787", roas: "1.26x", ok: true, w: "52%" },
  { id: "VW_49", title: "Ye vastu report", spend: "₹4,254", rev: "₹2,998", roas: "0.70x", ok: false, w: "28%" },
  { id: "VW_56", title: "Wo energy jaha", spend: "₹4,945", rev: "₹0", roas: "0.00x", ok: false, w: "4%" },
];

const PLACEMENTS = [
  { name: "FB Reels", v: "₹89.3k", pct: 100 },
  { name: "IG Reels", v: "₹60.6k", pct: 68 },
  { name: "IG Feed", v: "₹48.6k", pct: 54 },
  { name: "FB Feed", v: "₹39.9k", pct: 45 },
  { name: "IG Stories", v: "₹9.6k", pct: 11 },
  { name: "Aud. Net", v: "₹7.5k", pct: 8 },
];

export default function V3Slide08() {
  return (
    <SlideFrame
      section="True Profit Attribution · Beyond Pixel"
      title="Stop guessing which ad makes money — see real bank ROAS"
      subtitle="Every ad click carries UTM straight into Razorpay order notes so you scale 2.45× winners and cut dead ads fast."
      num="09"
    >
      {/* Clean Attribution Strip */}
      <div className="mb-8 flex items-center justify-between rounded-xl border border-[#e5e7eb] bg-[#fafafa] px-8 py-4 text-[15px] font-medium text-[#374151]">
        {["Meta Video Creative (4.55L plays)", "UTM Parameter Click", "Landing Funnel (/fb4)", "Razorpay Order Notes", "Verified Bank ROAS"].map((step, i) => (
          <React.Fragment key={step}>
            <span className={i === 4 ? "font-semibold text-[#059669]" : i === 0 ? "font-semibold text-[#5b21b6]" : ""}>
              {step}
            </span>
            {i < 4 && <ArrowRight className="h-4 w-4 text-[#9ca3af]" />}
          </React.Fragment>
        ))}
      </div>

      <div className="grid h-[610px] grid-cols-[1.2fr_0.8fr] gap-8">
        {/* Video ROAS Table */}
        <div className="flex flex-col rounded-2xl border border-[#e5e7eb] bg-white p-7">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-[20px] font-semibold text-[#0a0b0f]">Creative Performance Scorecard</h3>
            <span className="text-[13px] font-medium text-[#6b7280]">Verified by Razorpay</span>
          </div>

          <div className="grid grid-cols-[1.3fr_0.7fr_0.7fr_1fr_0.55fr] border-b border-[#e5e7eb] pb-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#6b7280]">
            <span>Creative</span>
            <span>Spend</span>
            <span>Revenue</span>
            <span>Efficiency</span>
            <span className="text-right">ROAS</span>
          </div>

          <div className="flex-1 divide-y divide-[#f3f4f6]">
            {CREATIVES.map((c) => (
              <div key={c.id} className="grid grid-cols-[1.3fr_0.7fr_0.7fr_1fr_0.55fr] items-center py-6">
                <div>
                  <div className="text-[15px] font-semibold text-[#0a0b0f]">{c.id}</div>
                  <div className="text-[13px] text-[#6b7280]">{c.title}</div>
                </div>
                <div className="text-[15px] text-[#525866] tabular-nums">{c.spend}</div>
                <div className="text-[15px] font-semibold text-[#0a0b0f] tabular-nums">{c.rev}</div>
                <div className="pr-5">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#f3f4f6]">
                    <div
                      style={{ width: c.w }}
                      className={`h-full rounded-full ${c.ok ? "bg-[#059669]" : "bg-[#ef4444]"}`}
                    />
                  </div>
                </div>
                <div className={`text-right text-[18px] font-semibold tabular-nums ${c.ok ? "text-[#059669]" : "text-[#dc2626]"}`}>
                  {c.roas}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Placement Breakdown */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#e5e7eb] bg-white p-7">
          <div>
            <h3 className="text-[20px] font-semibold text-[#0a0b0f]">Revenue by Placement</h3>
            <p className="mt-1 text-[13px] text-[#6b7280]">Facebook Reels accounts for 35% of attributed revenue</p>
          </div>

          <div className="space-y-5 py-6">
            {PLACEMENTS.map((p) => (
              <div key={p.name}>
                <div className="mb-1.5 flex items-center justify-between text-[14px]">
                  <span className="font-medium text-[#374151]">{p.name}</span>
                  <span className="font-semibold text-[#0a0b0f] tabular-nums">{p.v}</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#f3f4f6]">
                  <div style={{ width: `${p.pct}%` }} className="h-full rounded-full bg-[#5b21b6]" />
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-[#e5e7eb] pt-5">
            <div>
              <div className="text-[12px] font-medium text-[#6b7280]">25% → 50% Hook Hold</div>
              <div className="mt-1 text-[28px] font-semibold text-[#0a0b0f] tabular-nums">64.2%</div>
            </div>
            <div>
              <div className="text-[12px] font-medium text-[#6b7280]">Full Video Completion</div>
              <div className="mt-1 text-[28px] font-semibold text-[#059669] tabular-nums">21.6%</div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
