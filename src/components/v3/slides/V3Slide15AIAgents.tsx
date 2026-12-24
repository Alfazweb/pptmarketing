"use client";

import React from "react";
import { PhoneCall, MessageSquare, Mail, ArrowRight, Cpu, CheckCircle2 } from "lucide-react";
import { SlideFrame } from "@/components/v3/DeckChrome";

export default function V3Slide15AIAgents() {
  return (
    <SlideFrame
      section="Product 01 of 05 · Speed Wins Deals"
      title="Your competitor replies in 4 hours. You reply in 10 seconds."
      subtitle="One AI agent handles Calls, WhatsApp & Email in 32+ Indian languages — qualifying buyers before intent cools off."
      num="12"
    >
      {/* Center Flow Diagram (Dark Stage — High Contrast) */}
      <div className="grid h-[470px] grid-cols-[1fr_90px_1.05fr_90px_0.75fr] items-center rounded-3xl border border-[#e5e7eb] bg-[#0c0e13] px-12 text-white shadow-xl">
        {/* 3 Channel Inputs */}
        <div className="space-y-5">
          {[
            { Icon: PhoneCall, t: "CALLS (Voice AI)", d: "Answer inbound enquiries, dial outbound leads & book appointments 24×7.", c: "border-violet-400/30 bg-violet-500/10 text-[#c4b5fd]" },
            { Icon: MessageSquare, t: "WHATSAPP (WATI + QR)", d: "Respond instantly, send payment links, solve objections & update CRM.", c: "border-emerald-400/30 bg-emerald-500/10 text-[#34d399]" },
            { Icon: Mail, t: "EMAIL TRIAGE", d: "Classify enquiries, draft replies, attach A4 PDFs & trigger follow-ups.", c: "border-sky-400/30 bg-sky-500/10 text-[#7dd3fc]" },
          ].map(({ Icon, t, d, c }) => (
            <div key={t} className={`rounded-2xl border p-5 ${c}`}>
              <div className="flex items-center gap-3 text-[15px] font-bold tracking-[0.06em]">
                <Icon className="h-5 w-5" />
                {t}
              </div>
              <p className="mt-2 text-[15.5px] leading-[1.4] text-white/80">{d}</p>
            </div>
          ))}
        </div>

        {/* Arrow Connector */}
        <div className="flex flex-col items-center justify-center gap-24">
          <ArrowRight className="h-7 w-7 text-[#10b981]" />
          <ArrowRight className="h-7 w-7 text-[#10b981]" />
          <ArrowRight className="h-7 w-7 text-[#10b981]" />
        </div>

        {/* Shared AI Workflow Core with Studio Visual Backdrop */}
        <div className="relative flex h-[320px] flex-col justify-center overflow-hidden rounded-3xl border border-[#10b981]/50 bg-[#0e261f] p-9 shadow-[0_0_50px_rgba(16,185,129,0.2)]">
          <img
            src="/assets/ai-agents-desk.jpg"
            alt="Omnichannel AI Calling, WhatsApp, and Email desk"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-32"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "linear-gradient(135deg, rgba(14,38,31,0.92) 0%, rgba(12,14,19,0.72) 100%)" }}
          />
          <div className="relative z-10 flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[#34d399]">
            <Cpu className="h-4 w-4" /> Shared AI Workflow
          </div>
          <h2 className="relative z-10 mt-4 text-[38px] font-semibold leading-[1.12] tracking-[-0.025em] text-white">
            One AI brain.
            <br />
            Every customer
            <br />
            conversation.
          </h2>
          <p className="relative z-10 mt-5 text-[16px] text-white/80">
            Understands context · remembers history · takes action · keeps teams synced live.
          </p>
        </div>

        {/* Arrow */}
        <div className="flex justify-center">
          <ArrowRight className="h-8 w-8 text-[#a78bfa]" />
        </div>

        {/* CRM Outcome */}
        <div className="flex h-[240px] flex-col justify-center rounded-3xl bg-[#5b21b6] p-8 text-white shadow-xl">
          <CheckCircle2 className="mb-4 h-9 w-9 text-[#34d399]" />
          <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-white/70">
            CRM Outcome
          </div>
          <div className="mt-2 text-[28px] font-semibold leading-[1.18]">
            Clean handoffs.
            <br />
            More conversions.
          </div>
        </div>
      </div>

      {/* Bottom 4 Proof Metric Pills */}
      <div className="mt-9 grid grid-cols-4 gap-6">
        {[
          { v: "32+", l: "Indian Languages", s: "Hindi, English & regional" },
          { v: "<10s", l: "First Response", s: "Zero wait time 24×7" },
          { v: "98%", l: "Message Open Rate", s: "WhatsApp vs 18% email" },
          { v: "3×", l: "Conversion Uplift", s: "Faster intent capture" },
        ].map((m) => (
          <div key={m.l} className="flex items-center gap-5 rounded-2xl border border-[#e5e7eb] bg-[#fafafa] px-7 py-6">
            <div className="text-[44px] font-semibold leading-none tracking-[-0.03em] text-[#5b21b6] tabular-nums">
              {m.v}
            </div>
            <div>
              <div className="text-[16px] font-semibold text-[#0a0b0f]">{m.l}</div>
              <div className="text-[13.5px] text-[#6b7280]">{m.s}</div>
            </div>
          </div>
        ))}
      </div>
    </SlideFrame>
  );
}
