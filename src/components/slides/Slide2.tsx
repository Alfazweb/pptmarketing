"use client";

import React from "react";
import {
  Users,
  ShoppingCart,
  Clock,
  Database,
  BarChart3,
  AlertTriangle,
  X,
  ArrowDown,
  Coins,
} from "lucide-react";
import { BrandHeader } from "@/components/ui/BrandHeader";

const CHALLENGES = [
  {
    title: "Leads Drop\nin the Pipeline",
    iconType: "users" as const,
  },
  {
    title: "High\nCart/Payment\nDrop-offs",
    iconType: "cart" as const,
  },
  {
    title: "Manual Follow-ups\nTake Too Much\nTime",
    iconType: "clock" as const,
  },
  {
    title: "Data Scattered\nAcross Multiple\nTools",
    iconType: "database" as const,
  },
  {
    title: "Missed\nRevenue\nOpportunities",
    iconType: "revenue" as const,
  },
];

function ChallengeIcon({ type }: { type: (typeof CHALLENGES)[number]["iconType"] }) {
  switch (type) {
    case "users":
      return (
        <div className="relative flex h-[126px] w-[144px] items-center justify-center">
          <Users className="h-[108px] w-[108px] text-[#7C72D8] fill-[#9B93E8]/70" strokeWidth={1.4} />
          <div className="absolute right-0 bottom-1 flex h-[54px] w-[54px] items-center justify-center rounded-full bg-gradient-to-br from-[#FF5454] to-[#E11D1D] shadow-lg border-4 border-white">
            <X className="h-7 w-7 text-white" strokeWidth={3.5} />
          </div>
        </div>
      );
    case "cart":
      return (
        <div className="relative flex h-[126px] w-[144px] items-center justify-center">
          <ShoppingCart className="h-[102px] w-[102px] text-[#7C4DFF] fill-[#8B5CF6]/75" strokeWidth={1.8} />
          <div className="absolute right-0 bottom-1 flex h-[54px] w-[54px] items-center justify-center rounded-full bg-gradient-to-br from-[#FF5454] to-[#E11D1D] shadow-lg border-4 border-white">
            <X className="h-7 w-7 text-white" strokeWidth={3.5} />
          </div>
        </div>
      );
    case "clock":
      return (
        <div className="relative flex h-[126px] w-[144px] items-center justify-center">
          <div className="flex h-[106px] w-[106px] items-center justify-center rounded-full border-[11px] border-[#7C4DFF] bg-white shadow-inner">
            <Clock className="h-[58px] w-[58px] text-[#4C1D95]" strokeWidth={2.5} />
          </div>
          <div className="absolute right-0 bottom-0 flex h-[60px] w-[60px] items-center justify-center drop-shadow-md">
            <AlertTriangle className="h-[56px] w-[56px] text-white fill-[#FF8A00]" strokeWidth={2.2} />
          </div>
        </div>
      );
    case "database":
      return (
        <div className="relative flex h-[126px] w-[144px] items-center justify-center">
          <Database className="h-[104px] w-[104px] text-[#6D28D9] fill-[#7C4DFF]/80" strokeWidth={1.6} />
          <div className="absolute right-0 bottom-1 flex h-[54px] w-[54px] items-center justify-center rounded-full bg-gradient-to-br from-[#FF5454] to-[#E11D1D] shadow-lg border-4 border-white">
            <X className="h-7 w-7 text-white" strokeWidth={3.5} />
          </div>
        </div>
      );
    case "revenue":
      return (
        <div className="relative flex h-[126px] w-[150px] items-center justify-center">
          <BarChart3 className="h-[104px] w-[104px] text-[#7C4DFF]" strokeWidth={2.2} />
          <svg
            viewBox="0 0 130 85"
            className="absolute inset-0 h-full w-full pointer-events-none"
            fill="none"
          >
            <path
              d="M12 18 C 52 24, 82 42, 114 66"
              stroke="#EF4444"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <path d="M98 70 L122 72 L114 48 Z" fill="#EF4444" />
          </svg>
        </div>
      );
  }
}

