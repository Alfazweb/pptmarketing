"use client";

import React from "react";
import {
  Clock,
  Mail,
  FileText,
  MessageCircle,
  Bot,
  CheckCheck,
} from "lucide-react";
import { SlideTopBar, WorkflowNode } from "@/components/v2/BrandMarks";

export default function V2Slide11CEOAutopilot() {
  return (
    <div className="bg-n8n-dots relative h-full w-full overflow-hidden text-white">
      <SlideTopBar
        eyebrow="Automation Hub + Executive AI"
        title="Your Personal"
        highlight="CEO WhatsApp Analyst"
        dark
        num="11"
      />

      <div className="mx-[72px] mt-[38px] grid h-[744px] grid-cols-[1.1fr_0.9fr] gap-10">
        {/* Left: Mini n8n Briefing Scheduler Flow + Confident CEO Portrait */}
        <div className="relative overflow-hidden rounded-[34px] border border-white/12 bg-white/[0.03] p-8">
          <img
            src="/assets/ceo-phone.jpg"
            alt="Confident CEO using LeadPulse WhatsApp AI"
            className="pointer-events-none absolute right-0 bottom-0 h-[320px] w-[260px] rounded-tl-[32px] object-cover object-top opacity-80 shadow-2xl border-l border-t border-emerald-400/35"
          />
          <div className="relative z-10 text-[24px] font-extrabold text-white">
            Custom Schedule Automation Flow
          </div>
          <p className="relative z-10 mt-1 text-[17px] text-white/55">
            Daily 9 AM · 3-Day · 7-Day · 30-Day · Exact minute IST
          </p>

          <svg viewBox="0 0 880 540" className="pointer-events-none absolute inset-x-4 top-[130px] h-[540px] w-[880px]" fill="none">
            <path d="M 180 270 L 340 270" stroke="rgba(255,255,255,0.18)" strokeWidth="4" />
            <path d="M 180 270 L 340 270" stroke="#A78BFA" strokeWidth="4" className="cable-flow" />

            <path d="M 450 250 C 540 250, 540 120, 650 120" stroke="rgba(255,255,255,0.18)" strokeWidth="4" />
            <path d="M 450 250 C 540 250, 540 120, 650 120" stroke="#34D399" strokeWidth="4" className="cable-flow-fast" />

            <path d="M 450 270 L 650 270" stroke="rgba(255,255,255,0.18)" strokeWidth="4" />
            <path d="M 450 270 L 650 270" stroke="#60A5FA" strokeWidth="4" className="cable-flow" />

            <path d="M 450 290 C 540 290, 540 420, 650 420" stroke="rgba(255,255,255,0.18)" strokeWidth="4" />
            <path d="M 450 290 C 540 290, 540 420, 650 420" stroke="#FBBF24" strokeWidth="4" className="cable-flow" />
          </svg>

          <div className="relative h-[540px] w-full">
            <WorkflowNode
              x={140}
              y={290}
              size={108}
              label="Cron Trigger"
              sub="Every Day 9 AM"
              icon={<Clock className="h-11 w-11 text-violet-300" />}
            />
            <WorkflowNode
              x={420}
              y={290}
              size={112}
              highlight
              accent="#8B5CF6"
              label="AI Briefing"
              sub="Live DB Audit"
              icon={<Bot className="h-12 w-12 text-violet-200" />}
            />
            <WorkflowNode
              x={720}
              y={140}
              size={96}
              label="WhatsApp QR"
              sub="No WATI Needed"
              icon={<MessageCircle className="h-10 w-10 text-emerald-400" />}
            />
            <WorkflowNode
              x={720}
              y={290}
              size={96}
              label="Gmail Digest"
              sub="Multi-Recipient"
              icon={<Mail className="h-10 w-10 text-blue-400" />}
            />
            <WorkflowNode
              x={720}
              y={440}
              size={96}
              label="Signed A4 PDF"
              sub="Full Proof Report"
              icon={<FileText className="h-10 w-10 text-amber-300" />}
            />
          </div>
        </div>

        {/* Right: Sleek Realistic CEO WhatsApp AI Phone Frame */}
        <div className="flex flex-col overflow-hidden rounded-[44px] border-[6px] border-[#262a33] bg-[#0b141a] shadow-[0_36px_90px_rgba(16,185,129,0.22)]">
          <div className="flex items-center gap-4 bg-[#1f2c34] px-7 py-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-violet-600 text-white shadow-lg">
              <Bot className="h-8 w-8" />
            </div>
            <div>
              <div className="text-[22px] font-extrabold">LeadPulse CEO AI</div>
              <div className="text-[14px] font-semibold text-emerald-400">
                ● Live DB Connected · Personal Analyst
              </div>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-center gap-5 p-7 text-[19px] leading-[1.38]">
            <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-[#202c33] p-5 text-white/92 shadow">
              <div className="mb-1.5 text-[14px] font-bold text-emerald-400">
                📊 Morning Briefing · 09:00 AM
              </div>
              Gross Rev: <b>₹4,02,740</b> · Spend: <b>₹2,52,261</b>
              <br />
              Alert: <span className="font-bold text-rose-400">2 ad sets dipped below 0.7x ROAS.</span>
            </div>

            <div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-[#005c4b] p-5 text-white shadow">
              Loss kyun hua? Kiski galti thi?
              <div className="mt-1 flex items-center justify-end gap-1 text-[12px] text-emerald-200/75">
                09:02 AM <CheckCheck className="h-4 w-4 text-sky-300" />
              </div>
            </div>

            <div className="max-w-[94%] rounded-2xl rounded-tl-sm border border-emerald-500/35 bg-[#1b2b33] p-5 text-white shadow-xl">
              <div className="mb-2 text-[14px] font-bold text-violet-300">
                ⚡ Instant Root-Cause Found
              </div>
              <div className="space-y-2 text-[17px]">
                <div>• <b>VW_56 Video</b> spent ₹4,945 → <b>0 sales</b></div>
                <div>• <b>/fb1 Page</b> had 36 failed UPI checkouts</div>
                <div>• <b>Sales team</b> response dipped 18% post 4 PM</div>
              </div>
              <div className="mt-3 rounded-xl bg-emerald-500/18 px-3.5 py-2 text-[15px] font-bold text-emerald-300">
                Fix: Pause VW_56 &amp; launch AI Voice on ₹55.4k pool.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
