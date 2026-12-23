"use client";

import React from "react";
import { Building2, FolderKanban, Lock } from "lucide-react";
import { BrowserFrame, SlideHeader } from "@/components/deck/DeckUI";

export default function Slide03MultiTenant() {
  return (
    <div className="bg-grid-light relative h-full w-full overflow-hidden bg-[#F7F6FC]">
      <SlideHeader
        eyebrow="Enterprise Architecture"
        title="One Portal."
        highlight="Every Company & Category."
        subtitle="Manage multiple sub-brands with strict RBAC isolation + a combined Master Revenue view."
        dark={false}
        slideNum="03"
      />

      {/* Top Hierarchy Tree with animated flow */}
      <div className="relative z-10 mx-[72px] mt-[36px] flex items-center justify-between rounded-[26px] border border-violet-200 bg-white px-10 py-6 shadow-[0_14px_34px_rgba(91,33,182,0.08)]">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F0B29] text-white">
            <Lock className="h-7 w-7" />
          </div>
          <div>
            <div className="text-[14px] font-bold uppercase tracking-wider text-violet-600">
              Step 01 · Secure Login
            </div>
            <div className="text-[24px] font-extrabold text-[#0A0D2E]">
              1 RBAC Portal
            </div>
          </div>
        </div>

        <svg width="90" height="20" viewBox="0 0 90 20" fill="none">
          <line x1="0" y1="10" x2="88" y2="10" stroke="#DDD6FE" strokeWidth="4" />
          <line x1="0" y1="10" x2="88" y2="10" stroke="#7C3AED" strokeWidth="4" className="wire-current" />
        </svg>

        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-600 text-white">
            <Building2 className="h-7 w-7" />
          </div>
          <div>
            <div className="text-[14px] font-bold uppercase tracking-wider text-violet-600">
              Step 02 · Companies
            </div>
            <div className="text-[24px] font-extrabold text-[#0A0D2E]">
              Vastu · GlobalInch · Mango Tree
            </div>
          </div>
        </div>

        <svg width="90" height="20" viewBox="0 0 90 20" fill="none">
          <line x1="0" y1="10" x2="88" y2="10" stroke="#DDD6FE" strokeWidth="4" />
          <line x1="0" y1="10" x2="88" y2="10" stroke="#10B981" strokeWidth="4" className="wire-current-emerald" />
        </svg>

        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-600 text-white">
            <FolderKanban className="h-7 w-7" />
          </div>
          <div>
            <div className="text-[14px] font-bold uppercase tracking-wider text-emerald-600">
              Step 03 · Categories
            </div>
            <div className="text-[24px] font-extrabold text-[#0A0D2E]">
              Isolated Funnels + All Combined
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-gradient-to-r from-[#0F0B29] to-[#4C1D95] px-6 py-3 text-right text-white">
          <div className="text-[13px] font-semibold text-violet-200">Master View</div>
          <div className="text-[26px] font-extrabold text-emerald-400">₹50,18,211</div>
        </div>
      </div>

      {/* 3 Real Portal Screenshots Side by Side */}
      <div className="relative z-10 mx-[72px] mt-[32px] grid h-[560px] grid-cols-3 gap-7">
        <div className="flex flex-col gap-3">
          <BrowserFrame
            src="/portal/01-login.jpg"
            alt="LeadPulse RBAC Login"
            url="leadpulse.ai/login"
            dark={false}
            badge="TLS 1.3"
            className="flex-1"
          />
          <div className="px-2">
            <div className="text-[22px] font-extrabold text-[#0A0D2E]">1. RBAC Secured Gateway</div>
            <div className="text-[17px] text-slate-600">Strict workspace isolation · Zero data leak</div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <BrowserFrame
            src="/portal/02-select-company.jpg"
            alt="Select Operating Company"
            url="leadpulse.ai/select-company"
            dark={false}
            badge="3 Companies"
            className="flex-1"
          />
          <div className="px-2">
            <div className="text-[22px] font-extrabold text-[#0A0D2E]">2. Multi-Company Hub</div>
            <div className="text-[17px] text-slate-600">7,438 leads · ₹50.18L synced revenue combined</div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <BrowserFrame
            src="/portal/03-select-category.jpg"
            alt="Select Category Inside Company"
            url="leadpulse.ai/select-category?company=globalinch"
            dark={false}
            badge="Live Sync"
            className="flex-1"
          />
          <div className="px-2">
            <div className="text-[22px] font-extrabold text-[#0A0D2E]">3. Category Isolation</div>
            <div className="text-[17px] text-slate-600">Vastu Wheel (₹26.40L) · Palmistry · Combined</div>
          </div>
        </div>
      </div>
    </div>
  );
}
