"use client";

import React from "react";
import { SlideFrame } from "@/components/v3/DeckChrome";
import { useDeckLang } from "@/components/v3/LanguageContext";

const DIAGNOSTICS = [
  {
    num: "01",
    heading: "Unattributed Ad Spend",
    question: "Kaunsa video ₹19,787 la raha hai vs ₹4,945 jala raha hai?",
    impact: "20–35% Wasted",
  },
  {
    num: "02",
    heading: "3:00 AM Payment Drop-offs",
    question: "Raat 3 baje UPI fail hua — kaun call karke recover karta hai?",
    impact: "₹55k–₹4L+ Leak",
  },
  {
    num: "03",
    heading: "Silent Form Abandonment",
    question: "Jo form bharkar bina pay kiye nikal jaate hain — wo kahan gaye?",
    impact: "Hidden Drop-off",
  },
  {
    num: "04",
    heading: "10 Tools, Zero Single View",
    question: "Meta, Razorpay, WATI, CRM, Excel — asli profit kahan dekhein?",
    impact: "Hours Lost Daily",
  },
  {
    num: "05",
    heading: "Slow Loss Investigation",
    question: "Subah loss dikhe toh root cause 10 seconds mein milta hai?",
    impact: "Delayed Action",
  },
];

export default function V3Slide02() {
  const { t } = useDeckLang();
  const list = [
    { num: "01", heading: "Unattributed Ad Spend", question: t("Kaunsa video ₹19,787 la raha hai vs ₹4,945 jala raha hai?", "Which video generated ₹19,787 vs burned ₹4,945 with zero sales?"), impact: "20–35% Wasted" },
    { num: "02", heading: "3:00 AM Payment Drop-offs", question: t("Raat 3 baje UPI fail hua — kaun call karke recover karta hai?", "When a UPI payment fails at 3:00 AM, who recovers it before morning?"), impact: "₹6L+ Leak" },
    { num: "03", heading: "Silent Form Abandonment", question: t("Jo form bharkar bina pay kiye nikal jaate hain — wo kahan gaye?", "Where do visitors go when they submit the form and exit without paying?"), impact: "Hidden Drop-off" },
    { num: "04", heading: "10 Tools, Zero Single View", question: t("Meta, Razorpay, WATI, CRM, Excel — asli profit kahan dekhein?", "Meta, Razorpay, WATI, CRM, Excel — where do you check true profit?"), impact: "Hours Lost Daily" },
    { num: "05", heading: "Slow Loss Investigation", question: t("Subah loss dikhe toh root cause 10 seconds mein milta hai?", "When a dip appears, can you pinpoint the exact root cause in seconds?"), impact: "Delayed Action" },
  ];
  return (
    <SlideFrame
      section="The Core Bottleneck"
      title={t("Founder knowledge is not company execution", "Founder knowledge is not company execution")}
      subtitle={t(
        "Har mahine 25–35% revenue chupchap leak hota hai — yeh 5 sawaal puchiye, buyer khud samajh jayega.",
        "25–35% of monthly revenue slips through silent gaps — ask these five questions before pitching."
      )}
      num="02"
    >
      <div className="grid h-[700px] grid-cols-[0.82fr_1.18fr] gap-10">
        {/* Left Emotional Visual (Less text, strong image!) */}
        <div className="relative overflow-hidden rounded-3xl border border-[#e5e7eb] bg-[#0d0e12]">
          <img
            src="/assets/slide4-before-man.jpg"
            alt="Stressed founder reviewing losses"
            className="h-full w-full object-cover object-top"
          />
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(180deg, rgba(10,11,15,0.12) 0%, rgba(10,11,15,0.88) 100%)",
            }}
          />
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <div className="text-[14px] font-semibold uppercase tracking-[0.1em] text-[#fca5a5]">
              Daily Reality
            </div>
            <h2 className="mt-2 text-[34px] font-semibold leading-[1.15] tracking-[-0.025em]">
              Revenue loss, higher ad cost, slower growth.
            </h2>
          </div>
        </div>

        {/* Right Clean Big Diagnostic List */}
        <div className="flex flex-col justify-between divide-y divide-[#e5e7eb] border-y border-[#e5e7eb]">
          {list.map((d) => (
            <div key={d.num} className="grid grid-cols-[54px_1fr_170px] items-center gap-6 py-5">
              <span className="text-[20px] font-semibold text-[#5b21b6] tabular-nums">
                {d.num}
              </span>
              <div>
                <h3 className="text-[24px] font-semibold tracking-[-0.02em] text-[#0a0b0f]">
                  {d.heading}
                </h3>
                <p className="mt-1 text-[19px] text-[#525866]">
                  “{d.question}”
                </p>
              </div>
              <div className="text-right">
                <span className="inline-block rounded-lg border border-[#fecaca] bg-[#fef2f2] px-3.5 py-1.5 text-[14px] font-semibold text-[#b91c1c]">
                  {d.impact}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}
