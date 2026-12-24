"use client";

import React from "react";
import { ArrowRight, PenTool, Compass, CheckCircle2 } from "lucide-react";
import { SlideFrame } from "@/components/v3/DeckChrome";

const STEPS = [
  { day: "Day 1", t: "Connect Accounts", d: "Meta Ads, Razorpay, WhatsApp QR / WATI & Gmail inside one RBAC workspace." },
  { day: "Day 3", t: "Stitch Funnels & UTM", d: "Map landing routes and pass exact video IDs into Razorpay order notes." },
  { day: "Day 5", t: "Activate AI Recovery", d: "Launch 3:00 AM Voice AI, WhatsApp objection agent & custom knowledge base." },
  { day: "Day 7", t: "Executive Autopilot", d: "Automated daily briefings, signed A4 PDFs, and CEO WhatsApp AI go live." },
];

export default function V3Slide12() {
  return (
    <SlideFrame
      section="Zero-Risk Start · Live in 7 Days"
      title="Test us on one funnel. Keep every rupee we recover."
      subtitle="Next Monday at 9:00 AM, your first live briefing arrives — complete with War Room screen annotations for your team."
      num="17"
      dark
    >
      {/* 7-Day Flowing Roadmap */}
      <div className="relative mb-10">
        <div className="absolute left-0 right-0 top-[22px] h-px bg-white/15" />
        <svg viewBox="0 0 1744 6" className="pointer-events-none absolute left-0 right-0 top-[20px] h-[6px] w-full" fill="none">
          <line x1="0" y1="3" x2="1744" y2="3" stroke="#10b981" strokeWidth="2.5" className="wire-signal" />
        </svg>

        <div className="grid grid-cols-4 gap-8">
          {STEPS.map((s, idx) => (
            <div key={s.day} className="relative pt-12">
              <div
                className={`absolute left-0 top-[10px] h-6 w-6 rounded-full border-4 border-[#090a0e] ${
                  idx === 3 ? "bg-[#10b981]" : "bg-[#7c3aed]"
                }`}
              />
              <div className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#a78bfa]">
                {s.day}
              </div>
              <h3 className="mt-1.5 text-[24px] font-semibold tracking-[-0.02em] text-white">
                {s.t}
              </h3>
              <p className="mt-2 text-[15.5px] leading-[1.5] text-white/58">
                {s.d}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Split: Annotate Highlight + Boardroom Closing Card */}
      <div className="grid h-[380px] grid-cols-[0.82fr_1.18fr] gap-8">
        {/* Live Team Drawing on Portal War Room Card */}
        <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.12] bg-[#12141a]">
          <div className="relative h-[220px] w-full overflow-hidden">
            <img
              src="/assets/team-warroom.jpg"
              alt="Team collaborating and drawing live strategy over LeadPulse dashboard"
              className="h-full w-full object-cover object-center opacity-90"
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(180deg, rgba(9,10,14,0.12) 0%, rgba(18,20,26,0.96) 100%)" }}
            />
            {/* Crisp Live Screen Annotation Overlay (Circle + Arrow drawn over dashboard!) */}
            <svg viewBox="0 0 640 220" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
              <ellipse cx="325" cy="96" rx="74" ry="34" stroke="#ef4444" strokeWidth="3.5" strokeDasharray="6 3" />
              <path d="M 412 88 Q 468 60 515 74" stroke="#a78bfa" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M 500 62 L 518 75 L 498 84" stroke="#a78bfa" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-md bg-[#090a0e]/85 px-2.5 py-1 text-[11px] font-semibold text-[#fca5a5] border border-[#ef4444]/40">
              <PenTool className="h-3 w-3" /> Drawing Mode Active
            </span>
          </div>

          <div className="p-6 pt-3">
            <div className="mb-1.5 flex items-center gap-2 text-[#a78bfa]">
              <Compass className="h-4 w-4" />
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.1em]">
                Built-in War Room Mode
              </span>
            </div>
            <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
              Draw plans directly on live charts with your team
            </h3>
            <div className="mt-3 flex items-center gap-5 text-[13px] font-medium text-white/70">
              <span className="flex items-center gap-1.5"><PenTool className="h-3.5 w-3.5 text-[#34d399]" /> Right-Click Wheel</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-[#34d399]" /> Zero Screenshots</span>
            </div>
          </div>
        </div>

        <div className="relative flex flex-col justify-end overflow-hidden rounded-2xl border border-white/[0.12] p-10">
          <img
            src="/assets/team-warroom.jpg"
            alt="Executive leadership team boardroom"
            className="absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, rgba(9,10,14,0.28) 0%, rgba(9,10,14,0.94) 85%)" }}
          />
          <div className="relative z-10">
            <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#34d399]">
              Recommended Next Step
            </div>
            <h2 className="mt-2 text-[40px] font-semibold leading-[1.1] tracking-[-0.03em] text-white">
              Deploy a 30-day pilot on one company and one live funnel.
            </h2>
            <p className="mt-2.5 text-[17px] text-white/70">
              Trusted by 45+ brands · TLS 1.3 encrypted · Strict RBAC isolation · Zero data sharing policy.
            </p>
            <div className="mt-6 flex items-center gap-5">
              <a
                href="https://globalai.ayurrishi.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-lg bg-white px-6 py-3.5 text-[15px] font-semibold text-[#0a0b0f] transition hover:bg-white/90"
              >
                Schedule Pilot Onboarding <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="https://globalai.ayurrishi.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[15px] font-medium text-[#34d399] hover:underline"
              >
                globalai.ayurrishi.in
              </a>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
