"use client";

import React from "react";
import {
  Crown,
  Phone,
  Database,
  Users,
  BarChart3,
  MessageCircle,
  Search,
  Home,
  Sparkles,
  Workflow,
  CreditCard,
  FileBarChart2,
  ArrowRight,
  CheckCheck,
} from "lucide-react";
import { BrandHeader, LeadPulseLogoMark } from "@/components/ui/BrandHeader";

const PLATFORM_1_FEATURES = [
  {
    title: "AI Calling Agent",
    desc: "Auto Call, Qualify & Follow-up",
    Icon: Phone,
    bg: "from-[#7C3AED] to-[#6366F1]",
  },
  {
    title: "AI WhatsApp Agent",
    desc: "Auto Chat, Share Info & Convert",
    Icon: MessageCircle,
    bg: "from-[#22C55E] to-[#16A34A]",
  },
  {
    title: "Data Integration",
    desc: "Meta Ads, Razorpay, Website & More",
    Icon: Database,
    bg: "from-[#6366F1] to-[#4F46E5]",
  },
  {
    title: "Team & Task Management",
    desc: "Assign, Track & Monitor Performance",
    Icon: Users,
    bg: "from-[#7C3AED] to-[#5B21B6]",
  },
  {
    title: "Unified Dashboard",
    desc: "Leads, Revenue, Conversions & Reports",
    Icon: BarChart3,
    bg: "from-[#6366F1] to-[#7C3AED]",
  },
];

