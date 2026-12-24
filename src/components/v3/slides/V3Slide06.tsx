"use client";

import React, { useState } from "react";
import {
  Home,
  BarChart3,
  Users,
  Zap,
  CreditCard,
  Video,
  PhoneCall,
  MessageSquare,
} from "lucide-react";
import { LPWordmark, SlideFrame } from "@/components/v3/DeckChrome";

type TabKey = "unified" | "meta" | "razorpay";

const DATA_POINTS = [
  { day: "01 Nov", cap: 18400, net: 17910, spend: 9200, fail: 1499, leads: 14 },
  { day: "04 Nov", cap: 26200, net: 25490, spend: 11800, fail: 2998, leads: 19 },
  { day: "07 Nov", cap: 14100, net: 13720, spend: 8400, fail: 1499, leads: 11 },
  { day: "10 Nov", cap: 22900, net: 22280, spend: 10900, fail: 4497, leads: 17 },
  { day: "13 Nov", cap: 29800, net: 28990, spend: 14200, fail: 2998, leads: 23 },
  { day: "16 Nov", cap: 24500, net: 23840, spend: 12100, fail: 1499, leads: 18 },
  { day: "19 Nov", cap: 34200, net: 33270, spend: 15800, fail: 4497, leads: 26 },
  { day: "22 Nov", cap: 27600, net: 26850, spend: 12600, fail: 2998, leads: 21 },
  { day: "25 Nov", cap: 31400, net: 30550, spend: 13900, fail: 1499, leads: 24 },
  { day: "28 Nov", cap: 28900, net: 28110, spend: 12800, fail: 1499, leads: 22 },
  { day: "30 Nov", cap: 36500, net: 35510, spend: 16200, fail: 2998, leads: 29 },
];

const TAB_DATA: Record<
  TabKey,
  {
    kpis: { k: string; v: string; d: string; c: string }[];
    funnelTitle: string;
    funnel: { l: string; v: string; p: string; w: string; c: string }[];
  }
> = {
  unified: {
    kpis: [
      { k: "Gross Captured Revenue", v: "₹42,84,500", d: "Net ₹41,69,100", c: "text-[#059669]" },
      { k: "Meta Ad Spend & ROAS", v: "₹17,85,200", d: "2.40x ROAS", c: "text-[#5b21b6]" },
      { k: "Checkout Conversion", v: "86.4%", d: "2,240 / 2,592 paid", c: "text-[#0a0b0f]" },
      { k: "AI Recovery Queue", v: "318 Leads", d: "₹6.4L active pool", c: "text-[#b91c1c]" },
    ],
    funnelTitle: "Checkout Conversion Funnel",
    funnel: [
      { l: "Checkouts Started", v: "261", p: "100%", w: "100%", c: "bg-[#0a0b0f]" },
      { l: "Final Paid Buyers", v: "224", p: "85.8%", w: "86%", c: "bg-[#059669]" },
      { l: "First-Attempt Paid", v: "176", p: "67.4%", w: "67%", c: "bg-[#5b21b6]" },
      { l: "Recovered After Fail", v: "48", p: "18.4%", w: "28%", c: "bg-[#d97706]" },
      { l: "Post-Purchase Upgrades", v: "18", p: "6.9%", w: "14%", c: "bg-[#6b7280]" },
    ],
  },
  meta: {
    kpis: [
      { k: "Total Meta Ad Spend", v: "₹17,85,200", d: "42 active campaigns", c: "text-[#5b21b6]" },
      { k: "Attributed Revenue", v: "₹42,84,500", d: "2.40x verified ROAS", c: "text-[#059669]" },
      { k: "Outbound Link Clicks", v: "84,620", d: "2.14% CTR · ₹21.10 CPC", c: "text-[#0a0b0f]" },
      { k: "Verified Meta Buyers", v: "1,840 Paid", d: "318 failed · ₹970 CPA", c: "text-[#b91c1c]" },
    ],
    funnelTitle: "Meta Ads Conversion Funnel",
    funnel: [
      { l: "Impressions", v: "39,54,200", p: "100%", w: "100%", c: "bg-[#0a0b0f]" },
      { l: "Link Clicks", v: "84,620", p: "2.14%", w: "74%", c: "bg-[#5b21b6]" },
      { l: "Landing Page Views", v: "72,940", p: "86.2%", w: "62%", c: "bg-[#3b82f6]" },
      { l: "Add-to-Cart / Checkout", v: "2,592", p: "3.6%", w: "36%", c: "bg-[#d97706]" },
      { l: "Gateway Verified Buy", v: "1,840", p: "71.0%", w: "24%", c: "bg-[#059669]" },
    ],
  },
  razorpay: {
    kpis: [
      { k: "Gross Captured Vol.", v: "₹42,84,500", d: "2,240 captured orders", c: "text-[#059669]" },
      { k: "Net Bank Settlement", v: "₹41,69,100", d: "97.3% reconciled", c: "text-[#5b21b6]" },
      { k: "Fee + 18% GST", v: "₹1,15,400", d: "2.69% effective TDR", c: "text-[#d97706]" },
      { k: "Auth Rate & Declines", v: "86.4%", d: "318 failed / 2,592 tries", c: "text-[#b91c1c]" },
    ],
    funnelTitle: "Payment Rail & Decline Split",
    funnel: [
      { l: "UPI Captured", v: "₹36.8L", p: "85.9%", w: "93%", c: "bg-[#5b21b6]" },
      { l: "Cards Captured", v: "₹6.0L", p: "14.1%", w: "44%", c: "bg-[#059669]" },
      { l: "UPI Timeouts", v: "218", p: "68.5%", w: "70%", c: "bg-[#ef4444]" },
      { l: "Bank Declined", v: "64", p: "20.1%", w: "30%", c: "bg-[#f59e0b]" },
      { l: "Insufficient Funds", v: "36", p: "11.3%", w: "16%", c: "bg-[#6b7280]" },
    ],
  },
};

