"use client";

import React from "react";
import {
  TrendingUp,
  Filter,
  Megaphone,
  Users,
  CreditCard,
  Layers,
  Zap,
  BarChart3,
  Settings,
  Check,
  ArrowRight,
  Clock,
  Smile,
  Coins,
} from "lucide-react";
import { BrandHeader } from "@/components/ui/BrandHeader";
import { ToolLogoTile } from "@/components/ui/ToolLogos";

const BEFORE_TOOLS = [
  "Meta Ads",
  "Google Ads",
  "Razorpay",
  "Cashfree",
  "Google Analytics",
  "Zoho CRM",
  "WhatsApp",
  "Others",
] as const;

const AFTER_BENEFITS = [
  { text: "Automated Leads\n& Follow-ups", Icon: Zap },
  { text: "Payment &\nRecovery", Icon: CreditCard },
  { text: "Team & Task\nTracking", Icon: Users },
  { text: "Real-time\nBusiness Insights", Icon: BarChart3 },
  { text: "All-in-One\nAutomation", Icon: Settings },
];

export default function Slide4() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#14111c]">
      {/* LEFT SIDE BACKGROUND: BEFORE */}
      <div
        className="absolute inset-0"
        style={{
          clipPath: "polygon(0 0, 56% 0, 41% 100%, 0 100%)",
          background: "linear-gradient(135deg, #1b1724 0%, #2a1c28 100%)",
        }}
      >
        <img
          src="/assets/slide4-before-man.jpg"
          alt="Stressed entrepreneur before LeadPulse"
          className="h-full w-[62%] object-cover object-center opacity-85"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,13,24,0.88) 0%, rgba(28,18,28,0.38) 42%, rgba(24,14,22,0.85) 100%)",
          }}
        />
      </div>

      {/* RIGHT SIDE BACKGROUND: AFTER */}
      <div
        className="absolute inset-0"
        style={{
          clipPath: "polygon(56% 0, 100% 0, 100% 100%, 41% 100%)",
          background: "linear-gradient(135deg, #f3efff 0%, #e7e9ff 100%)",
        }}
      >
        <img
          src="/assets/slide4-after-man.jpg"
          alt="Happy entrepreneur after LeadPulse"
          className="ml-auto h-full w-[64%] object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(235,230,255,0.88) 0%, rgba(255,255,255,0.12) 45%, rgba(235,230,255,0.45) 100%)",
          }}
        />
      </div>

      {/* Glowing Diagonal Split Line */}
      <svg
        viewBox="0 0 1920 1080"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      >
        <line
          x1="1075"
          y1="0"
          x2="787"
          y2="1080"
          stroke="#C4B5FD"
          strokeWidth="12"
          strokeOpacity="0.45"
        />
        <line
          x1="1075"
          y1="0"
          x2="787"
          y2="1080"
          stroke="#FFFFFF"
          strokeWidth="4"
        />
      </svg>

      {/* Center Circular Arrow Badge */}
      <div
        className="absolute left-[870px] top-[538px] z-30 flex h-[96px] w-[96px] items-center justify-center rounded-full border-4 border-white text-white shadow-[0_0_32px_rgba(124,58,237,0.8)]"
        style={{
          background: "linear-gradient(135deg, #7C3AED 0%, #4C1D95 100%)",
        }}
      >
        <ArrowRight className="h-12 w-12" strokeWidth={2.8} />
      </div>

      {/* Top Centered Dark Brand Header */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 z-30 flex justify-center pt-[26px]">
        <div className="rounded-2xl bg-[#161224]/55 px-8 py-3 backdrop-blur-sm">
          <BrandHeader variant="dark" className="scale-[0.84]" />
        </div>
      </div>

      {/* LEFT CONTENT: BEFORE */}
      <div className="absolute left-[68px] top-[148px] z-20 w-[760px]">
        <div className="mx-auto w-fit rounded-full border-2 border-[#FF5E5E]/70 bg-[#2d141c]/80 px-8 py-1.5 text-[28px] font-bold text-white shadow-lg">
          Before LeadPulse
        </div>
        <h2 className="mt-4 text-center text-[40px] font-bold leading-[1.15] text-white drop-shadow">
          Scattered Tools, No Clarity,
          <br />
          <span className="text-[48px] font-extrabold text-[#FF5E5E]">
            Business Under Pressure
          </span>
        </h2>
      </div>

      {/* Floating Left Pain Cards */}
      <div className="absolute left-[118px] top-[340px] z-20 flex -rotate-3 items-center gap-3 rounded-[20px] bg-white/95 px-5 py-3.5 shadow-xl">
        <TrendingUp className="h-9 w-9 text-[#111827]" />
        <div className="text-[22px] font-extrabold leading-[1.12] text-[#111827]">
          Business<br />Growth or<br />Loss?
        </div>
        <span className="absolute -right-3 -top-4 text-[46px] font-black text-[#EF4444]">?</span>
      </div>

      <div className="absolute left-[60px] top-[488px] z-20 flex -rotate-2 items-center gap-3 rounded-[20px] bg-white/95 px-5 py-3.5 shadow-xl">
        <Filter className="h-9 w-9 text-[#111827]" />
        <div className="text-[22px] font-extrabold leading-[1.12] text-[#111827]">
          How Many<br />Leads<br />Coming?
        </div>
        <span className="absolute -right-3 -top-4 text-[46px] font-black text-[#EF4444]">?</span>
      </div>

      <div className="absolute left-[38px] top-[638px] z-20 flex -rotate-3 items-center gap-3 rounded-[20px] bg-white/95 px-5 py-3.5 shadow-xl">
        <Megaphone className="h-9 w-9 text-[#111827]" />
        <div className="text-[22px] font-extrabold leading-[1.12] text-[#111827]">
          Ads Spend<br />High,<br />Results Low?
        </div>
        <span className="absolute -right-3 -top-4 text-[46px] font-black text-[#EF4444]">?</span>
      </div>

      <div className="absolute left-[560px] top-[328px] z-20 flex rotate-3 items-center gap-3 rounded-[20px] bg-white/95 px-5 py-3.5 shadow-xl">
        <Users className="h-9 w-9 text-[#111827]" />
        <div className="text-[22px] font-extrabold leading-[1.12] text-[#111827]">
          Team<br />Performing<br />or Not?
        </div>
        <span className="absolute -right-3 -top-4 text-[46px] font-black text-[#EF4444]">?</span>
      </div>

      <div className="absolute left-[590px] top-[472px] z-20 flex rotate-2 items-center gap-3 rounded-[20px] bg-white/95 px-5 py-3.5 shadow-xl">
        <CreditCard className="h-9 w-9 text-[#111827]" />
        <div className="text-[22px] font-extrabold leading-[1.12] text-[#111827]">
          Total<br />Revenue<br />Kitna?
        </div>
        <span className="absolute -right-3 -top-4 text-[46px] font-black text-[#EF4444]">?</span>
      </div>

      <div className="absolute left-[610px] top-[622px] z-20 flex rotate-3 items-center gap-3 rounded-[20px] bg-white/95 px-5 py-3.5 shadow-xl">
        <Layers className="h-9 w-9 text-[#111827]" />
        <div className="text-[22px] font-extrabold leading-[1.12] text-[#111827]">
          Data in<br />Multiple<br />Tools?
        </div>
        <span className="absolute -right-3 -top-4 text-[46px] font-black text-[#EF4444]">?</span>
      </div>

      {/* Bottom Left 2x4 Scattered Tool Pills */}
      <div className="absolute left-[102px] bottom-[56px] z-20 grid grid-cols-4 gap-3">
        {BEFORE_TOOLS.map((tool) => (
          <ToolLogoTile key={tool} name={tool} compact />
        ))}
      </div>

      {/* RIGHT CONTENT: AFTER */}
      <div className="absolute right-[72px] top-[148px] z-20 w-[800px] text-center">
        <div
          className="mx-auto w-fit rounded-full px-10 py-1.5 text-[28px] font-bold text-white shadow-lg"
          style={{
            background: "linear-gradient(90deg, #7C3AED 0%, #5B21B6 100%)",
          }}
        >
          After LeadPulse
        </div>
        <h2 className="mt-4 text-[38px] font-bold leading-[1.15] text-[#0B0D2C]">
          One Platform, Complete Clarity,
          <br />
          <span
            className="text-[58px] font-extrabold tracking-[-0.03em]"
            style={{
              background: "linear-gradient(90deg, #5B21B6 0%, #7C3AED 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            10x Business Growth
          </span>
        </h2>
        <div
          className="mx-auto mt-1 h-[7px] w-[360px] rounded-full"
          style={{ background: "linear-gradient(90deg, #6D28D9 0%, #A855F7 100%)" }}
        />
      </div>

      {/* Glowing Growth Card above laptop */}
      <div className="absolute left-[1136px] top-[600px] z-20 w-[332px] rounded-[24px] border border-cyan-200/70 bg-[#171232]/82 px-6 py-4 text-white shadow-[0_0_40px_rgba(34,197,94,0.3)] backdrop-blur-md">
        <div className="text-[22px] font-bold text-white/95">Business Growth</div>
        <div className="flex items-center gap-2">
          <span className="text-[44px] font-extrabold leading-none text-[#22C55E]">
            ↑10x
          </span>
          <div className="ml-auto flex items-end gap-1.5 h-[44px]">
            {[12, 18, 26, 36, 44].map((h, i) => (
              <div
                key={i}
                style={{ height: h }}
                className="w-4 rounded-t bg-gradient-to-t from-[#3B82F6] to-[#22C55E]"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right Vertical Stack of 5 Benefit Check Pills */}
      <div className="absolute right-[38px] top-[350px] z-20 flex w-[346px] flex-col gap-3.5">
        {AFTER_BENEFITS.map(({ text, Icon }) => (
          <div
            key={text}
            className="flex h-[84px] items-center justify-between rounded-[20px] bg-white/95 px-4 shadow-[0_12px_28px_rgba(76,29,149,0.16)] border border-purple-100"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-[#6D28D9]">
                <Icon className="h-7 w-7" strokeWidth={2.3} />
              </div>
              <span className="whitespace-pre-line text-[21px] font-bold leading-[1.14] text-[#090B2E]">
                {text}
              </span>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#16C64F] text-white shadow">
              <Check className="h-6 w-6" strokeWidth={3.2} />
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Right Purple Benefit Bar */}
      <div
        className="absolute right-[44px] bottom-[44px] z-30 flex h-[130px] w-[1010px] items-center justify-around rounded-[66px] border-2 border-purple-200/80 px-6 text-white shadow-[0_18px_46px_rgba(76,29,149,0.45)]"
        style={{
          background: "linear-gradient(90deg, #7C3AED 0%, #5B21B6 50%, #43188E 100%)",
        }}
      >
        {[
          { label: "More Leads", Icon: TrendingUp },
          { label: "Higher Revenue", Icon: Coins },
          { label: "Less Manual Work", Icon: Clock },
          { label: "Tension Free\nBusiness", Icon: Smile },
        ].map(({ label, Icon }, i) => (
          <React.Fragment key={label}>
            {i > 0 && <div className="h-[68px] w-[1.5px] bg-white/30" />}
            <div className="flex flex-col items-center gap-1.5 text-center">
              <Icon className="h-10 w-10 text-white" strokeWidth={2.2} />
              <span className="whitespace-pre-line text-[20px] font-bold leading-[1.15]">
                {label}
              </span>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
