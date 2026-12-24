"use client";

import React from "react";
import { PhoneCall, Workflow, CheckSquare, Users, Cpu, Code2, ArrowRight, ShieldCheck } from "lucide-react";
import { SlideFrame } from "@/components/v3/DeckChrome";

const PRODUCTS = [
  {
    num: "01",
    name: "AI Agents",
    tag: "Calls + WA + Email",
    desc: "32+ Indian languages, <10s response, 98% WA open rate & 3× conversion lift.",
    Icon: PhoneCall,
  },
  {
    num: "02",
    name: "AI Lead Management",
    tag: "6-Step Engine",
    desc: "Meta, Google, Shopify, Forms & Razorpay auto-captured, scored & synced.",
    Icon: Workflow,
  },
  {
    num: "03",
    name: "Daily Task AI-Tracker",
    tag: "Team & HR",
    desc: "Live attendance, geo-tracking, pending-task AI calls & manager alerts.",
    Icon: CheckSquare,
  },
  {
    num: "04",
    name: "Human + AI CRM",
    tag: "31-Col 360°",
    desc: "AI filters thousands of leads; sales closes only hot buyers + old data revival.",
    Icon: Users,
  },
  {
    num: "05",
    name: "End-to-End Automation",
    tag: "Full Custom OS",
    desc: "3 WhatsApps, Zoom Webinar, Sales Sheets, A4 PDFs & CEO WhatsApp AI.",
    Icon: Cpu,
  },
];

export default function V3Slide18AllProducts() {
  return (
    <SlideFrame
      section="One Partner · 5 Products · Zero Limits"
      title="Start with one problem. Scale to a fully custom AI company."
      subtitle="Deploy any of our 5 battle-tested products today — or let our engineers custom-code workflows built solely for you."
      num="16"
    >
      {/* 5 Product Cards */}
      <div className="grid grid-cols-5 gap-5">
        {PRODUCTS.map(({ num, name, tag, desc, Icon }) => (
          <div
            key={num}
            className="flex h-[390px] flex-col justify-between rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-sm transition hover:border-[#5b21b6]"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f5f3ff] text-[#5b21b6]">
                  <Icon className="h-6 w-6" strokeWidth={1.9} />
                </div>
                <span className="text-[16px] font-semibold text-[#9ca3af] tabular-nums">{num}</span>
              </div>
              <div className="mt-6 text-[11px] font-bold uppercase tracking-[0.1em] text-[#059669]">
                {tag}
              </div>
              <h3 className="mt-1.5 text-[23px] font-semibold leading-tight text-[#0a0b0f]">
                {name}
              </h3>
              <p className="mt-3 text-[15.5px] leading-[1.45] text-[#525866]">
                {desc}
              </p>
            </div>
            <div className="border-t border-[#f3f4f6] pt-3.5 text-[13px] font-semibold text-[#5b21b6]">
              Plug &amp; Play Ready →
            </div>
          </div>
        ))}
      </div>

      {/* 100% Custom Coding Promise Banner */}
      <div className="mt-9 flex h-[230px] items-center justify-between rounded-3xl bg-[#0c0e13] px-12 text-white shadow-xl">
        <div className="max-w-[1060px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#34d399]/35 bg-[#10b981]/15 px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.1em] text-[#34d399]">
            <Code2 className="h-4 w-4" /> 100% In-House Custom Coding
          </div>
          <h2 className="mt-4 text-[38px] font-semibold leading-[1.15] tracking-[-0.025em]">
            Need a custom workflow beyond these 5 products?
            <span className="text-[#34d399]"> We build it for you.</span>
          </h2>
          <p className="mt-2.5 text-[18px] text-white/70">
            SAP, Tally, Zoho, Salesforce, custom ERPs, WhatsApp bots, payment gateways, or internal dashboards — our engineering team customizes every screen to match your exact process.
          </p>
        </div>

        <div className="flex flex-col items-end gap-4">
          <a
            href="https://globalai.ayurrishi.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-xl bg-white px-7 py-4 text-[16px] font-semibold text-[#0a0b0f] hover:bg-white/90"
          >
            Request Custom Build <ArrowRight className="h-4 w-4" />
          </a>
          <div className="flex items-center gap-2 text-[13px] text-white/55">
            <ShieldCheck className="h-4 w-4 text-[#34d399]" /> TLS 1.3 · RBAC · Full IP Privacy
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
