"use client";

import React from "react";
import {
  ArrowRight,
  CheckSquare,
  Monitor,
  MapPin,
  PhoneCall,
  MessageSquare,
  BarChart3,
  ShieldCheck,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { SlideFrame } from "@/components/v3/DeckChrome";

const STEPS = [
  { t: "Daily / Weekly Tasks", d: "Assign & prioritize deliverables", Icon: CheckSquare },
  { t: "Live Screen Tracker", d: "Active apps & productivity", Icon: Monitor },
  { t: "Attendance + Geo", d: "Check-in, breaks & field GPS", Icon: MapPin },
  { t: "AI Follow-Up Call", d: "Auto-calls pending tasks", Icon: PhoneCall },
  { t: "WhatsApp Alerts", d: "Instant manager gap alerts", Icon: MessageSquare },
  { t: "Monthly Report", d: "Trends & accountability score", Icon: BarChart3 },
];

export default function V3Slide17TaskTracker() {
  return (
    <SlideFrame
      section="Product 03 of 05 · Accountability Without Micromanaging"
      title="You don’t chase pending tasks anymore — AI does."
      subtitle="Live attendance, privacy-first geo-tracking, and automatic reminder calls so deadlines never slip silently."
      num="14"
    >
      {/* 6-Step Horizontal Flow */}
      <div className="grid grid-cols-6 gap-4">
        {STEPS.map(({ t, d, Icon }, i) => (
          <div key={t} className="relative rounded-2xl border border-[#e5e7eb] bg-[#fafafa] p-5 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#5b21b6] shadow-sm border border-[#e5e7eb]">
              <Icon className="h-6 w-6" />
            </div>
            <div className="mt-3 text-[16px] font-semibold text-[#0a0b0f]">{t}</div>
            <div className="mt-1 text-[13px] text-[#6b7280]">{d}</div>
            {i < 5 && (
              <ArrowRight className="absolute -right-3 top-1/2 z-10 h-5 w-5 -translate-y-1/2 text-[#5b21b6]" />
            )}
          </div>
        ))}
      </div>

      {/* Main Split: Live Employee Tracker UI + HR Privacy Controls */}
      <div className="mt-8 grid h-[492px] grid-cols-[1.22fr_0.78fr] gap-8">
        {/* Live Dark Tracker Card with Executive Photo */}
        <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e5e7eb] bg-[#0c0e13] text-white shadow-xl">
          <div className="relative h-[186px] w-full overflow-hidden">
            <img
              src="/assets/tracker-team.jpg"
              alt="Sales executive working smoothly on tracked workstation"
              className="h-full w-full object-cover object-center opacity-85"
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(180deg, rgba(12,14,19,0.18) 0%, #0c0e13 100%)" }}
            />
            <div className="absolute bottom-4 left-7 right-7 flex items-end justify-between">
              <div>
                <div className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#34d399]">
                  ● Live Employee Tracker
                </div>
                <div className="mt-0.5 text-[28px] font-semibold leading-none">Rahul Sharma</div>
                <div className="mt-1 text-[14px] text-white/70">Sales Executive · Field &amp; CRM</div>
              </div>
              <span className="rounded-lg bg-[#059669]/28 px-3.5 py-1.5 text-[13px] font-semibold text-[#34d399] backdrop-blur-md">
                PRESENT · 09:05 AM IN
              </span>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-4 p-7 pt-3">

          <div className="grid grid-cols-3 gap-5 py-2">
            {[
              { k: "Time Tracked", v: "08h 15m", c: "text-white" },
              { k: "Task Completion", v: "72% Done", c: "text-[#34d399]" },
              { k: "Break Time", v: "00h 45m", c: "text-[#fbbf24]" },
            ].map((m) => (
              <div key={m.k} className="rounded-2xl border border-white/10 bg-[#151821] p-5">
                <div className="text-[13px] text-white/55">{m.k}</div>
                <div className={`mt-1.5 text-[30px] font-semibold tabular-nums ${m.c}`}>{m.v}</div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#151821] p-5">
            <div className="mb-3 text-[13px] font-semibold uppercase tracking-wider text-white/50">
              Today&apos;s Tasks
            </div>
            <div className="grid grid-cols-2 gap-3 text-[15.5px]">
              <div className="flex items-center gap-2 text-[#34d399]"><CheckCircle2 className="h-4 w-4" /> Follow up with hot leads</div>
              <div className="flex items-center gap-2 text-[#34d399]"><CheckCircle2 className="h-4 w-4" /> Client presentation deck</div>
              <div className="flex items-center gap-2 text-[#fbbf24]"><Clock className="h-4 w-4" /> Proposal submission (AI alert)</div>
              <div className="flex items-center gap-2 text-[#fbbf24]"><Clock className="h-4 w-4" /> Evening team update call</div>
            </div>
          </div>
          </div>
        </div>

        {/* HR Controls & Privacy First */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#e5e7eb] bg-[#fafafa] p-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-lg bg-[#0b2e24] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-[#34d399]">
              <ShieldCheck className="h-4 w-4" /> HR Controls &amp; Employee Safety
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <div className="text-[18px] font-semibold text-[#0a0b0f]">Attendance Management</div>
                <div className="mt-0.5 text-[15px] text-[#525866]">Check-in, check-out, late arrivals &amp; leaves tracked automatically.</div>
              </div>
              <div>
                <div className="text-[18px] font-semibold text-[#0a0b0f]">Privacy-First Geo-Location</div>
                <div className="mt-0.5 text-[15px] text-[#525866]">Work-hours only, strictly visible by role-based access control.</div>
              </div>
              <div>
                <div className="text-[18px] font-semibold text-[#0a0b0f]">AI Automatic Reminder Calls</div>
                <div className="mt-0.5 text-[15px] text-[#525866]">AI calls staff on overdue tasks and alerts managers on WhatsApp.</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#e5e7eb] bg-white p-5">
            <div className="mb-2 text-[12px] font-bold uppercase tracking-wider text-[#5b21b6]">
              Role-Based Visibility
            </div>
            <div className="grid grid-cols-2 gap-2 text-[14.5px] font-medium text-[#374151]">
              <span>• Business Owner</span>
              <span>• Department Head</span>
              <span>• Team Lead</span>
              <span>• HR Manager</span>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
