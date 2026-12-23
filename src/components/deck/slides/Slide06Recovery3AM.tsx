"use client";

import React from "react";
import {
  Moon,
  PhoneCall,
  MessageCircle,
  CheckCircle2,
  XCircle,
  Database,
  FileWarning,
  CreditCard,
} from "lucide-react";
import { SlideHeader } from "@/components/deck/DeckUI";

export default function Slide06Recovery3AM() {
  return (
    <div className="bg-grid-dark relative h-full w-full overflow-hidden bg-[#070514] text-white">
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-[600px] w-[600px] rounded-full opacity-35 blur-[130px]"
        style={{ background: "radial-gradient(circle, #EC4899 0%, transparent 70%)" }}
      />

      <SlideHeader
        eyebrow="Hero Feature · 24×7 Autonomous Recovery"
        title="The"
        highlight="3:00 AM AI Recovery Engine"
        subtitle="Even while your entire team sleeps, LeadPulse catches dropped buyers and closes them automatically."
        dark
        slideNum="06"
      />

      {/* Top: 3 Lead Types Captured */}
      <div className="relative z-10 mx-[72px] mt-[30px] grid grid-cols-3 gap-6">
        {[
          {
            title: "1. Direct Paid",
            desc: "Completed first attempt — logged instantly with full UTM & GST payout.",
            Icon: CreditCard,
            badge: "AUTO SYNCED",
            cls: "border-emerald-400/35 bg-emerald-500/10 text-emerald-300",
          },
          {
            title: "2. Failed Payment",
            desc: "UPI timeout, insufficient funds, bank decline — pushed to AI Queue.",
            Icon: XCircle,
            badge: "AI TRIGGERED",
            cls: "border-rose-400/35 bg-rose-500/10 text-rose-300",
          },
          {
            title: "3. Form-Filled Drop-off",
            desc: "Neither paid nor failed — customer filled form & exited. Captured silently!",
            Icon: FileWarning,
            badge: "HIDDEN GOLD",
            cls: "border-amber-400/35 bg-amber-500/10 text-amber-300",
          },
        ].map(({ title, desc, Icon, badge, cls }) => (
          <div key={title} className={`rounded-[22px] border-2 px-6 py-4 backdrop-blur-md ${cls}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 text-[23px] font-extrabold text-white">
                <Icon className="h-7 w-7" />
                {title}
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-[12px] font-bold tracking-wider">
                {badge}
              </span>
            </div>
            <p className="mt-2 text-[17px] text-white/75">{desc}</p>
          </div>
        ))}
      </div>

      {/* Main Animated 3:00 AM Timeline Flowchart */}
      <div className="relative z-10 mx-[72px] mt-[34px] h-[540px] rounded-[34px] border border-white/15 bg-white/[0.03] p-8 backdrop-blur-md">
        <svg viewBox="0 0 1640 460" className="absolute inset-8 h-[460px] w-[1640px]" fill="none">
          {/* Step 1 -> Step 2 */}
          <line x1="290" y1="230" x2="430" y2="230" stroke="rgba(255,255,255,0.18)" strokeWidth="6" />
          <line x1="290" y1="230" x2="430" y2="230" stroke="#F472B6" strokeWidth="5" className="wire-current" />

          {/* Step 2 -> YES branch (Top) */}
          <path d="M 730 190 C 810 190, 810 110, 900 110" stroke="rgba(52,211,153,0.22)" strokeWidth="6" />
          <path d="M 730 190 C 810 190, 810 110, 900 110" stroke="#34D399" strokeWidth="5" className="wire-current-emerald" />

          {/* Step 2 -> NO branch (Bottom) */}
          <path d="M 730 270 C 810 270, 810 350, 900 350" stroke="rgba(167,139,250,0.22)" strokeWidth="6" />
          <path d="M 730 270 C 810 270, 810 350, 900 350" stroke="#A78BFA" strokeWidth="5" className="wire-current" />

          {/* Both -> Final CRM Sync */}
          <path d="M 1240 110 C 1320 110, 1310 230, 1370 230" stroke="rgba(52,211,153,0.22)" strokeWidth="6" />
          <path d="M 1240 110 C 1320 110, 1310 230, 1370 230" stroke="#34D399" strokeWidth="5" className="wire-current-emerald" />
          <path d="M 1240 350 C 1320 350, 1310 230, 1370 230" stroke="rgba(167,139,250,0.22)" strokeWidth="6" />
          <path d="M 1240 350 C 1320 350, 1310 230, 1370 230" stroke="#A78BFA" strokeWidth="5" className="wire-current" />
        </svg>

        {/* Node 1: 3:00 AM Trigger */}
        <div className="absolute left-[32px] top-[148px] flex h-[240px] w-[290px] flex-col items-center justify-center rounded-[28px] border-2 border-rose-400/50 bg-[#231024] p-6 text-center shadow-2xl">
          <Moon className="mb-3 h-14 w-14 text-rose-400" />
          <div className="rounded-full bg-rose-500/20 px-3.5 py-1 text-[14px] font-bold text-rose-300">
            03:00 AM IST
          </div>
          <div className="mt-3 text-[25px] font-extrabold">Payment Failed</div>
          <div className="mt-1 text-[16px] text-white/65">or Form Abandoned</div>
        </div>

        {/* Node 2: AI Voice Call */}
        <div className="absolute left-[462px] top-[132px] flex h-[272px] w-[300px] flex-col items-center justify-center rounded-[28px] border-2 border-pink-400/60 bg-gradient-to-b from-[#331345] to-[#1a0d2e] p-6 text-center shadow-[0_0_50px_rgba(236,72,153,0.3)]">
          <PhoneCall className="mb-3 h-14 w-14 text-pink-300" />
          <div className="rounded-full bg-pink-500/20 px-3.5 py-1 text-[14px] font-bold text-pink-200">
            03:01 AM · INSTANT
          </div>
          <div className="mt-3 text-[26px] font-extrabold">AI Calls Customer</div>
          <p className="mt-2 rounded-xl bg-black/35 px-3 py-2 text-[15px] italic text-white/85">
            “Sir, payment fail ho gayi — kya main WhatsApp pe link share kar du?”
          </p>
        </div>

        {/* Branch YES */}
        <div className="absolute left-[932px] top-[58px] flex h-[170px] w-[340px] items-center gap-4 rounded-[26px] border-2 border-emerald-400/60 bg-[#0d2820] px-6 shadow-xl">
          <CheckCircle2 className="h-14 w-14 shrink-0 text-emerald-400" />
          <div>
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-emerald-300">
              Customer Says “YES”
            </div>
            <div className="text-[24px] font-extrabold text-white">
              Instant WA Payment Link
            </div>
            <div className="text-[16px] text-emerald-200/80">Pays live → Auto Thank-You ✅</div>
          </div>
        </div>

        {/* Branch NO */}
        <div className="absolute left-[932px] top-[298px] flex h-[170px] w-[340px] items-center gap-4 rounded-[26px] border-2 border-violet-400/60 bg-[#1e123b] px-6 shadow-xl">
          <MessageCircle className="h-14 w-14 shrink-0 text-violet-300" />
          <div>
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-violet-300">
              Customer Refuses Call
            </div>
            <div className="text-[24px] font-extrabold text-white">
              AI WhatsApp Takes Over
            </div>
            <div className="text-[16px] text-violet-200/80">Asks issue, solves &amp; closes 💰</div>
          </div>
        </div>

        {/* Node 4: CRM Sync */}
        <div className="absolute right-[32px] top-[148px] flex h-[240px] w-[270px] flex-col items-center justify-center rounded-[28px] border-2 border-cyan-400/60 bg-[#0c2032] p-6 text-center shadow-2xl">
          <Database className="mb-3 h-14 w-14 text-cyan-300" />
          <div className="text-[25px] font-extrabold">Auto-Logged</div>
          <div className="mt-2 text-[16px] text-white/75">
            Audio · Transcript · Sentiment · Score · Payment Status in LeadPulse
          </div>
        </div>
      </div>
    </div>
  );
}
