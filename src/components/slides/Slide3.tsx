"use client";

import React from "react";
import {
  TrendingUp,
  Users,
  Filter,
  CreditCard,
  Megaphone,
  Settings,
  Layers,
} from "lucide-react";
import { BrandHeader } from "@/components/ui/BrandHeader";
import { ToolLogoTile } from "@/components/ui/ToolLogos";

const TOOLS = [
  "Meta Ads",
  "Google Ads",
  "Razorpay",
  "Cashfree",
  "Google Analytics",
  "Zoho CRM",
  "WhatsApp (WATI)",
  "Pabbly",
  "n8n",
  "Others",
] as const;

const LEFT_PILLS = [
  { text: "My Business is\nGrowing or\nLosing?", Icon: TrendingUp, top: 300 },
  { text: "Is My Team\nActually\nWorking?", Icon: Users, top: 500 },
  { text: "How Many\nLeads are\nComing?", Icon: Filter, top: 700 },
];

const RIGHT_PILLS = [
  { text: "How Much\nRevenue\nDid We Make?", Icon: CreditCard, top: 300 },
  { text: "How Much\nAre We Spending\non Ads?", Icon: Megaphone, top: 500 },
  { text: "Which Tool\nShould I Check\nfor the Right Data?", Icon: Settings, top: 700 },
];

