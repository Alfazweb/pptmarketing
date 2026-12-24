"use client";

import React from "react";
import { ArrowRight, Plug, FileText, Bot, CheckCheck, Globe, PhoneCall, CreditCard, Mail, Database } from "lucide-react";
import { SlideFrame } from "@/components/v3/DeckChrome";
import { MetaLogo } from "@/components/v3/BrandSvgs";

const PIPELINE = [
  { num: "1", t: "Lead Sources", items: ["Meta & Google Ads", "Website Forms", "Inbound Calls", "Zoom Webinars"], Icon: Globe },
  { num: "2", t: "AI Capture & Score", items: ["Dedupe & enrich", "Intent qualification", "Lead scoring", "UTM stitched"], Icon: Bot },
  { num: "3", t: "Auto Outreach", items: ["AI Voice Call", "WhatsApp Msg", "Email follow-up", "<10s trigger"], Icon: PhoneCall },
  { num: "4", t: "Payment Recovery", items: ["Failed UPI/Card", "Form drop-offs", "Smart reminders", "Live WA link"], Icon: CreditCard },
  { num: "5", t: "Welcome Sequence", items: ["Instant welcome", "Invoice & PDF", "Onboarding msg", "Upgrade offer"], Icon: Mail },
  { num: "6", t: "CRM / ERP Sync", items: ["31-Col Journey", "Zero manual entry", "Live bank payout", "Owner alerts"], Icon: Database },
];

export default function V3Slide16LeadMgmt() {
  return (
    <SlideFrame
      section="Product 02 of 05 · Zero Leads Forgotten"
      title="Every lead captured, chased, recovered & synced — automatically"
      subtitle="Not a single enquiry slips between ad click, payment retry, welcome message, and your ERP/CRM ledger."
      num="13"
    >
      {/* 6-Step Horizontal Pipeline */}
      <div className="rounded-3xl border border-[#e5e7eb] bg-[#0c0e13] p-7 shadow-xl">
        <div className="grid grid-cols-6 gap-4">
          {PIPELINE.map(({ num, t, items, Icon }, i) => (
            <div key={num} className="relative flex flex-col rounded-2xl border border-white/10 bg-white p-5 text-[#0a0b0f]">
              <span className="absolute -top-4 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#0c0e13] bg-[#0a0b0f] text-[14px] font-bold text-white">
                {num}
              </span>
              <div className="mt-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5f3ff] text-[#5b21b6]">
                {i === 0 ? <MetaLogo size={24} /> : <Icon className="h-5 w-5" />}
              </div>
              <h3 className="mt-3 text-[18px] font-semibold leading-tight text-[#0a0b0f]">{t}</h3>
              <ul className="mt-3 space-y-1.5 text-[13.5px] text-[#525866]">
                {items.map((it) => (
                  <li key={it}>• {it}</li>
                ))}
              </ul>
              {i < 5 && (
                <ArrowRight className="absolute -right-3.5 top-1/2 z-10 h-5 w-5 -translate-y-1/2 rounded-full bg-[#0c0e13] p-0.5 text-[#34d399]" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom 3 Feature Pillars */}
      <div className="mt-8 grid h-[320px] grid-cols-[1fr_1fr_1.15fr] gap-7">
        {/* 1-Click ERP/CRM Sync */}
        <div className="flex flex-col justify-between rounded-2xl bg-[#0b2e24] p-8 text-white shadow-lg">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#34d399]">
            <Plug className="h-7 w-7" />
          </div>
          <div>
            <div className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#34d399]">
              Zero Migration Pain
            </div>
            <h3 className="mt-2 text-[28px] font-semibold leading-tight">
              One-click sync with your existing ERP or CRM
            </h3>
            <p className="mt-2 text-[15.5px] text-white/75">
              Bi-directional sync with Zoho, Salesforce, Tally, SAP, Razorpay &amp; Google Sheets. Go live in days.
            </p>
          </div>
        </div>

        {/* Daily & Weekly Reports */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#e5e7eb] bg-white p-8 shadow-sm">
          <div>
            <h3 className="text-[24px] font-semibold text-[#0a0b0f]">Automated Business Reports</h3>
            <p className="mt-1 text-[15px] text-[#6b7280]">Delivered to WhatsApp, Gmail &amp; A4 PDF</p>
          </div>
          <div className="space-y-4">
            <div className="flex items-start gap-4 rounded-xl bg-[#fafafa] p-4 border border-[#e5e7eb]">
              <FileText className="mt-0.5 h-6 w-6 shrink-0 text-[#5b21b6]" />
              <div>
                <div className="text-[16px] font-semibold text-[#0a0b0f]">Daily Pulse (9:00 AM IST)</div>
                <div className="text-[13.5px] text-[#525866]">Gross rev, ad spend, ROAS &amp; failed pool.</div>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-xl bg-[#fafafa] p-4 border border-[#e5e7eb]">
              <FileText className="mt-0.5 h-6 w-6 shrink-0 text-[#059669]" />
              <div>
                <div className="text-[16px] font-semibold text-[#0a0b0f]">Weekly / 3-Day / Custom</div>
                <div className="text-[13.5px] text-[#525866]">Winning ads, team dips &amp; action checklist.</div>
              </div>
            </div>
          </div>
        </div>

        {/* Ask Your AI WhatsApp Agent */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-[#0e1217] text-white shadow-lg">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#171c24] px-6 py-3.5">
            <span className="text-[15px] font-semibold">Ask Your AI WhatsApp Agent</span>
            <span className="text-[12px] font-semibold text-[#34d399]">● Live DB</span>
          </div>
          <div className="flex flex-1 flex-col justify-center gap-3.5 p-6 text-[15px]">
            <div className="ml-auto rounded-xl rounded-tr-sm bg-[#065f46] px-4 py-2.5 text-white">
              What&apos;s today&apos;s business summary? <CheckCheck className="ml-1 inline h-4 w-4 text-[#7dd3fc]" />
            </div>
            <div className="rounded-xl rounded-tl-sm border border-white/10 bg-[#1a2029] p-4 text-white/90">
              <div className="mb-1.5 text-[12px] font-bold uppercase tracking-wider text-[#34d399]">
                Live Summary · 10:30 AM IST
              </div>
              <div className="grid grid-cols-2 gap-y-1 text-[14.5px]">
                <span>• New Leads: <strong>1,420</strong></span>
                <span>• Failed Rec.: <strong>318 saved</strong></span>
                <span>• Pending Follow-ups: <strong>42</strong></span>
                <span>• Bank Settled: <strong className="text-[#34d399]">₹41.6L</strong></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
