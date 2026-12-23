"use client";

import React from "react";
import { Clock, Moon, Video, Layers, MessageSquareWarning } from "lucide-react";
import { SlideHeader } from "@/components/deck/DeckUI";

const HOOKS = [
  {
    num: "01",
    q: "Kal kitna paisa bank mein aaya aur kitna ads pe gaya?",
    sub: "Can you answer in 10 seconds without Excel?",
    Icon: Clock,
    accent: "from-violet-500 to-purple-600",
    leak: "Slow Decisions",
  },
  {
    num: "02",
    q: "Raat ke 3 baje failed payment kaun recover karta hai?",
    sub: "Abandoned checkouts go cold before morning.",
    Icon: Moon,
    accent: "from-rose-500 to-pink-600",
    leak: "₹55k–₹4L+ Lost",
  },
  {
    num: "03",
    q: "Kaunsa Meta video ₹19k la raha hai vs ₹4.9k jala raha hai?",
    sub: "Pixel lies. Gateway-verified UTM never lies.",
    Icon: Video,
    accent: "from-amber-500 to-orange-600",
    leak: "Wasted Ad Spend",
  },
  {
    num: "04",
    q: "3 companies, 10 landing pages — sabka profit ek screen pe?",
    sub: "Switching 10 tabs kills founder focus daily.",
    Icon: Layers,
    accent: "from-blue-500 to-indigo-600",
    leak: "Scattered Data",
  },
  {
    num: "05",
    q: "Loss dikhe toh 5 managers ko call karte ho ya AI se puchte ho?",
    sub: "Manual root-cause hunting wastes hours every week.",
    Icon: MessageSquareWarning,
    accent: "from-emerald-500 to-teal-600",
    leak: "Zero Visibility",
  },
];

export default function Slide02Hook() {
  return (
    <div className="bg-grid-light relative h-full w-full overflow-hidden bg-[#F7F6FC]">
      <SlideHeader
        eyebrow="The Hook · Ask Your Buyer"
        title="5 Questions That Expose"
        highlight="Every Revenue Leak"
        subtitle="Ask these before showing a single feature — watch the room go quiet."
        dark={false}
        slideNum="02"
      />

      <div className="relative z-10 mx-[72px] mt-[54px] grid grid-cols-5 gap-6">
        {HOOKS.map(({ num, q, sub, Icon, accent, leak }) => (
          <div
            key={num}
            className="flex h-[560px] flex-col justify-between rounded-[30px] border border-violet-200/70 bg-white p-7 shadow-[0_20px_48px_rgba(76,29,149,0.09)] transition hover:-translate-y-1"
          >
            <div>
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} text-white shadow-lg`}
                >
                  <Icon className="h-8 w-8" strokeWidth={2.2} />
                </div>
                <span className="text-[42px] font-black text-slate-100">{num}</span>
              </div>

              <h3 className="mt-9 text-[30px] font-extrabold leading-[1.22] tracking-[-0.02em] text-[#0A0D2E]">
                “{q}”
              </h3>

              <p className="mt-5 text-[20px] font-medium leading-[1.4] text-slate-500">
                {sub}
              </p>
            </div>

            <div className="border-t border-slate-100 pt-5">
              <div className="text-[13px] font-bold uppercase tracking-[0.12em] text-slate-400">
                Hidden Cost
              </div>
              <div className="mt-1 text-[23px] font-extrabold text-rose-600">{leak}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom punch bar */}
      <div className="absolute bottom-[48px] left-[72px] right-[72px] flex h-[112px] items-center justify-between rounded-[28px] bg-gradient-to-r from-[#0B081F] via-[#2B1261] to-[#0B081F] px-12 text-white shadow-2xl">
        <div className="text-[30px] font-bold">
          If you answered <span className="text-rose-400 font-extrabold">“No”</span> to even 2 questions…
        </div>
        <div className="rounded-full bg-gradient-to-r from-[#7C3AED] to-[#10B981] px-8 py-3 text-[24px] font-extrabold">
          LeadPulse was built for you →
        </div>
      </div>
    </div>
  );
}
