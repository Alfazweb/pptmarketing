"use client";

import React from "react";
import { Plug, Link2, Bot, Rocket } from "lucide-react";
import { SlideHeader } from "@/components/deck/DeckUI";

const PHASES = [
  {
    day: "DAY 1",
    title: "Connect Accounts",
    desc: "Plug in Meta Ads, Razorpay gateways, WhatsApp QR / WATI & Gmail inside 1 RBAC portal.",
    Icon: Plug,
    color: "from-violet-500 to-purple-600",
    glow: "shadow-[0_0_40px_rgba(139,92,246,0.45)]",
  },
  {
    day: "DAY 3",
    title: "Sync Funnels & UTM",
    desc: "Map landing pages (/fb4, /sales, etc.) & stitch UTM video IDs directly into Razorpay orders.",
    Icon: Link2,
    color: "from-blue-500 to-indigo-600",
    glow: "shadow-[0_0_40px_rgba(59,130,246,0.45)]",
  },
  {
    day: "DAY 5",
    title: "Launch AI Agents",
    desc: "Train Voice AI + WhatsApp AI on your Knowledge Base & activate 3 AM failed-payment recovery.",
    Icon: Bot,
    color: "from-pink-500 to-rose-600",
    glow: "shadow-[0_0_40px_rgba(236,72,153,0.45)]",
  },
  {
    day: "DAY 7",
    title: "Full CEO Autopilot",
    desc: "Automated 9 AM WhatsApp + Email + Signed A4 PDF briefings live. Ask AI anything 24×7!",
    Icon: Rocket,
    color: "from-emerald-500 to-teal-500",
    glow: "shadow-[0_0_40px_rgba(16,185,129,0.5)]",
  },
];

export default function Slide13Roadmap() {
  return (
    <div className="bg-grid-dark relative h-full w-full overflow-hidden bg-[#070514] text-white">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[1400px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[130px]"
        style={{ background: "linear-gradient(90deg, #7C3AED, #3B82F6, #EC4899, #10B981)" }}
      />

      <SlideHeader
        eyebrow="7-Day Implementation Roadmap"
        title="From Scattered Chaos to"
        highlight="Full AI Autopilot"
        subtitle="Watch how fast your company goes live — zero engineering headache for your team."
        dark
        slideNum="13"
      />

      {/* Animated Flowing Track + 4 Nodes */}
      <div className="relative z-10 mx-[72px] mt-[90px] h-[560px]">
        {/* Flowing SVG electricity highway */}
        <svg
          viewBox="0 0 1776 160"
          className="pointer-events-none absolute left-0 right-0 top-[44px] h-[160px] w-full"
          fill="none"
        >
          <path
            d="M 100 80 C 320 20, 440 140, 620 80 C 800 20, 960 140, 1140 80 C 1320 20, 1480 140, 1676 80"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="roadGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="35%" stopColor="#60A5FA" />
              <stop offset="68%" stopColor="#F472B6" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>
          </defs>
          <path
            d="M 100 80 C 320 20, 440 140, 620 80 C 800 20, 960 140, 1140 80 C 1320 20, 1480 140, 1676 80"
            stroke="url(#roadGrad)"
            strokeWidth="8"
            strokeLinecap="round"
            className="wire-current"
          />
        </svg>

        <div className="grid grid-cols-4 gap-8">
          {PHASES.map(({ day, title, desc, Icon, color, glow }) => (
            <div key={day} className="relative flex flex-col items-center text-center">
              <div
                className={`relative z-10 flex h-[112px] w-[112px] items-center justify-center rounded-[32px] bg-gradient-to-br ${color} text-white ${glow} border-4 border-[#070514]`}
              >
                <Icon className="h-12 w-12" strokeWidth={2.2} />
              </div>

              <div className="mt-8 w-full rounded-[28px] border border-white/15 bg-white/[0.05] p-7 backdrop-blur-md">
                <span
                  className={`inline-block rounded-full bg-gradient-to-r ${color} px-4 py-1 text-[15px] font-extrabold tracking-[0.12em] text-white`}
                >
                  {day}
                </span>
                <h3 className="mt-4 text-[30px] font-extrabold text-white">{title}</h3>
                <p className="mt-3 text-[19px] leading-[1.45] text-white/72">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Promise */}
      <div className="mx-[72px] mt-[10px] text-center text-[26px] font-bold text-violet-200">
        Start this Monday → <span className="text-emerald-400">Next Monday 9:00 AM</span>, your first AI Revenue Briefing lands on WhatsApp.
      </div>
    </div>
  );
}
