"use client";

import React from "react";
import {
  Users,
  ShoppingCart,
  Clock,
  Database,
  TrendingDown,
  X,
  AlertTriangle,
  Coins,
  ArrowDown,
} from "lucide-react";
import { SlideTopBar } from "@/components/v2/BrandMarks";

const PAINS = [
  {
    q: "Leads Drop in the Pipeline",
    ask: "Form bharkar jo nikal jaate hain — unhe kaun pakadta hai?",
    Icon: Users,
    badge: "x" as const,
  },
  {
    q: "High Payment Drop-offs",
    ask: "Raat 3 baje UPI fail hua toh subah tak lead cold.",
    Icon: ShoppingCart,
    badge: "x" as const,
  },
  {
    q: "Manual Follow-ups Eat Time",
    ask: "Team din bhar sirf Excel update aur call karne mein busy.",
    Icon: Clock,
    badge: "warn" as const,
  },
  {
    q: "Data in 10 Different Tools",
    ask: "Meta, Razorpay, WATI, CRM — kisi ka bhi data match nahi.",
    Icon: Database,
    badge: "x" as const,
  },
  {
    q: "Zero Video ROAS Clarity",
    ask: "Kaunsa video paisa la raha hai aur kaunsa jala raha hai?",
    Icon: TrendingDown,
    badge: "x" as const,
  },
];

export default function V2Slide02Hook() {
  return (
    <div className="bg-soft-dots relative h-full w-full overflow-hidden">
      <SlideTopBar
        eyebrow="The Problem · Ask Your Buyer"
        title="Common Challenges"
        highlight="Every Business Faces"
        num="02"
      />

      {/* Crisp 3D Loss Laptop Accent (balanced top-right under badge) */}
      <div className="pointer-events-none absolute right-[106px] top-[104px] z-0 h-[196px] w-[360px] opacity-95">
        <img
          src="/assets/slide2-loss-laptop.jpg"
          alt="Revenue leak illustration"
          className="h-full w-full object-contain object-right mix-blend-multiply"
        />
      </div>

      {/* 5 Glass Cards inspired by Slide 2 */}
      <div className="relative z-10 mx-[72px] mt-[84px] grid grid-cols-5 gap-6">
        {PAINS.map(({ q, ask, Icon, badge }) => (
          <div
            key={q}
            className="flex h-[510px] flex-col items-center justify-between rounded-[34px] border border-violet-200/70 bg-white px-7 py-10 text-center shadow-[0_22px_54px_rgba(91,33,182,0.1)]"
          >
            <div className="relative flex h-[120px] w-[132px] items-center justify-center rounded-[30px] bg-gradient-to-br from-violet-100 to-purple-50">
              <Icon className="h-16 w-16 text-[#6D28D9]" strokeWidth={1.9} />
              {badge === "x" ? (
                <span className="absolute -bottom-2 -right-2 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-rose-500 to-red-600 text-white shadow-lg">
                  <X className="h-6 w-6" strokeWidth={3.5} />
                </span>
              ) : (
                <span className="absolute -bottom-2 -right-2 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-amber-400 text-black shadow-lg">
                  <AlertTriangle className="h-6 w-6" strokeWidth={2.6} />
                </span>
              )}
            </div>

            <div>
              <h3 className="text-[28px] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#090B2E]">
                {q}
              </h3>
              <p className="mt-4 text-[18px] font-medium leading-[1.4] text-slate-500">
                “{ask}”
              </p>
            </div>

            <div className="h-[6px] w-20 rounded-full bg-gradient-to-r from-[#5B21B6] to-[#A78BFA]" />
          </div>
        ))}
      </div>

      {/* Bottom Result Bar */}
      <div
        className="absolute bottom-[56px] left-[72px] right-[72px] flex h-[132px] items-center rounded-full px-16 text-white shadow-[0_24px_60px_rgba(76,29,149,0.42)]"
        style={{ background: "linear-gradient(90deg, #6D28D9 0%, #4C1D95 45%, #1E1348 100%)" }}
      >
        <div className="w-[340px] text-[46px] font-extrabold tracking-tight">
          The Result?
        </div>
        <div className="h-16 w-px bg-white/25" />
        <div className="flex flex-1 items-center justify-around">
          {[
            { label: "Revenue Loss", Icon: Coins, extra: true },
            { label: "Higher Costs", Icon: Clock, extra: false },
            { label: "Slower Growth", Icon: TrendingDown, extra: false },
          ].map(({ label, Icon, extra }, i) => (
            <React.Fragment key={label}>
              {i > 0 && <div className="h-16 w-px bg-white/25" />}
              <div className="flex items-center gap-4">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-white/12">
                  <Icon className="h-9 w-9 text-white" />
                  {extra && (
                    <ArrowDown className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-rose-500 p-0.5 text-white" />
                  )}
                </div>
                <span className="text-[32px] font-bold">{label}</span>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
