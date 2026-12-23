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
  ChevronRight,
} from "lucide-react";
import { BrandHeader } from "@/components/ui/BrandHeader";

const INDUSTRIES = [
  { label: "Education\n& EdTech", Icon: GraduationCap },
  { label: "E-commerce\n& Retail", Icon: ShoppingCart },
  { label: "Real Estate\n& Property", Icon: Home },
  { label: "Healthcare\n& Clinics", Icon: BriefcaseMedical },
  { label: "Travel &\nHospitality", Icon: Plane },
  { label: "Automotive\n& Services", Icon: Car },
  { label: "B2B &\nManufacturing", Icon: Factory },
  { label: "Agencies &\nEnterprises", Icon: Building2 },
];

export default function Slide1() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#ffffff]">
      {/* Background ambient waves */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 86% 18%, rgba(221, 214, 254, 0.72) 0%, rgba(245, 243, 255, 0.35) 38%, rgba(255,255,255,0) 68%), radial-gradient(circle at 12% 88%, rgba(237, 233, 254, 0.55) 0%, rgba(255,255,255,0) 50%)",
        }}
      />
      <svg
        viewBox="0 0 1920 1080"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="s1Wave" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#DDD6FE" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#C4B5FD" stopOpacity="0.22" />
          </linearGradient>
        </defs>
        <path
          d="M0 780 Q 480 680 960 760 T 1920 690 L 1920 1080 L 0 1080 Z"
          fill="url(#s1Wave)"
        />
        <path
          d="M1280 0 Q 1120 320 1340 620 L 1920 740 L 1920 0 Z"
          fill="#EDE9FE"
          fillOpacity="0.45"
        />
      </svg>

      {/* Top Brand Header */}
      <div className="relative z-10 px-[86px] pt-[58px]">
        <BrandHeader />
      </div>

      {/* Main Hero Left Copy */}
      <div className="relative z-20 px-[86px] pt-[128px] max-w-[980px]">
        <h1 className="text-[106px] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#090B2E]">
          10x Growth ka
        </h1>

        <div className="relative mt-2 flex items-center gap-6">
          <span
            className="text-[118px] font-extrabold italic leading-[1.02] tracking-[-0.04em] pr-4"
            style={{
              background: "linear-gradient(90deg, #5B21B6 0%, #7C3AED 55%, #A855F7 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            AI Engine
          </span>

          {/* Sweeping purple growth arrow */}
          <svg
            width="165"
            height="120"
            viewBox="0 0 165 120"
            fill="none"
            className="-ml-4 mt-4 shrink-0"
          >
            <defs>
              <linearGradient id="s1ArrowGrad" x1="0" y1="110" x2="155" y2="10" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#6D28D9" />
                <stop offset="100%" stopColor="#A855F7" />
              </linearGradient>
            </defs>
            <path
              d="M8 106 C 60 112, 108 78, 134 26"
              stroke="url(#s1ArrowGrad)"
              strokeWidth="22"
              strokeLinecap="round"
            />
            <path d="M104 34 L148 8 L156 56 Z" fill="#9333EA" />
          </svg>
        </div>

        <p className="mt-8 text-[40px] font-medium leading-[1.32] tracking-[-0.015em] text-[#1E2346] max-w-[820px]">
          Leads se Revenue tak – Complete AI Automation
          <br />
          for Every Business.
        </p>

        {/* Purple underline bar */}
        <div
          className="mt-9 h-[9px] w-[178px] rounded-full"
          style={{
            background: "linear-gradient(90deg, #6D28D9 0%, #A855F7 70%, rgba(168,85,247,0.12) 100%)",
          }}
        />
      </div>

      {/* Right Side Floating Business Growth 10x Glass Card (editable!) */}
      <div className="slide-glass-card absolute right-[68px] top-[156px] z-10 h-[438px] w-[520px] rounded-[36px] px-10 py-9 backdrop-blur-md">
        <div className="text-[36px] font-bold tracking-[-0.02em] text-[#0B0D2C]">
          Business Growth
        </div>
        <div className="mt-2 flex items-center gap-3">
          <svg width="56" height="68" viewBox="0 0 56 68" fill="none">
            <path
              d="M28 60V12M28 12L10 30M28 12L46 30"
              stroke="#10B93E"
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-[96px] font-extrabold leading-none tracking-[-0.04em] text-[#0EA539]">
            10x
          </span>
        </div>

        {/* Editable growth chart bars + curved arrow */}
        <div className="relative mt-6 flex h-[196px] items-end justify-between px-1">
          <svg
            viewBox="0 0 440 180"
            className="pointer-events-none absolute -top-10 left-0 h-[190px] w-full z-10"
            fill="none"
          >
            <path
              d="M12 162 C 130 156, 265 112, 412 20"
              stroke="#16C64F"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path d="M362 20 L424 10 L404 72 Z" fill="#16C64F" />
          </svg>
          {[18, 28, 46, 76, 120, 168].map((h, i) => (
            <div
              key={i}
              style={{
                height: h,
                background: "linear-gradient(180deg, #6366F1 0%, #8B5CF6 100%)",
                opacity: 0.72 + i * 0.05,
              }}
              className="w-[46px] rounded-t-[10px] rounded-b-[4px]"
            />
          ))}
        </div>
      </div>

      {/* Center-Right 3D AI Robot Artwork */}
      <div className="pointer-events-none absolute right-[250px] bottom-[198px] z-20 h-[620px] w-[720px] flex items-end justify-center">
        <img
          src="/assets/slide1-robot.jpg"
          alt="LeadPulse 3D AI Robot Assistant"
          className="h-full w-full object-contain mix-blend-multiply drop-shadow-[0_24px_38px_rgba(76,29,149,0.22)]"
        />
      </div>

      {/* Bottom Industries Bar */}
      <div className="absolute bottom-[52px] left-[66px] right-[66px] z-30 flex h-[160px] items-stretch overflow-hidden rounded-[44px] bg-white/95 shadow-[0_18px_46px_rgba(91,33,182,0.14)] border border-purple-100">
        {/* Left Purple Arrow Pill */}
        <div
          className="relative flex w-[340px] shrink-0 items-center justify-between pl-10 pr-8 text-white"
          style={{
            background: "linear-gradient(135deg, #9333EA 0%, #6D28D9 65%, #5B21B6 100%)",
            clipPath: "polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%)",
          }}
        >
          <div className="text-[31px] font-bold leading-[1.18] tracking-[-0.015em]">
            Works for
            <br />
            All Industries
          </div>
          <ChevronRight className="h-9 w-9 text-white/95 mr-4" strokeWidth={2.6} />
        </div>

        {/* 8 Industry Columns */}
        <div className="flex flex-1 items-center justify-between px-4">
          {INDUSTRIES.map(({ label, Icon }, idx) => (
            <div
              key={label}
              className={`flex flex-1 flex-col items-center justify-center gap-2.5 px-2 text-center ${
                idx < INDUSTRIES.length - 1 ? "border-r border-slate-200/90" : ""
              }`}
            >
              <Icon className="h-12 w-12 text-[#111827]" strokeWidth={1.7} />
              <span className="whitespace-pre-line text-[18px] font-semibold leading-[1.2] text-[#0F172A]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
