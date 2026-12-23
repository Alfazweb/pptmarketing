"use client";

import React from "react";
import { PenTool, Compass, Users } from "lucide-react";
import { BrowserFrame, SlideHeader } from "@/components/deck/DeckUI";

export default function Slide12Annotate() {
  return (
    <div className="bg-grid-light relative h-full w-full overflow-hidden bg-[#F7F6FC]">
      <SlideHeader
        eyebrow="Built-in War Room Feature · Unique"
        title="Draw Strategy"
        highlight="Right Over Live Data."
        subtitle="Right-click anywhere to summon the Radial Quick Wheel and circle leaks live in team huddles."
        dark={false}
        slideNum="12"
      />

      <div className="relative z-10 mx-[72px] mt-[34px] grid h-[600px] grid-cols-3 gap-7">
        <div className="flex flex-col gap-3">
          <BrowserFrame
            src="/portal/23-annotate-panel.jpg"
            alt="Screen Annotations Panel"
            url="Annotate Toolbar"
            dark={false}
            badge="8 Colors"
            className="flex-1"
          />
          <div className="flex items-center gap-3 px-1">
            <PenTool className="h-6 w-6 text-violet-600" />
            <span className="text-[20px] font-extrabold text-[#0A0D2E]">Pen · Box · Circle · Arrow · Text</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <BrowserFrame
            src="/portal/24-annotate-wheel.jpg"
            alt="Radial Quick Wheel"
            url="Right-Click Quick Wheel"
            dark={false}
            badge="1-Click"
            className="flex-1"
          />
          <div className="flex items-center gap-3 px-1">
            <Compass className="h-6 w-6 text-emerald-600" />
            <span className="text-[20px] font-extrabold text-[#0A0D2E]">Instant Radial Quick Wheel</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <BrowserFrame
            src="/portal/25-annotate-drawing.jpg"
            alt="Live Drawing on Dashboard"
            url="Live Team Huddle Mode"
            dark={false}
            badge="Zero Screenshots"
            className="flex-1"
          />
          <div className="flex items-center gap-3 px-1">
            <Users className="h-6 w-6 text-rose-600" />
            <span className="text-[20px] font-extrabold text-[#0A0D2E]">Explain Plans Inside the Portal</span>
          </div>
        </div>
      </div>

      {/* Bottom highlight */}
      <div className="mx-[72px] mt-[30px] flex h-[106px] items-center justify-between rounded-[26px] border border-violet-200 bg-white px-10 shadow-[0_14px_34px_rgba(91,33,182,0.08)]">
        <div className="text-[27px] font-extrabold text-[#0A0D2E]">
          Stop taking screenshots to paste into Zoom or Paint.
        </div>
        <div className="text-[23px] font-bold text-violet-700">
          Right-Click → Draw → Lock UI → Align Your Team in 60 Seconds ✨
        </div>
      </div>
    </div>
  );
}
