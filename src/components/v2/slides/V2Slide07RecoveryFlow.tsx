"use client";

import React from "react";
import {
  Moon,
  FileWarning,
  PhoneCall,
  GitBranch,
  MessageCircle,
  CreditCard,
  CheckCircle2,
  Database,
} from "lucide-react";
import { SlideTopBar, WorkflowNode } from "@/components/v2/BrandMarks";

export default function V2Slide07RecoveryFlow() {
  return (
    <div className="bg-n8n-dots relative h-full w-full overflow-hidden text-white">
      <SlideTopBar
        eyebrow="n8n-Style Autonomous Workflow"
        title="The 3:00 AM"
        highlight="AI Recovery Circuit"
        dark
        num="07"
      />

      {/* 3 Lead Types Pill Bar */}
      <div className="relative z-10 mx-[72px] mt-[26px] flex items-center gap-5">
        {[
          { t: "1. Direct Paid", d: "Synced instantly", c: "border-emerald-400/35 bg-emerald-500/10 text-emerald-300" },
          { t: "2. Failed Payment", d: "UPI timeout / decline", c: "border-rose-400/35 bg-rose-500/10 text-rose-300" },
          { t: "3. Form-Filled Drop-off", d: "Exited without paying — auto-captured!", c: "border-amber-400/35 bg-amber-500/10 text-amber-300" },
        ].map(({ t, d, c }) => (
          <div key={t} className={`flex-1 rounded-2xl border px-6 py-3 ${c}`}>
            <span className="text-[19px] font-extrabold text-white">{t}</span>
            <span className="ml-3 text-[16px] opacity-80">{d}</span>
          </div>
        ))}
      </div>

      {/* Giant n8n Circuit */}
      <div className="relative mt-[18px] h-[680px] w-full">
        <svg viewBox="0 0 1920 680" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
          {/* Trigger -> Capture -> AI Call -> Decision */}
          {[
            { d: "M 220 340 L 470 340", c: "#F43F5E" },
            { d: "M 580 340 L 790 340", c: "#EC4899" },
            { d: "M 900 340 L 1110 340", c: "#A78BFA" },
          ].map(({ d, c }, i) => (
            <React.Fragment key={i}>
              <path d={d} stroke="rgba(255,255,255,0.16)" strokeWidth="4.5" />
              <path d={d} stroke={c} strokeWidth="4.5" strokeLinecap="round" className="cable-flow-fast" />
            </React.Fragment>
          ))}

          {/* YES branch (Top) */}
          <path d="M 1160 295 C 1220 180, 1260 180, 1340 180" stroke="rgba(52,211,153,0.2)" strokeWidth="4.5" />
          <path d="M 1160 295 C 1220 180, 1260 180, 1340 180" stroke="#34D399" strokeWidth="4.5" className="cable-flow-fast" />

          {/* NO branch (Bottom) */}
          <path d="M 1160 385 C 1220 500, 1260 500, 1340 500" stroke="rgba(245,158,11,0.2)" strokeWidth="4.5" />
          <path d="M 1160 385 C 1220 500, 1260 500, 1340 500" stroke="#F59E0B" strokeWidth="4.5" className="cable-flow-fast" />

          {/* Merge -> CRM Sync */}
          <path d="M 1460 180 C 1560 180, 1590 340, 1690 340" stroke="rgba(52,211,153,0.22)" strokeWidth="4.5" />
          <path d="M 1460 180 C 1560 180, 1590 340, 1690 340" stroke="#34D399" strokeWidth="4.5" className="cable-flow" />
          <path d="M 1460 500 C 1560 500, 1590 340, 1690 340" stroke="rgba(52,211,153,0.22)" strokeWidth="4.5" />
          <path d="M 1460 500 C 1560 500, 1590 340, 1690 340" stroke="#34D399" strokeWidth="4.5" className="cable-flow" />
        </svg>

        {/* Speech Callout Bubble over AI Call */}
        <div className="absolute left-[710px] top-[98px] w-[300px] rounded-2xl border border-pink-400/45 bg-[#20112e] p-4 text-[15px] italic text-pink-100 shadow-2xl">
          “Sir, aapki payment fail ho gayi hai — kya main WhatsApp pe link bhej du?”
        </div>

        {/* YES/NO Pill labels */}
        <span className="absolute left-[1220px] top-[146px] rounded-full bg-emerald-500 px-3 py-0.5 text-[12px] font-black text-black">
          IF YES
        </span>
        <span className="absolute left-[1220px] top-[518px] rounded-full bg-amber-400 px-3 py-0.5 text-[12px] font-black text-black">
          IF NO
        </span>

        <WorkflowNode
          x={170}
          y={340}
          size={116}
          label="03:00 AM Drop"
          sub="Payment Failed"
          status="warn"
          accent="#F43F5E"
          icon={<Moon className="h-12 w-12 text-rose-400" />}
        />
        <WorkflowNode
          x={520}
          y={340}
          size={112}
          label="Silent Capture"
          sub="Form + Failed Lead"
          icon={<FileWarning className="h-12 w-12 text-amber-400" />}
        />
        <WorkflowNode
          x={850}
          y={340}
          size={132}
          highlight
          accent="#EC4899"
          label="AI Voice Dialer"
          sub="Instant Outbound Call"
          badgeText="LIVE AI"
          icon={
            <img
              src="/assets/slide5-call-robot.jpg"
              alt="AI Calling Agent"
              className="h-[112px] w-[112px] rounded-[18px] object-cover"
            />
          }
        />
        <WorkflowNode
          x={1140}
          y={340}
          size={104}
          label="Decision"
          sub="Agreed?"
          icon={<GitBranch className="h-11 w-11 text-violet-300" />}
        />
        <WorkflowNode
          x={1400}
          y={180}
          size={108}
          accent="#34D399"
          label="WA Pay Link Sent"
          sub="Pays Instantly"
          icon={<CreditCard className="h-11 w-11 text-emerald-400" />}
        />
        <WorkflowNode
          x={1400}
          y={500}
          size={120}
          status="warn"
          accent="#F59E0B"
          label="AI WhatsApp Follow-Up"
          sub="Solves Objection → Closes"
          icon={
            <img
              src="/assets/slide5-wa-robot.jpg"
              alt="AI WhatsApp Agent"
              className="h-[100px] w-[100px] rounded-[18px] object-cover"
            />
          }
        />
        <WorkflowNode
          x={1730}
          y={340}
          size={122}
          highlight
          status="spin"
          accent="#34D399"
          label="Recovered & Logged"
          sub="Audio · Score · Status"
          icon={<Database className="h-12 w-12 text-emerald-300" />}
        />
      </div>

      {/* Bottom strip */}
      <div className="absolute bottom-[40px] left-[72px] right-[72px] flex items-center justify-between rounded-2xl border border-white/12 bg-white/[0.04] px-8 py-4 text-[19px]">
        <div className="flex items-center gap-3 font-bold text-emerald-300">
          <CheckCircle2 className="h-6 w-6" /> 100% handled inside LeadPulse — zero separate calling or WATI tool needed
        </div>
        <div className="font-extrabold text-white">
          Live Recovery Pool: <span className="text-rose-400">₹55,463 (37 Leads)</span>
        </div>
      </div>
    </div>
  );
}
