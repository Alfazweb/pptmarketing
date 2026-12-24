"use client";

import React from "react";
import { ArrowRight, HelpCircle, Megaphone, Handshake, Factory, Settings, UserCheck } from "lucide-react";
import { SlideFrame } from "@/components/v3/DeckChrome";
import { useDeckLang } from "@/components/v3/LanguageContext";

const DEPTS = [
  { num: "01", name: "Marketing", role: "Lead Capture", desc: "Inbound ads & UTM captured automatically.", Icon: Megaphone },
  { num: "02", name: "Sales", role: "Qualification", desc: "Instant AI calls, scoring & rep handoffs.", Icon: Handshake },
  { num: "03", name: "Production", role: "Delivery", desc: "Automated milestones & status updates.", Icon: Factory },
  { num: "04", name: "Operations", role: "Execution", desc: "Daily check-ins, ERP & sheet sync.", Icon: Settings },
  { num: "05", name: "HR & Training", role: "Accountability", desc: "Attendance, tasks & completion alerts.", Icon: UserCheck },
];

export default function V3Slide13Framework() {
  const { t } = useDeckLang();

  return (
    <SlideFrame
      section="Why Teams Actually Adopt This"
      title={t("No extra headache for staff. Full control for owners.", "No extra headache for staff. Full control for owners.")}
      subtitle={t(
        "Hum AI aapke existing WhatsApp & calling flow mein lagate hain — taaki team use kare aur margin turant badhe.",
        "We deploy inside the WhatsApp and calling channels your team already trusts — adoption happens on day one."
      )}
      num="04"
    >
      {/* TOP: Progression (Left) + 3 Straight Founder Answers (Right) */}
      <div className="grid grid-cols-[1.02fr_0.98fr] gap-8">
        {/* Manual -> Assisted -> Autopilot */}
        <div className="rounded-2xl border border-[#e5e7eb] bg-[#0d0e12] p-7 text-white">
          <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#34d399]">
            Three Ways to Operate · One Clear Progression
          </div>
          <div className="mt-5 grid grid-cols-3 gap-4">
            {[
              { tag: "MANUAL", t: "Leads wait", d: "Staff chases updates manually", active: false },
              { tag: "ASSISTED", t: "AI drafts", d: "Humans still hand off every step", active: false },
              { tag: "AUTOPILOT", t: "AI acts 24×7", d: "People close high-intent deals", active: true },
            ].map((s, i) => (
              <div
                key={s.tag}
                className={`relative rounded-xl border p-5 ${
                  s.active
                    ? "border-[#10b981] bg-[#0f251e]"
                    : "border-white/12 bg-white/[0.04]"
                }`}
              >
                <span className={`text-[11px] font-bold tracking-[0.1em] ${s.active ? "text-[#34d399]" : "text-white/45"}`}>
                  {s.tag}
                </span>
                <div className="mt-2 text-[22px] font-semibold text-white">{s.t}</div>
                <div className="mt-1 text-[14px] text-white/65">{s.d}</div>
                {i < 2 && (
                  <ArrowRight className="absolute -right-3.5 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-[#0d0e12] text-[#a78bfa]" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 3 Founder Objections Answered */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#e5e7eb] bg-[#fafafa] p-7">
          {[
            {
              q: "Will my staff resist?",
              a: t("Hum unke existing WhatsApp & calling flow mein automate karte hain — zero friction.", "We automate inside the WhatsApp & calling channels they already use — adoption beats another login."),
            },
            {
              q: "Will this hurt margins?",
              a: t("1 repetitive workflow se start karo — pehle month se recovered leads & saved hours napo.", "Start with one repetitive workflow. Measure saved hours and recovered revenue immediately."),
            },
            {
              q: "What about data security?",
              a: t("TLS 1.3 encryption, role-based access & strict brand isolation — zero data sharing.", "Human approvals, strict RBAC permissions, TLS 1.3 encryption, and zero cross-brand data leaks."),
            },
          ].map(({ q, a }) => (
            <div key={q} className="flex items-start gap-3.5 py-2 border-b border-[#e5e7eb] last:border-0">
              <HelpCircle className="mt-1 h-5 w-5 shrink-0 text-[#5b21b6]" />
              <div>
                <span className="text-[16px] font-semibold text-[#0a0b0f]">{q}</span>
                <span className="ml-2 text-[15px] text-[#525866]">{a}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM: 5-Department AI Framework */}
      <div className="mt-8 grid grid-cols-5 gap-5">
        {DEPTS.map(({ num, name, role, desc, Icon }) => (
          <div key={num} className="flex flex-col justify-between rounded-2xl border border-[#e5e7eb] bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f5f3ff] text-[#5b21b6]">
                <Icon className="h-6 w-6" strokeWidth={1.9} />
              </div>
              <span className="text-[15px] font-semibold text-[#9ca3af] tabular-nums">{num}</span>
            </div>
            <div className="mt-5">
              <h3 className="text-[22px] font-semibold text-[#0a0b0f]">{name}</h3>
              <p className="mt-1.5 text-[15px] leading-[1.4] text-[#525866]">{desc}</p>
            </div>
            <div className="mt-4 border-t border-[#f3f4f6] pt-3 text-[12px] font-bold uppercase tracking-[0.08em] text-[#059669]">
              {role}
            </div>
          </div>
        ))}
      </div>

      {/* One Operating Rhythm Bar */}
      <div className="mt-7 flex items-center justify-between rounded-xl bg-[#0a0b0f] px-8 py-4 text-white">
        <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#34d399]">
          One Operating Rhythm
        </span>
        <div className="flex items-center gap-6 text-[17px] font-semibold">
          <span>1. Capture</span>
          <ArrowRight className="h-4 w-4 text-[#a78bfa]" />
          <span>2. AI Qualifies</span>
          <ArrowRight className="h-4 w-4 text-[#a78bfa]" />
          <span>3. Team Executes</span>
          <ArrowRight className="h-4 w-4 text-[#a78bfa]" />
          <span className="text-[#34d399]">4. Outcome Logged</span>
        </div>
      </div>
    </SlideFrame>
  );
}
