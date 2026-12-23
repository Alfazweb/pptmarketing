"use client";

import React from "react";
import { PhoneCall, MessageCircle, Sparkles, Database } from "lucide-react";
import { BrowserFrame, SlideHeader } from "@/components/deck/DeckUI";

export default function Slide10AIAgents() {
  return (
    <div className="bg-grid-light relative h-full w-full overflow-hidden bg-[#F7F6FC]">
      <SlideHeader
        eyebrow="Autonomous Outreach & Revival"
        title="AI Voice Telemate +"
        highlight="AI WhatsApp Mate"
        subtitle="Create custom agents with your own Knowledge Base — revive 2-year-old databases with zero extra staff."
        dark={false}
        slideNum="10"
      />

      <div className="relative z-10 mx-[72px] mt-[30px] grid h-[646px] grid-cols-2 gap-8">
        {/* Left: AI Voice Telemate */}
        <div className="flex flex-col gap-4 rounded-[28px] border border-violet-200 bg-white p-5 shadow-[0_18px_46px_rgba(91,33,182,0.1)]">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600 text-white">
                <PhoneCall className="h-6 w-6" />
              </div>
              <div>
                <div className="text-[24px] font-extrabold text-[#0A0D2E]">AI Voice Telemate</div>
                <div className="text-[16px] text-slate-500">Outbound + Inbound · Sentiment · Audio Logs</div>
              </div>
            </div>
            <span className="rounded-full bg-rose-100 px-3.5 py-1 text-[14px] font-extrabold text-rose-600">
              37 Queue · ₹55.4k
            </span>
          </div>

          <BrowserFrame
            src="/portal/19-ai-telemate-top.jpg"
            alt="AI Telemate Voice Dashboard"
            url="leadpulse.ai/dashboard/ai-telemate"
            dark={false}
            className="flex-1"
          />
        </div>

        {/* Right: AI WhatsApp Mate */}
        <div className="flex flex-col gap-4 rounded-[28px] border border-emerald-200 bg-white p-5 shadow-[0_18px_46px_rgba(16,185,129,0.1)]">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div>
                <div className="text-[24px] font-extrabold text-[#0A0D2E]">AI WhatsApp Mate</div>
                <div className="text-[16px] text-slate-500">WATI + Normal WA QR · AI→Human Handoff</div>
              </div>
            </div>
            <span className="rounded-full bg-emerald-100 px-3.5 py-1 text-[14px] font-extrabold text-emerald-700">
              2-Way AI Chat
            </span>
          </div>

          <BrowserFrame
            src="/portal/21-ai-whatsapp-top.jpg"
            alt="AI WhatsApp Mate Dashboard"
            url="leadpulse.ai/dashboard/ai-whatsapp"
            dark={false}
            className="flex-1"
          />
        </div>
      </div>

      {/* Bottom 2-Year Old Database Revival Strip */}
      <div className="mx-[72px] mt-[24px] flex h-[86px] items-center justify-between rounded-[22px] bg-gradient-to-r from-[#0B081F] via-[#31156E] to-[#0B081F] px-9 text-white shadow-xl">
        <div className="flex items-center gap-4 text-[24px] font-bold">
          <Database className="h-8 w-8 text-emerald-400" />
          <span>Old Data Revival Mode:</span>
          <span className="text-violet-200 font-medium">
            Pick 2-year-old leads → Attach Offer Script → Choose AI Voice or WA Agent → Launch Campaign!
          </span>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-emerald-500/20 px-5 py-2 text-[17px] font-extrabold text-emerald-300 border border-emerald-400/30">
          <Sparkles className="h-5 w-5" /> Unlimited Custom Agents
        </div>
      </div>
    </div>
  );
}