export default function Slide5() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#f8f6ff]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 80% 10%, rgba(221,214,254,0.6) 0%, transparent 45%), radial-gradient(circle at 12% 90%, rgba(233,213,255,0.5) 0%, transparent 50%)",
        }}
      />

      {/* Top Row: Brand Header + Slide Title */}
      <div className="relative z-10 flex items-center justify-between px-[58px] pt-[30px]">
        <BrandHeader className="scale-[0.86] origin-left" />

        <div className="text-center mr-6">
          <h1 className="text-[64px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#090B2E]">
            How Did We <span className="text-[#7C22F0]">Solve</span> These Challenges?
          </h1>
          <div className="mt-2 flex items-center justify-center gap-4">
            <span className="h-[4px] w-[108px] rounded-full bg-gradient-to-r from-transparent to-[#7C3AED]" />
            <span className="text-[30px] font-medium text-[#1E2346]">
              A Complete AI Automation Suite with 4 Powerful Platforms
            </span>
            <span className="h-[4px] w-[108px] rounded-full bg-gradient-to-l from-transparent to-[#7C3AED]" />
          </div>
        </div>
      </div>

      {/* SECTION 1: LEAD MANAGEMENT PLATFORM */}
      <div className="relative z-10 mx-[50px] mt-[24px] h-[512px] overflow-hidden rounded-[34px] border-2 border-[#C4B5FD]/80 bg-white/90 shadow-[0_20px_50px_rgba(91,33,182,0.12)]">
        {/* Top Tab Header */}
        <div className="flex items-center gap-5">
          <div
            className="flex h-[74px] items-center gap-6 rounded-br-[34px] pr-10 text-white"
            style={{
              background: "linear-gradient(90deg, #6D28D9 0%, #7C3AED 55%, #5B21B6 100%)",
            }}
          >
            <div className="flex h-full w-[86px] items-center justify-center bg-[#5B21B6]/70 text-[46px] font-extrabold">
              1
            </div>
            <span className="text-[38px] font-extrabold tracking-[-0.015em]">
              Lead Management Platform
            </span>
          </div>

          <div className="flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FDE68A] to-[#FCD34D] px-6 py-2.5 shadow-md border border-amber-300/60">
            <Crown className="h-6 w-6 text-[#1E1B4B] fill-[#1E1B4B]" />
            <span className="text-[24px] font-bold text-[#0F172A]">Most Powerful</span>
          </div>
        </div>

        {/* 3-Column Body */}
        <div className="grid h-[438px] grid-cols-[420px_1fr_500px] items-center gap-6 px-8 pb-4">
          {/* Left Copy */}
          <div className="pl-2">
            <h2 className="text-[52px] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#090B2E]">
              Your Complete
              <br />
              <span className="text-[#7C22F0]">AI Business Engine</span>
            </h2>
            <p className="mt-5 text-[27px] font-medium leading-[1.34] text-[#1E2346]">
              Manage Leads, Follow-ups, Payments, Team &amp; Automations — All in One Place.
            </p>
          </div>

          {/* Center Coded Laptop Dashboard Mockup */}
          <div className="flex flex-col items-center">
            <div className="w-[710px] overflow-hidden rounded-t-[20px] border-[10px] border-[#1E1B38] bg-[#F8F7FF] shadow-[0_24px_54px_rgba(30,27,75,0.28)]">
              <div className="grid h-[348px] grid-cols-[150px_1fr]">
                {/* Sidebar */}
                <div className="flex flex-col bg-[#161032] p-3 text-white">
                  <div className="mb-3 flex items-center gap-1.5 px-1">
                    <LeadPulseLogoMark size={20} />
                    <span className="text-[14px] font-extrabold">LeadPulse</span>
                  </div>
                  {[
                    { label: "Overview", Icon: Home, active: true },
                    { label: "Leads", Icon: Users },
                    { label: "AI Agents", Icon: Sparkles },
                    { label: "Automations", Icon: Workflow },
                    { label: "Payments", Icon: CreditCard },
                    { label: "Reports", Icon: FileBarChart2 },
                    { label: "Team", Icon: Users },
                  ].map(({ label, Icon, active }) => (
                    <div
                      key={label}
                      className={`mb-1 flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-[12px] font-medium ${
                        active ? "bg-[#6D28D9] text-white" : "text-white/70"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>

                {/* Dashboard Content */}
                <div className="flex flex-col p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[18px] font-extrabold text-[#090B2E]">
                      Business Overview
                    </span>
                    <div className="flex items-center gap-2 text-slate-400">
                      <Search className="h-3.5 w-3.5" />
                      <div className="h-5 w-5 rounded-full bg-purple-200" />
                    </div>
                  </div>

                  {/* 4 KPI Cards */}
                  <div className="mt-2.5 grid grid-cols-4 gap-2">
                    {[
                      { k: "Total Leads", v: "12,480", c: "text-[#090B2E]", b: "bg-purple-100" },
                      { k: "Connected", v: "8,960", c: "text-[#090B2E]", b: "bg-emerald-100" },
                      { k: "Payments", v: "₹24,60,000", c: "text-[#090B2E]", b: "bg-amber-100" },
                      { k: "Conversions", v: "24.8%", c: "text-[#090B2E]", b: "bg-indigo-100" },
                    ].map(({ k, v, c, b }) => (
                      <div key={k} className="rounded-xl bg-white p-2 shadow-sm border border-purple-100">
                        <div className={`mb-1 h-4 w-4 rounded ${b}`} />
                        <div className="text-[9px] font-semibold text-slate-500">{k}</div>
                        <div className={`text-[15px] font-extrabold ${c}`}>{v}</div>
                      </div>
                    ))}
                  </div>

                  {/* Chart + Funnel */}
                  <div className="mt-2.5 grid flex-1 grid-cols-[1.5fr_1fr] gap-2.5">
                    <div className="relative rounded-xl bg-white p-2.5 shadow-sm border border-purple-100">
                      <div className="absolute right-3 top-2 rounded-full bg-[#16A34A] px-2.5 py-0.5 text-[10px] font-bold text-white">
                        ↑ Growth
                      </div>
                      <svg viewBox="0 0 280 120" className="mt-4 h-[112px] w-full" fill="none">
                        <defs>
                          <linearGradient id="dashArea" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.45" />
                            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.02" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M0 100 Q 45 92 72 78 T 145 72 T 212 36 T 280 18 L 280 120 L 0 120 Z"
                          fill="url(#dashArea)"
                        />
                        <path
                          d="M0 100 Q 45 92 72 78 T 145 72 T 212 36 T 280 18"
                          stroke="#6D28D9"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>

                    <div className="rounded-xl bg-white p-2.5 shadow-sm border border-purple-100">
                      <div className="mb-2 text-[11px] font-extrabold text-[#090B2E]">
                        Lead Funnel
                      </div>
                      {[
                        ["New Leads", "12,480", "bg-purple-500"],
                        ["In Follow-up", "4,210", "bg-indigo-500"],
                        ["Pending Pay", "1,260", "bg-amber-500"],
                        ["Converted", "3,090", "bg-emerald-500"],
                      ].map(([label, val, dot]) => (
                        <div key={label} className="mb-2 flex items-center justify-between text-[10px]">
                          <div className="flex items-center gap-1.5">
                            <span className={`h-2 w-2 rounded-full ${dot}`} />
                            <span className="font-medium text-slate-600">{label}</span>
                          </div>
                          <span className="font-bold text-[#090B2E]">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Laptop base */}
            <div className="h-[14px] w-[778px] rounded-b-[16px] bg-gradient-to-b from-[#D1D5DB] to-[#9CA3AF] shadow-lg" />
          </div>

          {/* Right 5 Feature Cards */}
          <div className="flex flex-col gap-2.5 pr-2">
            {PLATFORM_1_FEATURES.map(({ title, desc, Icon, bg }) => (
              <div
                key={title}
                className="flex h-[76px] items-center gap-4 rounded-[18px] bg-white px-4 shadow-[0_6px_18px_rgba(91,33,182,0.08)] border border-purple-100"
              >
                <div
                  className={`flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-[14px] bg-gradient-to-br ${bg} text-white shadow`}
                >
                  <Icon className="h-7 w-7" strokeWidth={2.2} />
                </div>
                <div className="leading-tight">
                  <div className="text-[22px] font-extrabold text-[#090B2E]">{title}</div>
                  <div className="text-[17px] font-medium text-[#33385A]">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM 3 PLATFORM CARDS */}
      <div className="relative z-10 mx-[50px] mt-[24px] grid h-[338px] grid-cols-3 gap-[26px]">
        {/* #2 AI TELECALLING PLATFORM */}
        <div className="flex flex-col overflow-hidden rounded-[30px] border-2 border-[#C4B5FD]/80 bg-white shadow-[0_14px_34px_rgba(91,33,182,0.1)]">
          <div
            className="flex h-[62px] items-center gap-4 text-white"
            style={{ background: "linear-gradient(90deg, #6D28D9 0%, #8B5CF6 100%)" }}
          >
            <div className="flex h-full w-[70px] items-center justify-center bg-[#4C1D95]/60 text-[34px] font-extrabold">
              2
            </div>
            <span className="text-[29px] font-extrabold">AI Telecalling Platform</span>
          </div>

          <div className="flex flex-1 items-center justify-between px-5 pt-2">
            <img
              src="/assets/slide5-call-robot.jpg"
              alt="AI Telecalling Robot"
              className="h-[172px] w-[210px] object-contain mix-blend-multiply"
            />
            <div className="w-[260px] rounded-[20px] border border-purple-100 bg-[#F8F6FF] p-3.5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#7C3AED] text-white">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-slate-600">Total Calls</div>
                    <div className="text-[26px] font-extrabold leading-none text-[#090B2E]">
                      2,480
                    </div>
                  </div>
                </div>
                <span className="rounded-lg bg-emerald-100 px-2 py-1 text-[14px] font-bold text-emerald-700">
                  ↑96%
                </span>
              </div>
              <div className="mt-3 flex h-[48px] items-end justify-between gap-1.5">
                {[18, 26, 22, 30, 38, 46].map((h, i) => (
                  <div
                    key={i}
                    style={{ height: h }}
                    className="flex-1 rounded-t bg-gradient-to-t from-[#7C3AED] to-[#A78BFA]"
                  />
                ))}
              </div>
            </div>
          </div>

          <p className="px-6 pb-4 text-[19px] font-medium leading-[1.3] text-[#1E2346]">
            Upload your data, and our AI agent handles the calling, follow-ups and updates — with a detailed calling dashboard.
          </p>
        </div>

        {/* #3 AI WHATSAPP PLATFORM */}
        <div className="flex flex-col overflow-hidden rounded-[30px] border-2 border-[#C4B5FD]/80 bg-white shadow-[0_14px_34px_rgba(91,33,182,0.1)]">
          <div
            className="flex h-[62px] items-center gap-4 text-white"
            style={{ background: "linear-gradient(90deg, #6D28D9 0%, #8B5CF6 100%)" }}
          >
            <div className="flex h-full w-[70px] items-center justify-center bg-[#4C1D95]/60 text-[34px] font-extrabold">
              3
            </div>
            <span className="text-[29px] font-extrabold">AI WhatsApp Platform</span>
          </div>

          <div className="flex flex-1 items-center justify-between px-5 pt-2">
            <img
              src="/assets/slide5-wa-robot.jpg"
              alt="AI WhatsApp Robot"
              className="h-[172px] w-[200px] object-contain mix-blend-multiply"
            />
            <div className="flex w-[268px] flex-col gap-2.5 rounded-[20px] border border-emerald-100 bg-[#F3FFF7] p-3.5 shadow-sm">
              <div className="w-[82%] rounded-xl rounded-tl-sm bg-white p-2.5 shadow-sm">
                <div className="h-2.5 w-full rounded bg-slate-200" />
                <div className="mt-1.5 h-2.5 w-3/4 rounded bg-slate-200" />
              </div>
              <div className="ml-auto flex w-[80%] items-end justify-between rounded-xl rounded-tr-sm bg-[#DCFCE7] p-2.5 shadow-sm">
                <div className="w-3/4">
                  <div className="h-2.5 w-full rounded bg-emerald-300" />
                </div>
                <CheckCheck className="h-4 w-4 text-[#0284C7]" />
              </div>
              <div className="ml-auto flex w-[76%] items-end justify-between rounded-xl rounded-tr-sm bg-[#DCFCE7] p-2.5 shadow-sm">
                <div className="w-2/3">
                  <div className="h-2.5 w-full rounded bg-emerald-300" />
                </div>
                <CheckCheck className="h-4 w-4 text-[#0284C7]" />
              </div>
            </div>
          </div>

          <p className="px-6 pb-4 text-[19px] font-medium leading-[1.3] text-[#1E2346]">
            Automate your WhatsApp communication — send messages, take follow-ups and convert leads at scale.
          </p>
        </div>

        {/* #4 GOOGLE SCRAPER PLATFORM */}
        <div className="flex flex-col overflow-hidden rounded-[30px] border-2 border-[#C4B5FD]/80 bg-white shadow-[0_14px_34px_rgba(91,33,182,0.1)]">
          <div
            className="flex h-[62px] items-center gap-4 text-white"
            style={{ background: "linear-gradient(90deg, #6D28D9 0%, #8B5CF6 100%)" }}
          >
            <div className="flex h-full w-[70px] items-center justify-center bg-[#4C1D95]/60 text-[34px] font-extrabold">
              4
            </div>
            <span className="text-[29px] font-extrabold">Google Scraper Platform</span>
          </div>

          <div className="flex flex-1 items-center justify-center gap-4 px-6 pt-2">
            {/* Browser Search Card */}
            <div className="w-[310px] overflow-hidden rounded-[18px] border border-purple-200 bg-white shadow-md">
              <div className="flex gap-1.5 bg-[#EDE9FE] px-3 py-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
              </div>
              <div className="flex flex-col items-center p-4">
                <div className="text-[36px] font-extrabold tracking-tight leading-none">
                  <span className="text-[#4285F4]">G</span>
                  <span className="text-[#EA4335]">o</span>
                  <span className="text-[#FBBC04]">o</span>
                  <span className="text-[#4285F4]">g</span>
                  <span className="text-[#34A853]">l</span>
                  <span className="text-[#EA4335]">e</span>
                </div>
                <div className="mt-3 flex w-full items-center justify-between rounded-full border border-slate-300 bg-white px-4 py-2 shadow-inner">
                  <span className="text-[18px] font-semibold text-[#111827]">
                    Businesses in Delhi
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#6D28D9] text-white">
                    <Search className="h-4 w-4" strokeWidth={2.5} />
                  </span>
                </div>
              </div>
            </div>

            <ArrowRight className="h-11 w-11 shrink-0 text-[#7C3AED]" strokeWidth={3} />

            {/* CSV Badge */}
            <div className="flex h-[132px] w-[112px] flex-col items-center justify-center rounded-[18px] border border-emerald-200 bg-[#ECFDF5] shadow-md">
              <div className="mb-2 flex w-16 flex-col gap-1.5">
                <div className="h-2 w-3/4 rounded bg-emerald-300" />
                <div className="h-2 w-full rounded bg-emerald-300" />
                <div className="h-2 w-full rounded bg-emerald-300" />
              </div>
              <div className="rounded-md bg-[#16A34A] px-3 py-1 text-[22px] font-extrabold text-white shadow">
                CSV
              </div>
            </div>
          </div>

          <p className="px-6 pb-4 text-[19px] font-medium leading-[1.3] text-[#1E2346]">
            Extract verified business data from Google Maps — like name, phone, email, and location in bulk, for your sales and outreach.
          </p>
        </div>
      </div>
    </div>
  );
}
