"use client";

import React from "react";
import { ArrowRight, CheckCircle2, ShieldCheck, TrendingUp, Zap } from "lucide-react";
import { LeadPulseMark } from "@/components/deck/DeckUI";

export default function Slide14Close() {
  return (
    <div className="bg-grid-dark relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#070514] px-[100px] text-center text-white">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[780px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45 blur-[150px]"
        style={{ background: "radial-gradient(circle, #7C3AED 0%, #10B981 55%, transparent 75%)" }}
      />

      <div className="relative z-10 flex flex-col items-center">
        <LeadPulseMark size={86} />

        <div className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-6 py-2 text-[18px] font-bold text-emerald-300">
          <ShieldCheck className="h-5 w-5" />
          LeadPulse · Revenue Intelligence OS by Ayurrishi Global AI
        </div>

        <h1 className="mt-8 text-[88px] font-extrabold leading-[1.04] tracking-[-0.035em]">
          Replace 10 Tools.
          <br />
          <span
            style={{
              background: "linear-gradient(90deg, #A78BFA 0%, #34D399 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Recover Every Lost Rupee.
          </span>
        </h1>

        <p className="mt-6 max-w-[960px] text-[30px] font-medium text-white/75">
          Let’s deploy LeadPulse on <b className="text-white">1 Company &amp; 1 Funnel</b> first — watch how much leaked revenue we rescue in the first 30 days.
        </p>

        {/* 3 Value Recap Chips */}
        <div className="mt-11 grid grid-cols-3 gap-6">
          {[
            { Icon: Zap, t: "24×7 AI Recovery", d: "Voice AI + WhatsApp AI at 3 AM" },
            { Icon: TrendingUp, t: "True Video ROAS", d: "UTM stitched to Razorpay bank payout" },
            { Icon: CheckCircle2, t: "CEO WhatsApp AI", d: "Ask 'Loss kyun hua?' & get instant proof" },
          ].map(({ Icon, t, d }) => (
            <div
              key={t}
              className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.06] px-7 py-5 text-left backdrop-blur-md"
            >
              <Icon className="h-10 w-10 shrink-0 text-emerald-400" />
              <div>
                <div className="text-[22px] font-extrabold text-white">{t}</div>
                <div className="text-[16px] text-white/65">{d}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Big CTA */}
        <div className="mt-12 inline-flex items-center gap-4 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#10B981] px-12 py-5 text-[28px] font-extrabold text-white shadow-[0_18px_60px_rgba(124,58,237,0.55)]">
          Start Your 7-Day Live Pilot Today
          <ArrowRight className="h-8 w-8" />
        </div>

        <div className="mt-7 text-[18px] font-semibold text-white/50">
          Tip for Sales Team: Press <kbd className="rounded bg-white/15 px-2.5 py-0.5 text-white">P</kbd> on any slide to view Smart Questions &amp; Talking Points.
        </div>
      </div>
    </div>
  );
}
