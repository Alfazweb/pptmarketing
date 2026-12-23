"use client";

import React from "react";
import { BrowserFrame, SlideHeader } from "@/components/deck/DeckUI";

const PILLARS = [
  {
    title: "1. Identity & Funnel",
    color: "border-violet-400/50 bg-violet-500/12",
    items: ["Customer Profile", "Phone & Email", "Landing Funnel", "Language", "Product & Upgrade"],
  },
  {
    title: "2. Razorpay Ledger",
    color: "border-emerald-400/50 bg-emerald-500/12",
    items: ["Failed Attempts", "Final Status", "Captured & Net ₹", "Order / Pay ID", "Failure Reason"],
  },
  {
    title: "3. AI Voice & Recovery",
    color: "border-pink-400/50 bg-pink-500/12",
    items: ["Telemate Status", "Calls & Duration", "Call Outcome", "AI Sentiment", "Score & Audio"],
  },
  {
    title: "4. Meta UTM Source",
    color: "border-blue-400/50 bg-blue-500/12",
    items: ["Meta Campaign", "Meta Ad Set", "Video Creative", "Placement", "Ad Spend Day"],
  },
  {
    title: "5. Action & 360°",
    color: "border-amber-400/50 bg-amber-500/12",
    items: ["AI Next Action", "Property / Dir.", "Last Activity IST", "WA & Email Logs", "Raw Payload JSON"],
  },
];

export default function Slide09Journey360() {
  return (
    <div className="bg-grid-dark relative h-full w-full overflow-hidden bg-[#070514] text-white">
      <SlideHeader
        eyebrow="Lead Management & Journey Explorer"
        title="1 Row = 1 Customer."
        highlight="31 Live Columns."
        subtitle="Click any lead row to open the full Journey 360° drawer — ad video, retries, AI call audio & WhatsApp history."
        dark
        slideNum="09"
      />

      {/* 5-Pillar 31-Column Anatomy Bar */}
      <div className="relative z-10 mx-[72px] mt-[26px] grid grid-cols-5 gap-4">
        {PILLARS.map(({ title, color, items }) => (
          <div key={title} className={`rounded-[22px] border p-5 backdrop-blur-md ${color}`}>
            <div className="text-[20px] font-extrabold text-white">{title}</div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {items.map((it) => (
                <span
                  key={it}
                  className="rounded-md bg-black/35 px-2.5 py-1 text-[13px] font-semibold text-white/85"
                >
                  {it}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 2 Real Portal Screenshots */}
      <div className="relative z-10 mx-[72px] mt-[26px] grid h-[545px] grid-cols-[1.08fr_0.92fr] gap-7">
        <BrowserFrame
          src="/portal/13-lead-management-table.jpg"
          alt="Lead Management Table"
          url="leadpulse.ai/dashboard/lead-management"
          dark
          badge="261 Journeys"
        />
        <BrowserFrame
          src="/portal/14-journey-360-drawer.jpg"
          alt="Customer Journey 360 Drawer"
          url="leadpulse.ai/dashboard/lead-management?journey=VW-FB4"
          dark
          badge="360° Drawer"
        />
      </div>
    </div>
  );
}
