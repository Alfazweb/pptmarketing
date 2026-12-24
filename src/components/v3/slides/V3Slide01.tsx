"use client";

import React from "react";
import {
  GraduationCap,
  ShoppingCart,
  Home,
  BriefcaseMedical,
  Plane,
  Car,
  Factory,
  Building2,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import { LPWordmark } from "@/components/v3/DeckChrome";
import { useDeckLang } from "@/components/v3/LanguageContext";

const INDUSTRIES = [
  { label: "Education", Icon: GraduationCap },
  { label: "E-Commerce", Icon: ShoppingCart },
  { label: "Real Estate", Icon: Home },
  { label: "Healthcare", Icon: BriefcaseMedical },
  { label: "Travel", Icon: Plane },
  { label: "Automotive", Icon: Car },
  { label: "B2B Mfg.", Icon: Factory },
  { label: "Agencies", Icon: Building2 },
];

export default function V3Slide01() {
  const { t } = useDeckLang();
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-white text-[#0a0b0f]">
      {/* Top Rail */}
      <header className="flex h-[82px] items-center justify-between border-b border-[#e5e7eb] px-[80px]">
        <div className="flex items-center gap-6">
          <LPWordmark />
          <span className="h-6 w-px bg-[#e5e7eb]" />
          <span className="text-[16px] font-medium text-[#525866]">
            AI Business Growth Platform
          </span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href="https://globalai.ayurrishi.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[15px] font-semibold text-[#0038FF] hover:underline"
          >
            globalai.ayurrishi.in
          </a>
          <span className="rounded-lg border border-[#e5e7eb] bg-[#f9fafb] px-3.5 py-1.5 text-[16px] font-semibold text-[#111827] tabular-nums">
            01 / 17
          </span>
        </div>
      </header>

      {/* Main Split Hero: About Us + Big Editorial Visual */}
      <div className="grid flex-1 grid-cols-[1.02fr_0.98fr] items-center gap-[72px] px-[80px]">
        <div>
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#ddd6fe] bg-[#f5f3ff] px-4 py-2 text-[15px] font-semibold text-[#5b21b6]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#059669]" />
            Global AI · 100% Encrypted &amp; RBAC Secured
          </div>

          <h1 className="text-[76px] font-semibold leading-[1.04] tracking-[-0.04em] text-[#0a0b0f]">
            {t("Growing Sales,", "Growing Sales,")}
            <br />
            {t("Tight Margins?", "Tight Margins?")}
            <br />
            <span className="text-[#5b21b6]">{t("AI Autopilot Lagao.", "Run on AI Autopilot.")}</span>
          </h1>

          <p className="mt-7 max-w-[700px] text-[28px] font-normal leading-[1.4] text-[#4b5563]">
            {t(
              "Leads se Revenue tak — Meta Ads, Razorpay, Voice AI aur WhatsApp AI ko ek hi platform mein jodkar business ko autopilot par chalaiye.",
              "From ad click to bank settlement — unify Meta Ads, Razorpay, Voice AI, and WhatsApp AI on one secure platform to put growth on autopilot."
            )}
          </p>

          <div className="mt-10 flex items-center gap-6">
            <div className="inline-flex items-center gap-3 rounded-xl bg-[#0a0b0f] px-8 py-4 text-[18px] font-semibold text-white">
              Start Presentation <ArrowRight className="h-5 w-5" />
            </div>
            <div className="text-[17px] text-[#6b7280]">
              Trusted by <span className="font-semibold text-[#0a0b0f]">45+ growing brands</span> · Zero data leak
            </div>
          </div>
        </div>

        {/* Right Hero Visual: High-Trust Real CEO Executive Portrait + Live Metric Card */}
        <div className="relative flex h-[690px] w-full items-end justify-center overflow-hidden rounded-3xl border border-[#e5e7eb] bg-[#0d0e12] shadow-[0_28px_70px_rgba(10,11,15,0.16)]">
          <img
            src="/assets/ceo-phone.jpg"
            alt="Indian CEO tracking live AI revenue on LeadPulse"
            className="h-full w-full object-cover object-top"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: "linear-gradient(180deg, rgba(10,11,15,0) 56%, rgba(10,11,15,0.82) 100%)",
            }}
          />

          {/* Floating Clean Stat Card */}
          <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/15 bg-[#0a0b0f]/92 p-6 text-white backdrop-blur-md">
            <div className="flex items-end justify-between">
              <div>
                <div className="text-[13px] font-semibold uppercase tracking-[0.1em] text-white/60">
                  Portfolio Tracked · 45+ Brands (TLS 1.3 Secured)
                </div>
                <div className="mt-1 text-[48px] font-semibold leading-none tracking-[-0.03em] text-white tabular-nums">
                  ₹4.82 Cr+
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-[#059669]/25 px-4 py-2 text-[22px] font-semibold text-[#34d399]">
                <TrendingUp className="h-5 w-5" /> 2.4x ROAS
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-6 border-t border-white/12 pt-3.5 text-[15px]">
              <div><span className="text-white/55">Leads</span> <strong className="ml-2 text-white">2.84L+</strong></div>
              <div><span className="text-white/55">Security</span> <strong className="ml-2 text-[#34d399]">RBAC + TLS</strong></div>
              <div><span className="text-white/55">3 WA + AI</span> <strong className="ml-2 text-[#c4b5fd]">24 × 7</strong></div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 8-Industry Strip — Large, Bold & Unobstructed */}
      <footer className="flex h-[126px] items-center border-t border-[#e5e7eb] bg-[#fafafa] px-[72px]">
        <div className="mr-8 flex h-[72px] shrink-0 items-center rounded-xl bg-[#5b21b6] px-6 text-[18px] font-semibold leading-tight text-white shadow-sm">
          Works for<br />All Industries
        </div>
        <div className="flex flex-1 items-center justify-between gap-2">
          {INDUSTRIES.map(({ label, Icon }, i) => (
            <div
              key={label}
              className={`flex flex-1 flex-col items-center justify-center gap-2 py-2 ${
                i < INDUSTRIES.length - 1 ? "border-r border-[#e5e7eb]" : ""
              }`}
            >
              <Icon className="h-7 w-7 text-[#5b21b6]" strokeWidth={1.9} />
              <span className="text-[18px] font-semibold text-[#111827]">{label}</span>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}
