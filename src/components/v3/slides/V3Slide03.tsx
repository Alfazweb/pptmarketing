"use client";

import React from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { SlideFrame } from "@/components/v3/DeckChrome";
import { useDeckLang } from "@/components/v3/LanguageContext";

export default function V3Slide03() {
  const { t } = useDeckLang();
  const beforeItems = [
    t("Meta, Razorpay, WATI, CRM & Excel sab alag-alag kholna padta hai", "Meta, Razorpay, WATI, CRM & Excel must be checked separately"),
    t("Raat 3 baje failed payment aur form drop subah tak cold ho jaate hain", "3:00 AM failed payments and form drops go cold before morning"),
    t("Kaunsa video paisa la raha hai ya jala raha hai — zero clarity", "Zero clarity on which ad video drives profit vs wastes spend"),
    t("Roz loss dhoondhne mein ghanto lagte hain, manual team chasing", "Hours wasted every morning chasing managers for loss root causes"),
  ];
  const afterItems = [
    t("Gross Revenue, Net Payout, Ad Spend & True ROAS ek hi screen par", "Gross Revenue, Net Payout, Ad Spend & True ROAS on one screen"),
    t("3:00 AM AI Voice call + WhatsApp AI instant recovery & link", "3:00 AM AI Voice call + WhatsApp AI instant recovery & checkout link"),
    t("UTM se exact winning video creative aur bank settlement match", "UTM links every winning video creative directly to bank payouts"),
    t("Subah 9 baje WhatsApp + PDF briefing — seedha AI se pucho 'Loss kyun?'", "Daily 9:00 AM WhatsApp + PDF briefing with instant AI root-cause chat"),
  ];
  return (
    <SlideFrame
      section="Your Two Futures"
      title={t("Same business. Two completely different days.", "Same business. Two completely different days.")}
      subtitle={t(
        "Ek taraf 60+ hrs/week ki daily firefighting — doosri taraf 24×7 calm, predictable, automated profit.",
        "60+ hours a week firefighting scattered tools — or calm, predictable profit running 24×7."
      )}
      num="03"
    >
      <div className="relative grid h-[712px] grid-cols-2 gap-12">
        {/* Center Transition Arrow */}
        <div className="pointer-events-none absolute left-1/2 top-[170px] z-30 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-[#5b21b6] text-white shadow-2xl">
          <ArrowRight className="h-7 w-7" strokeWidth={2.6} />
        </div>

        {/* BEFORE CARD — Stressed Founder + Laptop */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-[#0d0e12] text-white shadow-xl">
          <div className="relative h-[372px] w-full overflow-hidden">
            <img
              src="/assets/slide4-before-man.jpg"
              alt="Stressed business owner at laptop before LeadPulse"
              className="h-full w-full object-cover object-[center_45%]"
            />
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(180deg, rgba(13,14,18,0.06) 45%, #0d0e12 100%)",
              }}
            />
            <span className="absolute left-6 top-6 rounded-lg bg-[#dc2626] px-3.5 py-1.5 text-[13px] font-bold uppercase tracking-[0.08em] text-white shadow-lg">
              Before LeadPulse
            </span>
            <span className="absolute right-6 top-6 rounded-lg border border-white/20 bg-black/65 px-3.5 py-1.5 text-[13px] font-semibold text-[#fca5a5] backdrop-blur-md">
              High Stress · Revenue Leak
            </span>
            <h2 className="absolute bottom-4 left-7 text-[30px] font-semibold tracking-[-0.025em]">
              Scattered tools, reactive decisions
            </h2>
          </div>

          <div className="flex flex-1 flex-col justify-between p-7 pt-3">
            <ul className="space-y-3.5">
              {beforeItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[18px] leading-[1.35] text-white/85">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-[#f87171]" strokeWidth={2.4} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4 text-[13px] font-medium text-white/55">
              {["Meta Ads", "Google Ads", "Razorpay", "Cashfree", "Zoho CRM", "WATI", "Sheets", "Pabbly"].map((t) => (
                <span key={t} className="rounded border border-white/15 px-2.5 py-1">{t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* AFTER CARD — Happy Founder + Laptop */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-[#d1d5db] bg-[#fafafa] text-[#0a0b0f] shadow-xl">
          <div className="relative h-[372px] w-full overflow-hidden">
            <img
              src="/assets/slide4-after-man.jpg"
              alt="Happy relaxed business owner at laptop after LeadPulse"
              className="h-full w-full object-cover object-[center_64%]"
            />
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(180deg, rgba(250,250,250,0.02) 48%, #fafafa 100%)",
              }}
            />
            <span className="absolute left-6 top-6 rounded-lg bg-[#059669] px-3.5 py-1.5 text-[13px] font-bold uppercase tracking-[0.08em] text-white shadow-lg">
              After LeadPulse
            </span>
            <span className="absolute right-6 top-6 rounded-lg border border-emerald-200 bg-white/90 px-3.5 py-1.5 text-[13px] font-semibold text-[#059669] backdrop-blur-md">
              2.4x ROAS · 24×7 AI
            </span>
            <h2 className="absolute bottom-4 left-7 text-[30px] font-semibold tracking-[-0.025em] text-[#0a0b0f]">
              One AI OS, calm automated growth
            </h2>
          </div>

          <div className="flex flex-1 flex-col justify-between p-7 pt-3">
            <ul className="space-y-3.5">
              {afterItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[18px] leading-[1.35] text-[#1f2937]">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" strokeWidth={2.6} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-3 gap-4 border-t border-[#e5e7eb] pt-4">
              <div>
                <div className="text-[12px] font-medium text-[#6b7280]">Tools Unified</div>
                <div className="text-[24px] font-semibold text-[#0a0b0f]">8 → 1</div>
              </div>
              <div>
                <div className="text-[12px] font-medium text-[#6b7280]">AI Recovery</div>
                <div className="text-[24px] font-semibold text-[#059669]">24 × 7</div>
              </div>
              <div>
                <div className="text-[12px] font-medium text-[#6b7280]">Report Time</div>
                <div className="text-[24px] font-semibold text-[#5b21b6]">0 sec</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
