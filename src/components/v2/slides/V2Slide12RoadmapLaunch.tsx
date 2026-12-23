"use client";

import React from "react";
import {
  Plug,
  Link2,
  Bot,
  Rocket,
  PenTool,
  Lock,
  Palette,
  MousePointerClick,
  ArrowRight,
  Eraser,
} from "lucide-react";
import { SlideTopBar } from "@/components/v2/BrandMarks";

const ROADMAP = [
  { day: "DAY 1", t: "Connect Portals", d: "Meta, Razorpay, WA QR & Gmail in 1 login.", Icon: Plug, c: "from-violet-500 to-purple-600" },
  { day: "DAY 3", t: "Map Funnels & UTM", d: "Stitch video IDs into Razorpay orders.", Icon: Link2, c: "from-blue-500 to-indigo-600" },
  { day: "DAY 5", t: "Activate AI Agents", d: "3 AM Voice + WhatsApp recovery live.", Icon: Bot, c: "from-pink-500 to-rose-600" },
  { day: "DAY 7", t: "Full Autopilot", d: "9 AM WA + A4 PDF CEO briefings live.", Icon: Rocket, c: "from-emerald-500 to-teal-500" },
];

export default function V2Slide12RoadmapLaunch() {
  return (
    <div className="bg-n8n-dots relative h-full w-full overflow-hidden text-white">
      <SlideTopBar
        eyebrow="War Room + 7-Day Launch Plan"
        title="Annotate Live."
        highlight="Launch in 7 Days."
        dark
        num="12"
      />

      {/* TOP: Flowing 7-Day Roadmap */}
      <div className="relative mx-[72px] mt-[38px]">
        <svg viewBox="0 0 1776 110" className="pointer-events-none absolute left-0 right-0 top-[24px] h-[110px] w-full" fill="none">
          <path d="M 120 55 Q 440 10 620 55 T 1140 55 T 1656 55" stroke="rgba(255,255,255,0.14)" strokeWidth="8" />
          <defs>
            <linearGradient id="rmGradV2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="35%" stopColor="#60A5FA" />
              <stop offset="68%" stopColor="#F472B6" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>
          </defs>
          <path d="M 120 55 Q 440 10 620 55 T 1140 55 T 1656 55" stroke="url(#rmGradV2)" strokeWidth="6" strokeLinecap="round" className="cable-flow" />
        </svg>

        <div className="relative z-10 grid grid-cols-4 gap-7">
          {ROADMAP.map(({ day, t, d, Icon, c }) => (
            <div key={day} className="flex flex-col items-center text-center">
              <div className={`flex h-24 w-24 items-center justify-center rounded-[28px] border-4 border-[#0b0c10] bg-gradient-to-br ${c} shadow-2xl`}>
                <Icon className="h-11 w-11 text-white" />
              </div>
              <div className="mt-5 w-full rounded-[26px] border border-white/12 bg-white/[0.05] px-6 py-5 backdrop-blur-md">
                <span className={`rounded-full bg-gradient-to-r ${c} px-3.5 py-0.5 text-[12px] font-black tracking-widest`}>
                  {day}
                </span>
                <div className="mt-2.5 text-[24px] font-extrabold">{t}</div>
                <div className="mt-1 text-[16px] text-white/68">{d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM: Coded Radial Quick Wheel Showcase + Final CTA */}
      <div className="mx-[72px] mt-[38px] grid h-[338px] grid-cols-[0.88fr_1.12fr] gap-8">
        {/* Coded Annotate Radial Wheel */}
        <div className="flex items-center gap-8 rounded-[34px] border border-violet-400/35 bg-gradient-to-br from-[#1b1338] to-[#0f1018] p-8 shadow-2xl">
          <div className="relative flex h-[230px] w-[230px] shrink-0 items-center justify-center rounded-full border-2 border-violet-400/45 bg-[#120d26] shadow-[0_0_50px_rgba(124,58,237,0.4)]">
            <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-violet-600 text-xs font-bold shadow-lg">
              <MousePointerClick className="h-6 w-6" />
              Scroll
            </div>
            {[
              { l: "Draw", pos: "top-3 left-1/2 -translate-x-1/2", Icon: PenTool },
              { l: "Color", pos: "right-3 top-1/2 -translate-y-1/2", Icon: Palette },
              { l: "Clear", pos: "bottom-3 left-1/2 -translate-x-1/2", Icon: Eraser },
              { l: "Lock", pos: "left-3 top-1/2 -translate-y-1/2", Icon: Lock },
            ].map(({ l, pos, Icon }) => (
              <div key={l} className={`absolute ${pos} flex flex-col items-center text-[11px] font-bold text-white/80`}>
                <Icon className="h-5 w-5 text-emerald-300" />
                {l}
              </div>
            ))}
          </div>

          <div>
            <span className="rounded-full bg-violet-500/25 px-3 py-1 text-[12px] font-black uppercase tracking-wider text-violet-200">
              Built-in War Room
            </span>
            <h3 className="mt-3 text-[30px] font-extrabold leading-tight">
              Live Screen Annotate Wheel
            </h3>
            <p className="mt-2 text-[17px] leading-[1.45] text-white/70">
              Right-click anywhere on the dashboard to draw circles, arrows &amp; action plans directly over live revenue charts during team huddles!
            </p>
          </div>
        </div>

        {/* Final Close Card with Cinematic Boardroom Backdrop */}
        <div
          className="relative flex flex-col items-start justify-center overflow-hidden rounded-[34px] border border-emerald-400/35 p-10 shadow-[0_30px_80px_rgba(16,185,129,0.22)]"
          style={{ background: "linear-gradient(135deg, #1b1140 0%, #0d2b24 100%)" }}
        >
          <img
            src="/assets/team-warroom.jpg"
            alt="Leadership team collaborating on LeadPulse"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "linear-gradient(90deg, rgba(16,11,38,0.92) 0%, rgba(13,43,36,0.68) 100%)" }}
          />
          <div className="relative z-10 text-[14px] font-black uppercase tracking-[0.16em] text-emerald-300">
            Ready to Start?
          </div>
          <h2 className="relative z-10 mt-2 text-[48px] font-extrabold leading-[1.06] tracking-tight">
            Test LeadPulse on <span className="text-emerald-300">1 Live Funnel</span> First.
          </h2>
          <p className="relative z-10 mt-3 text-[20px] text-white/85">
            Zero risk. Watch exact leaked revenue recovered in your first 30 days.
          </p>
          <div className="relative z-10 mt-7 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#10B981] px-9 py-4 text-[22px] font-extrabold text-white shadow-xl">
            Start Your 7-Day Live Pilot <ArrowRight className="h-6 w-6" />
          </div>
        </div>
      </div>
    </div>
  );
}
