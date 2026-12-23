"use client";

import React from "react";
import { CheckCheck, Clock, FileText, Mail, MessageSquare } from "lucide-react";
import { SlideFrame } from "@/components/v3/DeckChrome";

export default function V3Slide11() {
  return (
    <SlideFrame
      section="Automation Hub · Executive AI"
      title="Automated briefings and a personal WhatsApp AI analyst"
      subtitle="Schedule custom Daily, 3-Day, or 7-Day reports with signed A4 PDFs — then query losses directly over WhatsApp."
      num="06"
      dark
    >
      <div className="grid h-[700px] grid-cols-[1fr_1fr] gap-10">
        {/* Left: Editorial CEO Photo + Scheduler Specs */}
        <div className="flex flex-col justify-between gap-6">
          <div className="relative h-[390px] overflow-hidden rounded-2xl border border-white/[0.1]">
            <img
              src="/assets/ceo-phone.jpg"
              alt="Executive reviewing LeadPulse AI briefing"
              className="h-full w-full object-cover object-top"
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(180deg, transparent 45%, rgba(9,10,14,0.9) 100%)" }}
            />
            <div className="absolute bottom-6 left-7 right-7">
              <div className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#34d399]">
                Zero Manager Chasing
              </div>
              <div className="mt-1 text-[24px] font-semibold text-white">
                Instant database-backed answers in your pocket
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { Icon: Clock, t: "Custom Schedules", d: "Daily, 3-day, 7-day, or exact minute IST." },
              { Icon: Mail, t: "Multi-Channel", d: "WhatsApp QR (no WATI needed) + Gmail." },
              { Icon: FileText, t: "Signed A4 PDF", d: "Complete executive audit attached automatically." },
            ].map(({ Icon, t, d }) => (
              <div key={t} className="rounded-xl border border-white/[0.1] bg-[#12141a] p-5">
                <Icon className="mb-3 h-5 w-5 text-[#a78bfa]" strokeWidth={1.8} />
                <div className="text-[16px] font-semibold text-white">{t}</div>
                <div className="mt-1.5 text-[13.5px] leading-[1.45] text-white/55">{d}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Clean Minimal WhatsApp AI Conversation */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#101318]">
          <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#161a21] px-7 py-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#059669] text-white">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <div className="text-[16px] font-semibold text-white">LeadPulse Executive AI</div>
                <div className="text-[12px] text-[#34d399]">Connected to live PostgreSQL</div>
              </div>
            </div>
            <span className="rounded border border-white/12 px-2.5 py-1 text-[11px] font-medium text-white/50">
              24×7 Online
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-center gap-5 p-8 text-[16px] leading-[1.5]">
            <div className="max-w-[88%] rounded-xl rounded-tl-sm border border-white/[0.08] bg-[#191e26] p-5 text-white/90">
              <div className="mb-1 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#34d399]">
                Daily Briefing · 09:00 AM IST
              </div>
              Gross Revenue: <strong>₹4,02,740</strong> · Ad Spend: <strong>₹2,52,261</strong>
              <br />
              Alert: 2 ad sets dropped below 0.70x ROAS threshold.
              <div className="mt-2.5 inline-flex items-center gap-1.5 rounded bg-black/30 px-2.5 py-1 text-[12px] text-white/70">
                <FileText className="h-3.5 w-3.5" /> Executive_Briefing.pdf
              </div>
            </div>

            <div className="ml-auto max-w-[78%] rounded-xl rounded-tr-sm bg-[#065f46] px-5 py-3.5 text-white">
              Why did performance dip yesterday? Which campaign caused it?
              <div className="mt-1 flex items-center justify-end gap-1 text-[11px] text-white/60">
                09:02 AM <CheckCheck className="h-3.5 w-3.5 text-[#7dd3fc]" />
              </div>
            </div>

            <div className="max-w-[92%] rounded-xl rounded-tl-sm border border-[#059669]/35 bg-[#13201c] p-5 text-white/90">
              <div className="mb-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#a78bfa]">
                Root-Cause Analysis
              </div>
              <ul className="space-y-1.5 text-[15px] text-white/85">
                <li>• <strong>VW_56 creative</strong> spent ₹4,945 with 0 verified sales</li>
                <li>• <strong>/fb1 funnel</strong> recorded 36 failed UPI timeouts</li>
                <li>• <strong>Team follow-up</strong> slowed 18% after 4:00 PM IST</li>
              </ul>
              <div className="mt-3 border-t border-white/10 pt-2.5 text-[14px] font-medium text-[#34d399]">
                Recommended: Pause VW_56 and run AI Voice recovery on the ₹55,463 queue.
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
