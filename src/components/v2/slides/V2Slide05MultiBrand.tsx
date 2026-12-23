"use client";

import React from "react";
import { Lock, Building2, FolderKanban, Layers, CheckCircle2 } from "lucide-react";
import { SlideTopBar } from "@/components/v2/BrandMarks";

export default function V2Slide05MultiBrand() {
  return (
    <div className="bg-soft-dots relative h-full w-full overflow-hidden">
      <SlideTopBar
        eyebrow="Multi-Company Architecture"
        title="One Login."
        highlight="Every Brand & Category."
        num="05"
      />

      {/* Interactive Node Tree */}
      <div className="relative mx-[72px] mt-[56px] h-[740px]">
        <svg viewBox="0 0 1776 740" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
          {/* Login -> 3 Companies */}
          {[
            "M 280 350 C 400 350, 400 130, 520 130",
            "M 280 350 L 520 350",
            "M 280 350 C 400 350, 400 570, 520 570",
          ].map((d, i) => (
            <React.Fragment key={i}>
              <path d={d} stroke="#DDD6FE" strokeWidth="5" />
              <path d={d} stroke="#7C3AED" strokeWidth="4" className="cable-flow" />
            </React.Fragment>
          ))}
          {/* GlobalInch -> 2 Categories */}
          {[
            "M 920 350 C 1020 350, 1020 250, 1110 250",
            "M 920 350 C 1020 350, 1020 450, 1110 450",
          ].map((d, i) => (
            <React.Fragment key={`c-${i}`}>
              <path d={d} stroke="#A7F3D0" strokeWidth="5" />
              <path d={d} stroke="#10B981" strokeWidth="4" className="cable-flow-fast" />
            </React.Fragment>
          ))}
          {/* All -> Master Hub */}
          {[
            "M 920 130 C 1220 130, 1300 350, 1450 350",
            "M 1370 250 C 1410 250, 1410 350, 1450 350",
            "M 1370 450 C 1410 450, 1410 350, 1450 350",
            "M 920 570 C 1220 570, 1300 350, 1450 350",
          ].map((d, i) => (
            <React.Fragment key={`m-${i}`}>
              <path d={d} stroke="#DDD6FE" strokeWidth="4" />
              <path d={d} stroke="#8B5CF6" strokeWidth="3.5" className="cable-flow" />
            </React.Fragment>
          ))}
        </svg>

        {/* Col 1: RBAC Login */}
        <div className="absolute left-0 top-[250px] flex h-[200px] w-[280px] flex-col items-center justify-center rounded-[32px] bg-[#0B091E] p-7 text-center text-white shadow-2xl">
          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600">
            <Lock className="h-8 w-8" />
          </div>
          <div className="text-[24px] font-extrabold">RBAC Login</div>
          <div className="mt-1 text-[14px] font-semibold text-emerald-400">
            TLS 1.3 · Zero Leak
          </div>
        </div>

        {/* Col 2: 3 Companies */}
        {[
          { y: 50, name: "Vastu Shikhar", rev: "₹23,78,174", leads: "5,656 leads", active: false },
          { y: 265, name: "GlobalInch", rev: "₹26,40,037", leads: "1,782 leads · 1.75x", active: true },
          { y: 490, name: "Mango Tree Tech", rev: "Standby", leads: "2 Tracks Ready", active: false },
        ].map((c) => (
          <div
            key={c.name}
            style={{ top: c.y }}
            className={`absolute left-[520px] flex h-[160px] w-[400px] flex-col justify-center rounded-[28px] border-2 px-7 shadow-xl ${
              c.active
                ? "border-emerald-400 bg-white ring-4 ring-emerald-100"
                : "border-violet-100 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Building2 className={`h-7 w-7 ${c.active ? "text-emerald-600" : "text-violet-600"}`} />
                <span className="text-[24px] font-extrabold text-[#090B2E]">{c.name}</span>
              </div>
              {c.active && (
                <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-[11px] font-black text-emerald-700">
                  LIVE
                </span>
              )}
            </div>
            <div className="mt-3 text-[28px] font-extrabold text-emerald-700">{c.rev}</div>
            <div className="text-[15px] font-semibold text-slate-500">{c.leads}</div>
          </div>
        ))}

        {/* Col 3: Isolated Categories */}
        {[
          { y: 185, name: "Vastu Wheel Report", sub: "19 Campaigns · Live", ok: true },
          { y: 385, name: "Palmistry Vertical", sub: "2 Funnels Isolated", ok: false },
        ].map((cat) => (
          <div
            key={cat.name}
            style={{ top: cat.y }}
            className="absolute left-[1110px] flex h-[130px] w-[260px] flex-col justify-center rounded-[24px] border border-emerald-200 bg-white px-5 shadow-lg"
          >
            <div className="flex items-center gap-2 text-[17px] font-extrabold text-[#090B2E]">
              <FolderKanban className="h-5 w-5 text-emerald-600" />
              {cat.name}
            </div>
            <div className="mt-1 text-[14px] font-medium text-slate-500">{cat.sub}</div>
            {cat.ok && (
              <div className="mt-2 inline-flex items-center gap-1 text-[12px] font-bold text-emerald-600">
                <CheckCircle2 className="h-4 w-4" /> Strict Isolation
              </div>
            )}
          </div>
        ))}

        {/* Col 4: Master Combined Hub */}
        <div
          className="absolute right-0 top-[210px] flex h-[280px] w-[326px] flex-col items-center justify-center rounded-[36px] p-8 text-center text-white shadow-[0_30px_80px_rgba(91,33,182,0.45)]"
          style={{ background: "linear-gradient(155deg, #1E1348 0%, #5B21B6 100%)" }}
        >
          <Layers className="mb-3 h-14 w-14 text-emerald-300" />
          <div className="text-[14px] font-bold uppercase tracking-[0.14em] text-violet-200">
            All Companies Combined
          </div>
          <div className="mt-2 text-[44px] font-extrabold leading-none text-emerald-300">
            ₹50.18L
          </div>
          <div className="mt-2 text-[17px] font-semibold text-white/80">
            7,438 Leads · 1.27x ROAS
          </div>
        </div>
      </div>
    </div>
  );
}
