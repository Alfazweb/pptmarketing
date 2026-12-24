"use client";

import React from "react";
import { PhoneCall, MessageSquare, Mail, ShieldCheck, CheckCircle2, MapPin, Clock, BellRing } from "lucide-react";
import { SlideFrame } from "@/components/v3/DeckChrome";

export default function V3Slide14TrackerAgents() {
  return (
    <SlideFrame
      section="5-Product Ecosystem · Agents & Accountability"
      title="Unified AI Agents + Daily Employee Task AI-Tracker"
      subtitle="Calls, WhatsApp & Email in 32+ Indian languages — paired with real-time employee accountability and AI follow-up calls."
      num="07"
    >
      <div className="grid h-[700px] grid-cols-[1.02fr_0.98fr] gap-8">
        {/* LEFT: Unified AI Agents (Calls + WhatsApp + Email) */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#e5e7eb] bg-white p-7 shadow-sm">
          <div>
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-[#f5f3ff] px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#5b21b6]">
                Product 01 · Omnichannel AI Agents
              </span>
              <span className="text-[13px] font-semibold text-[#059669]">● Active 24×7</span>
            </div>
            <h2 className="mt-3 text-[28px] font-semibold tracking-[-0.02em] text-[#0a0b0f]">
              Calls + WhatsApp + Email
            </h2>
            <p className="mt-1 text-[16px] text-[#525866]">
              One shared AI brain that answers enquiries, qualifies intent, sends links, and updates CRM live.
            </p>

            <div className="mt-6 space-y-3.5">
              {[
                { Icon: PhoneCall, t: "Voice AI Calls", d: "Answers inbound & dials outbound leads in natural Hindi/English/regional voices.", c: "text-[#5b21b6] bg-[#f5f3ff]" },
                { Icon: MessageSquare, t: "WhatsApp AI (WATI + QR)", d: "Instant 2-way replies, payment links, objection handling & template blasts.", c: "text-[#059669] bg-[#ecfdf5]" },
                { Icon: Mail, t: "Email Triage & Briefings", d: "Drafts replies, sends executive A4 PDFs, and triggers follow-up workflows.", c: "text-[#2563eb] bg-[#eff6ff]" },
              ].map(({ Icon, t, d, c }) => (
                <div key={t} className="flex items-start gap-4 rounded-xl border border-[#e5e7eb] bg-[#fafafa] p-4">
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${c}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-[17px] font-semibold text-[#0a0b0f]">{t}</div>
                    <div className="mt-0.5 text-[14.5px] text-[#525866]">{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Impact Metrics */}
          <div className="grid grid-cols-4 gap-3 border-t border-[#e5e7eb] pt-5">
            {[
              { v: "32+", l: "Indian Languages" },
              { v: "<10s", l: "First Response" },
              { v: "98%", l: "WA Open Rate" },
              { v: "3×", l: "Conv. Uplift" },
            ].map((m) => (
              <div key={m.l} className="rounded-xl bg-[#0a0b0f] px-3 py-3.5 text-center text-white">
                <div className="text-[26px] font-semibold leading-none text-[#34d399] tabular-nums">{m.v}</div>
                <div className="mt-1.5 text-[11px] font-medium text-white/65">{m.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Daily Task AI-Tracker for Every Employee */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#e5e7eb] bg-[#0d0e12] p-7 text-white shadow-xl">
          <div>
            <div className="flex items-center justify-between">
              <span className="rounded-md bg-[#10b981]/20 px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#34d399]">
                Product 03 · Daily Task AI-Tracker
              </span>
              <span className="text-[13px] font-semibold text-[#34d399]">● Live Monitor</span>
            </div>

            <h2 className="mt-3 text-[28px] font-semibold tracking-[-0.02em]">
              Zero-slip employee execution
            </h2>

            {/* Realistic Employee Live Card */}
            <div className="mt-5 rounded-xl border border-white/12 bg-[#161922] p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <div className="text-[20px] font-semibold text-white">Rahul Sharma</div>
                  <div className="text-[13.5px] text-white/55">Sales Executive · Field &amp; CRM</div>
                </div>
                <div className="text-right">
                  <span className="rounded bg-[#059669]/25 px-2.5 py-1 text-[12px] font-semibold text-[#34d399]">
                    PRESENT · 09:05 AM IN
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-4">
                <div>
                  <div className="text-[12px] text-white/50">Time Tracked</div>
                  <div className="mt-0.5 text-[22px] font-semibold tabular-nums">08h 15m</div>
                </div>
                <div>
                  <div className="text-[12px] text-white/50">Task Completion</div>
                  <div className="mt-0.5 text-[22px] font-semibold text-[#34d399] tabular-nums">72% Done</div>
                </div>
                <div>
                  <div className="text-[12px] text-white/50">Break Time</div>
                  <div className="mt-0.5 text-[22px] font-semibold text-[#fbbf24] tabular-nums">00h 45m</div>
                </div>
              </div>

              <div className="mt-4 space-y-2 border-t border-white/10 pt-3.5 text-[14.5px]">
                <div className="flex items-center gap-2 text-[#34d399]">
                  <CheckCircle2 className="h-4 w-4" /> Lead follow-ups &amp; client presentation completed
                </div>
                <div className="flex items-center gap-2 text-[#fbbf24]">
                  <Clock className="h-4 w-4" /> Proposal submission pending → AI call queued
                </div>
              </div>
            </div>
          </div>

          {/* Key Controls */}
          <div className="mt-5 grid grid-cols-3 gap-3">
            {[
              { Icon: BellRing, t: "AI Auto-Calls", d: "Reminds staff on pending tasks." },
              { Icon: MapPin, t: "Geo + Attendance", d: "Field check-ins & work hours." },
              { Icon: ShieldCheck, t: "Privacy First", d: "Role-based visibility only." },
            ].map(({ Icon, t, d }) => (
              <div key={t} className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                <Icon className="mb-2 h-5 w-5 text-[#a78bfa]" />
                <div className="text-[14.5px] font-semibold text-white">{t}</div>
                <div className="mt-0.5 text-[12px] text-white/55">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