export default function Slide2() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#faf9ff]">
      {/* Background gradients */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 80% 15%, rgba(221,214,254,0.7) 0%, rgba(255,255,255,0) 48%), radial-gradient(circle at 10% 90%, rgba(237,233,254,0.65) 0%, rgba(255,255,255,0) 50%)",
        }}
      />

      {/* Top Brand Header */}
      <div className="relative z-10 px-[86px] pt-[52px]">
        <BrandHeader />
      </div>

      {/* Headline */}
      <div className="relative z-10 px-[86px] pt-[46px] max-w-[1060px]">
        <h1 className="text-[88px] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#090B2E]">
          Common{" "}
          <span className="text-[#7C22F0]">Challenges</span>
          <br />
          Every Business Faces
        </h1>
        <div
          className="mt-6 h-[9px] w-[142px] rounded-full"
          style={{
            background: "linear-gradient(90deg, #6D28D9 0%, #A855F7 100%)",
          }}
        />
      </div>

      {/* Top-right 3D Loss Laptop Illustration */}
      <div className="pointer-events-none absolute right-[86px] top-[24px] z-10 h-[390px] w-[720px]">
        <img
          src="/assets/slide2-loss-laptop.jpg"
          alt="Declining revenue laptop chart"
          className="h-full w-full object-contain object-right mix-blend-multiply"
        />
      </div>

      {/* 5 Challenge Glass Cards */}
      <div className="relative z-20 mx-auto mt-[54px] grid grid-cols-5 gap-[28px] px-[60px]">
        {CHALLENGES.map((item) => (
          <div
            key={item.title}
            className="slide-glass-card flex h-[412px] flex-col items-center justify-between rounded-[36px] px-7 py-10 text-center"
          >
            <div className="mt-2">
              <ChallengeIcon type={item.iconType} />
            </div>

            <div className="whitespace-pre-line text-[31px] font-bold leading-[1.22] tracking-[-0.02em] text-[#090B2E]">
              {item.title}
            </div>

            <div className="h-[6px] w-[74px] rounded-full bg-gradient-to-r from-[#5B21B6] to-[#8B5CF6]" />
          </div>
        ))}
      </div>

      {/* Bottom Result Bar */}
      <div className="purple-cta-bar absolute bottom-[52px] left-[60px] right-[60px] z-20 flex h-[142px] items-center rounded-[72px] px-16 text-white">
        <div className="w-[360px] shrink-0 text-[52px] font-extrabold tracking-[-0.025em]">
          The Result?
        </div>

        <div className="h-[68px] w-[2px] bg-white/30" />

        <div className="flex flex-1 items-center justify-around">
          <div className="flex items-center gap-5">
            <div className="relative flex h-[76px] w-[76px] items-center justify-center">
              <Coins className="h-[62px] w-[62px] text-white" strokeWidth={2.2} />
              <ArrowDown className="absolute -right-1 bottom-0 h-8 w-8 rounded-full bg-white p-1 text-[#5B21B6]" strokeWidth={3} />
            </div>
            <span className="text-[36px] font-bold tracking-[-0.015em]">Revenue Loss</span>
          </div>

          <div className="h-[68px] w-[2px] bg-white/30" />

          <div className="flex items-center gap-5">
            <Clock className="h-[66px] w-[66px] text-white" strokeWidth={2.3} />
            <span className="text-[36px] font-bold tracking-[-0.015em]">Higher Costs</span>
          </div>

          <div className="h-[68px] w-[2px] bg-white/30" />

          <div className="flex items-center gap-5">
            <div className="relative flex h-[76px] w-[76px] items-center justify-center">
              <BarChart3 className="h-[62px] w-[62px] text-white" strokeWidth={2.3} />
              <X className="absolute -right-1 bottom-0 h-7 w-7 rounded-full bg-white p-1 text-[#5B21B6]" strokeWidth={3.5} />
            </div>
            <span className="text-[36px] font-bold tracking-[-0.015em]">Slower Growth</span>
          </div>
        </div>
      </div>
    </div>
  );
}
