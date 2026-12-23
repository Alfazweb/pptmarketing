"use client";

import React from "react";
import { Bot, CheckCheck, Clock, FileText, Mail, MessageCircle } from "lucide-react";
import { BrowserFrame, SlideHeader } from "@/components/deck/DeckUI";

export default function Slide11AutomationCEO() {
  return (
    <div className="bg-grid-dark relative h-full w-full overflow-hidden bg-[#070514] text-white">
      <div
        className="pointer-events-none absolute -right-20 top-20 h-[620px] w-[620px] rounded-full opacity-35 blur-[130px]"
        style={{ background: "radial-gradient(circle, #10B981 0%, transparent 70%)" }}
      />

      <SlideHeader
        eyebrow="Automation Hub · Executive Autopilot"
        title="Your Personal"
        highlight="WhatsApp AI Analyst"
        subtitle="Custom Daily / 3-Day / 7-Day briefings + Signed A4 PDF — and just ask WhatsApp AI why loss happened."
        dark
        slideNum="11"
      />

      <div className="relative z-10 mx-[72px] mt-[30px] grid h-[744px] grid-cols-[1.28fr_0.72fr] gap-8">
        {/* Left: Automation Hub + Builder */}
        <div className="flex flex-col gap-5">
          <BrowserFrame
            src="/portal/15-automation-hub.jpg"
            alt="Automation Hub"
            url="leadpulse.ai/dashboard/automation-hub"
            dark
            badge="NO WATI REQUIRED"
            className="h-[430px]"
          />

          <div className="grid flex-1 grid-cols-3 gap-4">
            {[
              {
                Icon: Clock,
                t: "Custom Schedules",
                d: "Daily 9 AM, 3-Day, 7-Day, 30-Day or exact minute IST.",
                c: "text-violet-300",
              },
              {
                Icon: Mail,
                t: "Multi-Channel Send",
                d: "WhatsApp QR + Multiple Gmail addresses automatically.",
                c: "text-blue-300",
              },
              {
                Icon: FileText,
                t: "Signed A4 PDF",
                d: "Complete executive audit PDF auto-attached every run.",
                c: "text-emerald-300",
              },
            ].map(({ Icon, t, d, c }) => (
              <div
                key={t}
                className="flex flex-col justify-center rounded-[24px] border border-white/15 bg-white/[0.05] p-6 backdrop-blur-md"
              >
                <Icon className={`mb-3 h-9 w-9 ${c}`} />
                <div className="text-[22px] font-extrabold text-white">{t}</div>
                <div className="mt-1.5 text-[16px] leading-[1.38] text-white/70">{d}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Realistic CEO WhatsApp AI Assistant Mockup */}
        <div className="flex flex-col overflow-hidden rounded-[34px] border-2 border-emerald-400/45 bg-[#0b141a] shadow-[0_30px_80px_rgba(16,185,129,0.22)]">
          {/* WhatsApp Header */}
          <div className="flex items-center gap-3.5 bg-[#1f2c34] px-6 py-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-violet-600 text-white">
              <Bot className="h-7 w-7" />
            </div>
            <div>
              <div className="text-[20px] font-bold text-white">LeadPulse CEO AI</div>
              <div className="text-[13px] font-semibold text-emerald-400">
                ● Connected to Live DB · Online 24×7
              </div>
            </div>
            <MessageCircle className="ml-auto h-6 w-6 text-emerald-400" />
          </div>

          {/* Chat Body */}
          <div className="flex flex-1 flex-col gap-4 p-6 text-[17px] leading-[1.38]">
            {/* Morning auto briefing */}
            <div className="max-w-[92%] rounded-2xl rounded-tl-sm bg-[#202c33] p-4 text-white/90 shadow">
              <div className="mb-1 text-[13px] font-bold text-emerald-400">
                📊 Daily Briefing · 09:00 AM IST
              </div>
              <div>
                Gross Rev: <b>₹4,02,740</b> · Spend: <b>₹2,52,261</b>
                <br />
                Alert: <span className="text-rose-400 font-bold">2 campaigns dropped to 0.43x ROAS.</span>
              </div>
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-black/30 px-2.5 py-1 text-[12px] text-emerald-300">
                <FileText className="h-3.5 w-3.5" /> Executive_Audit_Today.pdf
              </div>
            </div>

            {/* CEO Question */}
            <div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-[#005c4b] p-4 text-white shadow">
              Kal loss kyun hua? Kis team ya ad ki galti thi?
              <div className="mt-1 flex items-center justify-end gap-1 text-[11px] text-emerald-200/75">
                09:02 AM <CheckCheck className="h-3.5 w-3.5 text-sky-300" />
              </div>
            </div>

            {/* AI Instant Root-Cause Answer */}
            <div className="max-w-[94%] rounded-2xl rounded-tl-sm border border-emerald-500/30 bg-[#1c2b33] p-4 text-white/95 shadow-lg">
              <div className="mb-1 text-[13px] font-bold text-violet-300">
                ⚡ Instant Root-Cause Analysis
              </div>
              <ul className="space-y-1.5 text-[16px]">
                <li>• <b>Ad VW_56</b> burned ₹4,945 with <b>0 sales</b></li>
                <li>• <b>/fb1 page</b> had 36 failed payments (UPI timeout)</li>
                <li>• <b>Sales follow-up</b> dropped 18% after 4 PM</li>
              </ul>
              <div className="mt-2.5 rounded-xl bg-emerald-500/15 px-3 py-2 text-[14px] font-bold text-emerald-300">
                Recommended: Pause VW_56 &amp; trigger AI Voice on 37 failed leads (₹55.4k pool).
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 bg-[#1f2c34] px-6 py-3.5 text-center text-[15px] font-semibold text-white/60">
            No chasing 5 managers — ask AI directly on WhatsApp.
          </div>
        </div>
      </div>
    </div>
  );
}
