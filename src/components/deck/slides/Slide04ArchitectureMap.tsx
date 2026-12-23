"use client";

import React from "react";
import {
  Video,
  Globe,
  CreditCard,
  BrainCircuit,
  PhoneCall,
  MessageCircle,
  LayoutDashboard,
  FileText,
  Zap,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/DeckUI";

export default function Slide04ArchitectureMap() {
  return (
    <div className="bg-grid-dark relative h-full w-full overflow-hidden bg-[#070514] text-white">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[140px]"
        style={{ background: "radial-gradient(circle, #7C3AED 0%, transparent 70%)" }}
      />

      <SlideHeader
        eyebrow="Live System Blueprint · Animated Flow"
        title="How LeadPulse Wires"
        highlight="Every Rupee & Lead"
        subtitle="Watch the live current flow from Ad Click → UTM Capture → Gateway → AI Recovery → CEO Briefing."
        dark
        slideNum="04"
      />

      {/* Full-width SVG Animated Current Architecture Map */}
      <div className="relative z-10 mx-auto mt-[34px] h-[740px] w-[1780px]">
        <svg viewBox="0 0 1780 740" className="absolute inset-0 h-full w-full" fill="none">
          {/* LEFT -> CENTER wires */}
          {[
            "M 370 150 C 560 150, 560 365, 740 365",
            "M 370 365 L 740 365",
            "M 370 580 C 560 580, 560 365, 740 365",
          ].map((d, i) => (
            <React.Fragment key={i}>
              <path d={d} stroke="rgba(167,139,250,0.22)" strokeWidth="6" />
              <path
                d={d}
                stroke={i === 2 ? "#34D399" : "#A78BFA"}
                strokeWidth="4.5"
                strokeLinecap="round"
                className={i === 2 ? "wire-current-emerald" : "wire-current"}
              />
            </React.Fragment>
          ))}

          {/* CENTER -> RIGHT wires */}
          {[
            { d: "M 1040 365 C 1220 365, 1220 115, 1390 115", c: "#60A5FA" },
            { d: "M 1040 365 C 1220 365, 1220 280, 1390 280", c: "#F472B6" },
            { d: "M 1040 365 C 1220 365, 1220 450, 1390 450", c: "#34D399" },
            { d: "M 1040 365 C 1220 365, 1220 615, 1390 615", c: "#FBBF24" },
          ].map(({ d, c }, i) => (
            <React.Fragment key={i}>
              <path d={d} stroke="rgba(255,255,255,0.14)" strokeWidth="6" />
              <path
                d={d}
                stroke={c}
                strokeWidth="4.5"
                strokeLinecap="round"
                className="wire-current"
              />
            </React.Fragment>
          ))}
        </svg>

        {/* COLUMN 1: INPUT SOURCES */}
        {[
          {
            top: 70,
            title: "Meta Ads (10+ Accounts)",
            desc: "Video Creatives · Campaigns · Spend",
            Icon: Video,
            color: "border-blue-400/40 bg-blue-500/10 text-blue-300",
          },
          {
            top: 285,
            title: "Landing Pages + UTM",
            desc: "/fb4 · /sales · /direct · Abandoned Forms",
            Icon: Globe,
            color: "border-violet-400/40 bg-violet-500/10 text-violet-300",
          },
          {
            top: 500,
            title: "Razorpay (10+ Gateways)",
            desc: "Captured · Failed · Refunds · Net Payout",
            Icon: CreditCard,
            color: "border-emerald-400/40 bg-emerald-500/10 text-emerald-300",
          },
        ].map(({ top, title, desc, Icon, color }) => (
          <div
            key={title}
            style={{ top }}
            className={`absolute left-[20px] flex h-[160px] w-[350px] flex-col justify-center rounded-[26px] border-2 px-7 backdrop-blur-md shadow-2xl ${color}`}
          >
            <div className="mb-3 flex items-center gap-3">
              <Icon className="h-9 w-9" />
              <span className="text-[13px] font-bold uppercase tracking-[0.14em] opacity-80">
                Live Input
              </span>
            </div>
            <div className="text-[25px] font-extrabold text-white">{title}</div>
            <div className="mt-1 text-[16px] text-white/70">{desc}</div>
          </div>
        ))}

        {/* CENTER HUB: LEADPULSE BRAIN */}
        <div className="absolute left-[740px] top-[210px] flex h-[310px] w-[300px] flex-col items-center justify-center rounded-[44px] border-2 border-violet-400/70 bg-gradient-to-br from-[#3B1A8A] via-[#1B1040] to-[#0B1E29] text-center shadow-[0_0_90px_rgba(124,58,237,0.65)]">
          <div className="relative mb-4 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#A78BFA] to-[#10B981] text-white shadow-xl">
            <BrainCircuit className="h-14 w-14" strokeWidth={2.1} />
          </div>
          <div className="text-[32px] font-extrabold tracking-tight">LeadPulse</div>
          <div className="text-[17px] font-bold uppercase tracking-[0.14em] text-emerald-300">
            AI Revenue Brain
          </div>
          <div className="mt-4 rounded-full border border-white/15 bg-white/10 px-4 py-1 text-[14px] font-semibold text-white/85">
            Real-Time PostgreSQL + UTM Match
          </div>
        </div>

        {/* COLUMN 3: OUTPUT ENGINES */}
        {[
          {
            top: 45,
            title: "Unified Live Dashboard",
            desc: "ROAS · Net Profit · 31-Col Journey 360°",
            Icon: LayoutDashboard,
            border: "border-blue-400/40",
            iconBg: "bg-blue-500/20 text-blue-300",
          },
          {
            top: 210,
            title: "AI Voice Telemate",
            desc: "3 AM Recovery Calls + Old Data Blasts",
            Icon: PhoneCall,
            border: "border-pink-400/40",
            iconBg: "bg-pink-500/20 text-pink-300",
          },
          {
            top: 380,
            title: "AI WhatsApp Mate",
            desc: "Payment Links · Objection Solving · WATI/QR",
            Icon: MessageCircle,
            border: "border-emerald-400/40",
            iconBg: "bg-emerald-500/20 text-emerald-300",
          },
          {
            top: 545,
            title: "CEO Briefing & AI Chat",
            desc: "Daily WA + Email + PDF · Ask 'Loss kyun?'",
            Icon: FileText,
            border: "border-amber-400/40",
            iconBg: "bg-amber-500/20 text-amber-300",
          },
        ].map(({ top, title, desc, Icon, border, iconBg }) => (
          <div
            key={title}
            style={{ top }}
            className={`absolute left-[1390px] flex h-[140px] w-[370px] items-center gap-5 rounded-[24px] border-2 bg-white/[0.06] px-6 backdrop-blur-md shadow-xl ${border}`}
          >
            <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${iconBg}`}>
              <Icon className="h-8 w-8" />
            </div>
            <div>
              <div className="text-[24px] font-extrabold text-white">{title}</div>
              <div className="mt-0.5 text-[16px] text-white/68">{desc}</div>
            </div>
          </div>
        ))}

        {/* Bottom caption */}
        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/15 bg-white/5 px-6 py-2 text-[17px] font-semibold text-white/75">
          <Zap className="h-5 w-5 text-emerald-400" />
          Zero manual CSV uploads · Zero disconnected tools · 100% live bi-directional sync
        </div>
      </div>
    </div>
  );
}