export default function Slide3() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#f4f5fb]">
      {/* Subtle office light wash */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 42% 58%, rgba(221,214,254,0.68) 0%, rgba(248,250,255,0.92) 52%, rgba(235,238,248,1) 100%)",
        }}
      />

      {/* Top Brand Header */}
      <div className="relative z-20 px-[64px] pt-[46px]">
        <BrandHeader />
      </div>

      {/* Center Headline */}
      <div className="absolute left-0 right-[260px] top-[76px] z-20 flex flex-col items-center text-center">
        <h1 className="text-[76px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#090B2E]">
          The Real <span className="text-[#7C22F0]">Confusion</span> for
          <br />
          Every Business
        </h1>
        <div
          className="mt-4 h-[9px] w-[140px] rounded-full"
          style={{ background: "linear-gradient(90deg, #6D28D9 0%, #A855F7 100%)" }}
        />
      </div>

      {/* Scribble tangle SVG + Question Marks above confused man */}
      <div className="pointer-events-none absolute left-[720px] top-[312px] z-20 flex flex-col items-center">
        <svg width="160" height="72" viewBox="0 0 160 72" fill="none">
          <path
            d="M35 50 C 12 24, 65 8, 95 28 C 125 48, 148 16, 118 12 C 80 8, 42 58, 72 60 C 102 62, 138 30, 108 18 C 70 4, 24 38, 52 54 C 82 70, 132 54, 142 36"
            stroke="#5B21B6"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <span className="pointer-events-none absolute left-[680px] top-[395px] z-20 -rotate-12 text-[74px] font-extrabold text-[#7C3AED]">
        ?
      </span>
      <span className="pointer-events-none absolute left-[606px] top-[462px] z-20 -rotate-24 text-[98px] font-extrabold text-[#7C3AED]">
        ?
      </span>
      <span className="pointer-events-none absolute left-[906px] top-[406px] z-20 rotate-12 text-[68px] font-extrabold text-[#7C3AED]">
        ?
      </span>
      <span className="pointer-events-none absolute left-[966px] top-[470px] z-20 rotate-20 text-[96px] font-extrabold text-[#7C3AED]">
        ?
      </span>

      {/* Dotted connector curves */}
      <svg
        viewBox="0 0 1920 1080"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        fill="none"
      >
        <path d="M510 385 Q 595 390 660 440" stroke="#7C3AED" strokeWidth="3.5" strokeDasharray="8 10" />
        <path d="M510 580 Q 590 585 650 610" stroke="#7C3AED" strokeWidth="3.5" strokeDasharray="8 10" />
        <path d="M510 770 Q 590 765 650 755" stroke="#7C3AED" strokeWidth="3.5" strokeDasharray="8 10" />

        <path d="M1070 385 Q 995 390 935 440" stroke="#7C3AED" strokeWidth="3.5" strokeDasharray="8 10" />
        <path d="M1070 580 Q 995 585 935 605" stroke="#7C3AED" strokeWidth="3.5" strokeDasharray="8 10" />
        <path d="M1070 770 Q 995 765 935 755" stroke="#7C3AED" strokeWidth="3.5" strokeDasharray="8 10" />

        <circle cx="515" cy="385" r="7" fill="#7C3AED" />
        <circle cx="515" cy="580" r="7" fill="#7C3AED" />
        <circle cx="515" cy="770" r="7" fill="#7C3AED" />
        <circle cx="1065" cy="385" r="7" fill="#7C3AED" />
        <circle cx="1065" cy="580" r="7" fill="#7C3AED" />
        <circle cx="1065" cy="770" r="7" fill="#7C3AED" />
      </svg>

      {/* Center Portrait (Confused Businessman) */}
      <div className="pointer-events-none absolute left-[460px] bottom-0 z-10 h-[690px] w-[720px] flex items-end justify-center">
        <img
          src="/assets/slide4-before-man.jpg"
          alt="Stressed business owner at laptop"
          className="h-full w-full object-cover object-top brightness-110 contrast-95"
          style={{
            maskImage: "radial-gradient(ellipse 68% 85% at 50% 62%, black 55%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 68% 85% at 50% 62%, black 55%, transparent 100%)",
          }}
        />
      </div>

      {/* Left 3 Question Pills */}
      {LEFT_PILLS.map(({ text, Icon, top }) => (
        <div
          key={text}
          style={{ top }}
          className="slide-pill-card absolute left-[106px] z-20 flex h-[156px] w-[412px] items-center gap-6 rounded-full px-9"
        >
          <div className="flex h-[74px] w-[74px] shrink-0 items-center justify-center rounded-2xl bg-purple-100/80">
            <Icon className="h-[46px] w-[46px] text-[#6D28D9]" strokeWidth={2.2} />
          </div>
          <span className="whitespace-pre-line text-[29px] font-bold leading-[1.18] tracking-[-0.015em] text-[#090B2E]">
            {text}
          </span>
        </div>
      ))}

      {/* Right 3 Question Pills */}
      {RIGHT_PILLS.map(({ text, Icon, top }) => (
        <div
          key={text}
          style={{ top }}
          className="slide-pill-card absolute left-[1066px] z-20 flex h-[156px] w-[412px] items-center gap-6 rounded-full px-9"
        >
          <div className="flex h-[74px] w-[74px] shrink-0 items-center justify-center rounded-2xl bg-purple-100/80">
            <Icon className="h-[46px] w-[46px] text-[#6D28D9]" strokeWidth={2.2} />
          </div>
          <span className="whitespace-pre-line text-[27px] font-bold leading-[1.18] tracking-[-0.015em] text-[#090B2E]">
            {text}
          </span>
        </div>
      ))}

      {/* Bottom Center Banner */}
      <div className="absolute left-[490px] bottom-[56px] z-30 flex h-[112px] w-[620px] items-center gap-5 rounded-[28px] bg-[#EDE9FE]/95 px-8 shadow-[0_14px_34px_rgba(91,33,182,0.18)] border-2 border-white">
        <Layers className="h-14 w-14 shrink-0 text-[#6D28D9]" strokeWidth={2.2} />
        <div className="text-[28px] font-extrabold leading-[1.2] tracking-[-0.015em] text-[#090B2E]">
          Multiple Tools, Scattered Data,
          <br />
          No Clear Picture
        </div>
      </div>

      {/* Far Right Tool Grid Panel */}
      <div className="absolute right-[44px] top-[156px] bottom-[154px] z-20 flex w-[388px] flex-col overflow-hidden rounded-[32px] bg-[#F5F3FF]/95 shadow-[0_20px_50px_rgba(76,29,149,0.2)] border-2 border-white">
        <div
          className="px-6 py-7 text-center text-white"
          style={{
            background: "linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%)",
          }}
        >
          <div className="text-[31px] font-extrabold leading-[1.18]">
            Data Everywhere,
            <br />
            No Single View
          </div>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-3.5 p-4">
          {TOOLS.map((tool) => (
            <ToolLogoTile key={tool} name={tool} />
          ))}
        </div>
      </div>
    </div>
  );
}
