"use client";

import React from "react";
import { Lock, Building2, Folder, Layers } from "lucide-react";
import { SlideFrame } from "@/components/v3/DeckChrome";

export default function V3Slide05() {
  return (
    <SlideFrame
      section="Built to Scale With You · 45+ Brands"
      title="10 companies. One login. Zero data mixing."
      subtitle="Every brand and vertical stays strictly isolated under TLS 1.3 & RBAC — while leadership sees the full ₹4.82 Cr+ picture live."
      num="11"
    >
      <div className="relative h-[700px] w-full">
        <svg viewBox="0 0 1744 700" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
          {/* Login -> 3 Companies (Static track + Flowing Violet Current) */}
          {[
            "M 270 340 C 370 340, 370 130, 460 130",
            "M 270 340 L 460 340",
            "M 270 340 C 370 340, 370 550, 460 550",
          ].map((d, i) => (
            <React.Fragment key={`l-${i}`}>
              <path d={d} stroke="#e5e7eb" strokeWidth="2.5" />
              <path d={d} stroke="#7c3aed" strokeWidth="2.6" strokeLinecap="round" className={i === 1 ? "wire-signal-fast" : "wire-signal"} />
            </React.Fragment>
          ))}

          {/* GlobalInch -> 2 Categories (Flowing Emerald Current) */}
          {[
            "M 840 340 C 930 340, 930 245, 1020 245",
            "M 840 340 C 930 340, 930 435, 1020 435",
          ].map((d, i) => (
            <React.Fragment key={`c-${i}`}>
              <path d={d} stroke="#d1fae5" strokeWidth="2.5" />
              <path d={d} stroke="#059669" strokeWidth="2.6" strokeLinecap="round" className="wire-signal-fast" />
            </React.Fragment>
          ))}

          {/* All Companies & Categories -> Combined Master Hub (Flowing Violet/Emerald Current) */}
          {[
            { d: "M 840 130 C 1180 130, 1260 340, 1390 340", c: "#7c3aed" },
            { d: "M 1300 245 C 1345 245, 1345 340, 1390 340", c: "#059669" },
            { d: "M 1300 435 C 1345 435, 1345 340, 1390 340", c: "#059669" },
            { d: "M 840 550 C 1180 550, 1260 340, 1390 340", c: "#9ca3af" },
          ].map(({ d, c }, i) => (
            <React.Fragment key={`m-${i}`}>
              <path d={d} stroke="#e5e7eb" strokeWidth="2.5" />
              <path d={d} stroke={c} strokeWidth="2.6" strokeLinecap="round" className="wire-signal" />
            </React.Fragment>
          ))}
        </svg>

        {/* Col 1: Login */}
        <div className="absolute left-0 top-[256px] flex h-[168px] w-[270px] flex-col justify-center rounded-xl border border-[#0a0b0f] bg-[#0a0b0f] p-7 text-white">
          <Lock className="mb-3 h-6 w-6 text-[#a78bfa]" strokeWidth={1.8} />
          <div className="text-[20px] font-semibold">RBAC Gateway</div>
          <div className="mt-1 text-[13px] text-white/55">TLS 1.3 · 100% Data Privacy</div>
        </div>

        {/* Col 2: Companies */}
        {[
          { y: 50, name: "Vastu Shikhar", rev: "₹1.42 Cr", sub: "84,200 journeys · 4 tracks", active: false },
          { y: 260, name: "GlobalInch Group", rev: "₹2.18 Cr", sub: "1.12L journeys · 2.4x ROAS", active: true },
          { y: 470, name: "+42 Enterprise Brands", rev: "₹1.22 Cr+", sub: "Strictly isolated workspaces", active: false },
        ].map((c) => (
          <div
            key={c.name}
            style={{ top: c.y }}
            className={`absolute left-[460px] flex h-[160px] w-[380px] flex-col justify-center rounded-xl border px-7 ${
              c.active
                ? "border-[#5b21b6] bg-[#faf8ff]"
                : "border-[#e5e7eb] bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Building2 className={`h-5 w-5 ${c.active ? "text-[#5b21b6]" : "text-[#6b7280]"}`} strokeWidth={1.7} />
                <span className="text-[20px] font-semibold text-[#0a0b0f]">{c.name}</span>
              </div>
              {c.active && (
                <span className="rounded bg-[#ecfdf5] px-2 py-0.5 text-[11px] font-semibold text-[#059669]">
                  LIVE
                </span>
              )}
            </div>
            <div className="mt-3 text-[28px] font-semibold tracking-[-0.02em] text-[#0a0b0f] tabular-nums">
              {c.rev}
            </div>
            <div className="mt-0.5 text-[13px] text-[#6b7280]">{c.sub}</div>
          </div>
        ))}

        {/* Col 3: Categories */}
        {[
          { y: 185, name: "Vastu Wheel Report", sub: "19 campaigns · 25 videos" },
          { y: 375, name: "Palmistry Vertical", sub: "Isolated funnel workspace" },
        ].map((cat) => (
          <div
            key={cat.name}
            style={{ top: cat.y }}
            className="absolute left-[1020px] flex h-[120px] w-[280px] flex-col justify-center rounded-xl border border-[#e5e7eb] bg-[#fafafa] px-6"
          >
            <div className="flex items-center gap-2 text-[16px] font-semibold text-[#0a0b0f]">
              <Folder className="h-4 w-4 text-[#5b21b6]" strokeWidth={1.8} />
              {cat.name}
            </div>
            <div className="mt-1 text-[13px] text-[#6b7280]">{cat.sub}</div>
          </div>
        ))}

        {/* Col 4: Master View */}
        <div className="absolute right-0 top-[210px] flex h-[260px] w-[354px] flex-col justify-center rounded-xl border border-[#e5e7eb] bg-[#0a0b0f] p-8 text-white">
          <Layers className="mb-4 h-7 w-7 text-[#34d399]" strokeWidth={1.7} />
          <div className="text-[12px] font-semibold uppercase tracking-[0.1em] text-white/50">
            All Companies Combined
          </div>
          <div className="mt-2 text-[46px] font-semibold leading-none tracking-[-0.03em] text-white tabular-nums">
            ₹4.82 Cr+
          </div>
          <div className="mt-3 text-[14px] text-white/60">
            2.84L+ verified leads · 2.4x blended ROAS
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