export default function V3Slide06() {
  const [tab, setTab] = useState<TabKey>("unified");
  const [hoverIdx, setHoverIdx] = useState<number>(4); // Default hovered on 13 Nov so tooltip shows immediately

  const current = TAB_DATA[tab];
  const maxY = 40000;
  const W = 780;
  const H = 235;
  const stepX = W / (DATA_POINTS.length - 1);

  const toPath = (key: "cap" | "net" | "spend" | "fail") =>
    DATA_POINTS.map((p, i) => {
      const x = i * stepX;
      const y = H - (p[key] / maxY) * (H - 18) - 8;
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    }).join(" ");

  const activePoint = DATA_POINTS[hoverIdx];
  const activeX = hoverIdx * stepX;

  return (
    <SlideFrame
      section="Proof · See It Live Right Now"
      title="Stop opening 5 tabs to find out if today was profitable"
      subtitle="Click any tab or hover the chart — verify exact Revenue, Net Bank Payout, Ad Spend, Failed Pool & Leads in 2 seconds."
      num="08"
    >
      <div className="flex h-[710px] overflow-hidden rounded-2xl border border-[#e5e7eb] bg-[#fafafa] shadow-sm">
        {/* Sidebar */}
        <aside className="flex w-[244px] shrink-0 flex-col border-r border-[#e5e7eb] bg-white p-5">
          <LPWordmark />
          <div className="mt-8 space-y-1">
            {[
              { l: "Overview", Icon: Home, target: "unified" as TabKey },
              { l: "Meta Video Ads", Icon: Video, target: "meta" as TabKey },
              { l: "Razorpay Ledger", Icon: CreditCard, target: "razorpay" as TabKey },
              { l: "Analytics", Icon: BarChart3 },
              { l: "Lead Journey 360°", Icon: Users },
              { l: "Automation Hub", Icon: Zap },
              { l: "AI Voice Telemate", Icon: PhoneCall },
              { l: "AI WhatsApp Mate", Icon: MessageSquare },
            ].map(({ l, Icon, target }) => {
              const active = target === tab;
              return (
                <button
                  key={l}
                  type="button"
                  onClick={() => target && setTab(target)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-left text-[14px] font-medium transition cursor-pointer ${
                    active
                      ? "bg-[#f3f0ff] font-semibold text-[#5b21b6]"
                      : "text-[#525866] hover:bg-[#f9fafb]"
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.8} />
                  {l}
                </button>
              );
            })}
          </div>
          <div className="mt-auto rounded-lg border border-[#e5e7eb] bg-[#fafafa] p-3.5">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#059669]">
              <span className="h-2 w-2 rounded-full bg-[#059669] animate-pulse" />
              Live Interactive Data
            </div>
            <div className="mt-0.5 text-[13px] font-semibold text-[#0a0b0f]">
              GlobalInch · Vastu Wheel
            </div>
          </div>
        </aside>

        {/* Main Interactive View */}
        <div className="flex flex-1 flex-col gap-5 p-7">
          {/* Interactive Tabs */}
          <div className="flex items-center justify-between">
            <div className="flex gap-1 rounded-lg border border-[#e5e7eb] bg-white p-1 text-[13px] font-medium">
              {[
                { key: "unified" as TabKey, label: "All Unified Overview" },
                { key: "meta" as TabKey, label: "Meta Ads Intelligence" },
                { key: "razorpay" as TabKey, label: "Razorpay Settlements" },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  className={`rounded-md px-4 py-1.5 transition cursor-pointer ${
                    tab === t.key
                      ? "bg-[#0a0b0f] font-semibold text-white"
                      : "text-[#6b7280] hover:text-[#0a0b0f]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <span className="rounded-lg border border-[#e5e7eb] bg-white px-3.5 py-1.5 text-[13px] font-semibold text-[#374151]">
              01–30 Nov 2026 · Click tabs to switch
            </span>
          </div>

          {/* 4 Live KPI Cards */}
          <div className="grid grid-cols-4 gap-4">
            {current.kpis.map((m) => (
              <div key={m.k} className="rounded-xl border border-[#e5e7eb] bg-white p-5 transition hover:border-[#c4b5fd]">
                <div className="text-[12.5px] font-medium text-[#6b7280]">{m.k}</div>
                <div className="mt-2 text-[30px] font-semibold tracking-[-0.03em] text-[#0a0b0f] tabular-nums">
                  {m.v}
                </div>
                <div className={`mt-1.5 text-[13px] font-semibold ${m.c}`}>{m.d}</div>
              </div>
            ))}
          </div>

          {/* Interactive Chart + Dynamic Funnel */}
          <div className="grid flex-1 grid-cols-[1.5fr_0.9fr] gap-5">
            <div className="relative flex flex-col rounded-xl border border-[#e5e7eb] bg-white p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[17px] font-semibold text-[#0a0b0f]">
                    Live Daily Performance (Hover points)
                  </div>
                  <div className="text-[12.5px] text-[#6b7280]">
                    {activePoint.day}:{" "}
                    <span className="font-semibold text-[#5b21b6]">Cap ₹{activePoint.cap.toLocaleString("en-IN")}</span> ·{" "}
                    <span className="font-semibold text-[#059669]">Net ₹{activePoint.net.toLocaleString("en-IN")}</span> ·{" "}
                    <span className="font-semibold text-[#2563eb]">Spend ₹{activePoint.spend.toLocaleString("en-IN")}</span> ·{" "}
                    <span className="font-semibold text-[#dc2626]">Fail ₹{activePoint.fail.toLocaleString("en-IN")}</span> ·{" "}
                    <span className="font-semibold text-[#0a0b0f]">{activePoint.leads} leads</span>
                  </div>
                </div>
              </div>

              <svg
                viewBox={`0 0 ${W} ${H}`}
                className="mt-5 flex-1 w-full overflow-visible"
                fill="none"
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const relX = ((e.clientX - rect.left) / rect.width) * W;
                  const idx = Math.max(0, Math.min(DATA_POINTS.length - 1, Math.round(relX / stepX)));
                  setHoverIdx(idx);
                }}
              >
                {[0.2, 0.45, 0.7, 0.95].map((r) => (
                  <line key={r} x1="0" y1={H * r} x2={W} y2={H * r} stroke="#f3f4f6" strokeWidth="1" />
                ))}

                {/* Captured area */}
                <path
                  d={`${toPath("cap")} L ${W} ${H} L 0 ${H} Z`}
                  fill="rgba(91,33,182,0.08)"
                />
                {/* Lines */}
                <path d={toPath("cap")} stroke="#5b21b6" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d={toPath("net")} stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d={toPath("spend")} stroke="#2563eb" strokeWidth="2" strokeDasharray="6 5" strokeLinecap="round" />
                <path d={toPath("fail")} stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />

                {/* Interactive Crosshair + Active Dot */}
                <line
                  x1={activeX}
                  y1={0}
                  x2={activeX}
                  y2={H}
                  stroke="#7c3aed"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <circle
                  cx={activeX}
                  cy={H - (activePoint.cap / maxY) * (H - 18) - 8}
                  r="6"
                  fill="#5b21b6"
                  stroke="white"
                  strokeWidth="2.5"
                />
                <circle
                  cx={activeX}
                  cy={H - (activePoint.spend / maxY) * (H - 18) - 8}
                  r="5"
                  fill="#2563eb"
                  stroke="white"
                  strokeWidth="2"
                />
                <circle
                  cx={activeX}
                  cy={H - (activePoint.fail / maxY) * (H - 18) - 8}
                  r="5"
                  fill="#ef4444"
                  stroke="white"
                  strokeWidth="2"
                />
              </svg>

              {/* X-axis dates */}
              <div className="mt-2 flex justify-between text-[11px] font-medium text-[#9ca3af] tabular-nums">
                {DATA_POINTS.map((p, i) => (
                  <button
                    key={p.day}
                    type="button"
                    onClick={() => setHoverIdx(i)}
                    className={`cursor-pointer transition ${
                      i === hoverIdx ? "font-bold text-[#5b21b6]" : "hover:text-[#374151]"
                    }`}
                  >
                    {p.day}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Funnel */}
            <div className="flex flex-col justify-between rounded-xl border border-[#e5e7eb] bg-white p-6">
              <div className="text-[17px] font-semibold text-[#0a0b0f]">
                {current.funnelTitle}
              </div>
              {current.funnel.map((s) => (
                <div key={s.l}>
                  <div className="mb-1.5 flex items-center justify-between text-[13.5px]">
                    <span className="font-medium text-[#374151]">{s.l}</span>
                    <span className="font-semibold text-[#0a0b0f] tabular-nums">
                      {s.v} <span className="ml-1 text-[#9ca3af]">{s.p}</span>
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#f3f4f6]">
                    <div
                      style={{ width: s.w }}
                      className={`h-full rounded-full transition-all duration-500 ${s.c}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
