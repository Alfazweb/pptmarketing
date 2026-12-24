"use client";

import React from "react";
import {
  Globe,
  Cpu,
  PhoneCall,
  Users,
  FileText,
  BarChart3,
  Bot,
  Megaphone,
  CheckCircle2,
} from "lucide-react";
import { SlideFrame } from "@/components/v3/DeckChrome";
import {
  GmailLogo,
  MetaLogo,
  RazorpayLogo,
  SheetsLogo,
  WhatsAppLogo,
  ZoomLogo,
} from "@/components/v3/BrandSvgs";
import { useDeckLang } from "@/components/v3/LanguageContext";

function MapNode({
  x,
  y,
  w = 216,
  h = 74,
  label,
  sub,
  icon,
  tone = "default",
  dot = "ok",
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  label: string;
  sub: string;
  icon: React.ReactNode;
  tone?: "default" | "core" | "green" | "amber" | "violet" | "blue";
  dot?: "ok" | "warn" | "none";
}) {
  const tones = {
    default: "border-white/[0.14] bg-[#12151c]",
    core: "border-[#8b5cf6] bg-[#1b1630] shadow-[0_0_0_1px_rgba(139,92,246,0.45),0_18px_40px_rgba(0,0,0,0.6)]",
    green: "border-emerald-500/45 bg-[#0f1f1a]",
    amber: "border-amber-500/45 bg-[#1f1a10]",
    violet: "border-violet-400/45 bg-[#18132a]",
    blue: "border-sky-400/45 bg-[#0f1a28]",
  };

  return (
    <div
      style={{ left: x, top: y, width: w, height: h }}
      className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-xl border px-3.5 shadow-[0_12px_28px_rgba(0,0,0,0.45)] ${tones[tone]}`}
    >
      {dot !== "none" && (
        <span
          className={`absolute -right-1.5 -top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[#090a0e] ${
            dot === "ok" ? "bg-[#10b981]" : "bg-[#f59e0b]"
          }`}
        />
      )}
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.05]">
        {icon}
      </div>
      <div className="min-w-0 leading-tight">
        <div className="whitespace-nowrap text-[15px] font-semibold text-white">
          {label}
        </div>
        <div className="mt-0.5 whitespace-nowrap text-[12px] font-medium text-white/58">
          {sub}
        </div>
      </div>
    </div>
  );
}

/**
 * FULL-SCALE ENTERPRISE AUTOMATION TREE MAP
 * Includes: Meta, Razorpay, Landing Funnel, LeadPulse Core, 3 Separate WhatsApps (WATI / AI WA / Owner WA),
 * AI Voice Dialer, Zoom Webinar Auto-Join, AI Exhausted -> Human Sales + Google Sheets, Gmail + PDF!
 */
export default function V3Slide04() {
  const { t } = useDeckLang();
  return (
    <SlideFrame
      section="How It All Connects · Live Closed Loop"
      title="Every channel your business runs — wired into one brain"
      subtitle="Meta, Google, Shopify, Razorpay, 3 WhatsApps, AI Voice, Zoom & Google Sheets — every outcome updates LeadPulse live."
      num="05"
      dark
    >
      <div className="relative h-[748px] w-full">
        {/* Subtle Column / Layer Captions */}
        <div className="absolute left-[118px] top-[0px] -translate-x-1/2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40">
          01 · Universal Sources (8+)
        </div>
        <div className="absolute left-[428px] top-[0px] -translate-x-1/2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#c4b5fd]">
          02 · Core Brain
        </div>
        <div className="absolute left-[790px] top-[0px] -translate-x-1/2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40">
          03 · Automation Branches (4 Paths)
        </div>
        <div className="absolute left-[1210px] top-[0px] -translate-x-1/2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/40">
          04 · Smart Actions
        </div>
        <div className="absolute left-[1598px] top-[0px] -translate-x-1/2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#34d399]">
          05 · Final Outcomes
        </div>

        {/* Flowing Animated Bezier Tree Cables */}
        <svg viewBox="0 0 1760 748" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
          {/* 8 Universal Inputs -> LeadPulse Core */}
          {[
            { d: "M 226 62 C 295 62, 295 368, 320 368", c: "#3b82f6" },
            { d: "M 226 149 C 295 149, 295 368, 320 368", c: "#f59e0b" },
            { d: "M 226 236 C 295 236, 295 368, 320 368", c: "#8b5cf6" },
            { d: "M 226 323 C 290 323, 290 368, 320 368", c: "#38bdf8" },
            { d: "M 226 410 C 290 410, 290 368, 320 368", c: "#22c55e" },
            { d: "M 226 497 C 295 497, 295 368, 320 368", c: "#10b981" },
            { d: "M 226 584 C 295 584, 295 368, 320 368", c: "#a78bfa" },
            { d: "M 226 671 C 295 671, 295 368, 320 368", c: "#34d399" },
          ].map(({ d, c }, i) => (
            <React.Fragment key={`in-${i}`}>
              <path d={d} stroke="rgba(255,255,255,0.12)" strokeWidth="2" />
              <path d={d} stroke={c} strokeWidth="2" className="wire-signal" />
            </React.Fragment>
          ))}

          {/* Core -> 4 Primary Branches */}
          {[
            { d: "M 536 330 C 610 330, 610 92, 672 92", c: "#10b981" },   // Paid
            { d: "M 536 355 C 610 355, 610 246, 672 246", c: "#f59e0b" }, // AI Voice
            { d: "M 536 380 C 610 380, 610 470, 672 470", c: "#38bdf8" }, // WATI + Zoom
            { d: "M 536 405 C 610 405, 610 656, 672 656", c: "#a78bfa" }, // Owner Briefing
          ].map(({ d, c }, i) => (
            <React.Fragment key={`br-${i}`}>
              <path d={d} stroke="rgba(255,255,255,0.12)" strokeWidth="2.4" />
              <path d={d} stroke={c} strokeWidth="2.4" className="wire-signal-fast" />
            </React.Fragment>
          ))}

          {/* Branch 1: Direct Paid -> 31-Col CRM */}
          <path d="M 908 92 L 1472 92" stroke="#10b981" strokeWidth="2.2" className="wire-signal" />

          {/* Branch 2: AI Voice -> WA AI Chat / Human Sales -> Google Sheets */}
          <path d="M 908 232 C 990 232, 990 198, 1084 198" stroke="#10b981" strokeWidth="2.2" className="wire-signal-fast" />
          <path d="M 908 262 C 990 262, 990 314, 1084 314" stroke="#f59e0b" strokeWidth="2.2" className="wire-signal-fast" />
          <path d="M 1336 198 C 1410 198, 1410 198, 1472 198" stroke="#10b981" strokeWidth="2.2" className="wire-signal" />
          {/* AI exhausted -> Sales Team -> Google Sheets */}
          <path d="M 1336 314 L 1472 314" stroke="#f59e0b" strokeWidth="2.2" className="wire-signal-fast" />

          {/* Branch 3: WATI Marketing & Zoom Webinar */}
          <path d="M 908 456 C 990 456, 990 434, 1084 434" stroke="#22c55e" strokeWidth="2.2" className="wire-signal" />
          <path d="M 908 486 C 990 486, 990 546, 1084 546" stroke="#38bdf8" strokeWidth="2.2" className="wire-signal" />
          <path d="M 1336 434 C 1410 434, 1410 434, 1472 434" stroke="#22c55e" strokeWidth="2.2" className="wire-signal" />
          <path d="M 1336 546 C 1410 546, 1410 546, 1472 546" stroke="#38bdf8" strokeWidth="2.2" className="wire-signal" />

          {/* Branch 4: Gmail/PDF -> Owner WA Assistant */}
          <path d="M 908 656 L 1084 656" stroke="#a78bfa" strokeWidth="2.2" className="wire-signal" />
          <path d="M 1336 656 L 1472 656" stroke="#10b981" strokeWidth="2.2" className="wire-signal" />

          {/* CLOSED-LOOP FEEDBACK BUS: All Final Outcomes -> Return Back into LeadPulse Brain */}
          {[92, 198, 314, 434, 546, 656].map((yPos) => (
            <path
              key={`fb-tap-${yPos}`}
              d={`M 1724 ${yPos} L 1746 ${yPos}`}
              stroke="#34d399"
              strokeWidth="2"
              strokeOpacity="0.65"
            />
          ))}
          <path
            d="M 1746 92 L 1746 710 Q 1746 728 1728 728 L 446 728 Q 428 728 428 710 L 428 428"
            stroke="rgba(52,211,153,0.18)"
            strokeWidth="3"
          />
          <path
            d="M 1746 92 L 1746 710 Q 1746 728 1728 728 L 446 728 Q 428 728 428 710 L 428 428"
            stroke="#34d399"
            strokeWidth="2.6"
            strokeLinecap="round"
            className="wire-signal-fast"
          />
          {/* Arrowhead pointing UP into LeadPulse Brain */}
          <path d="M 420 440 L 428 424 L 436 440" stroke="#34d399" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        {/* Closed-Loop Return Badge on Bottom Feedback Wire */}
        <div className="pointer-events-none absolute left-[1080px] top-[714px] -translate-x-1/2 rounded-full border border-emerald-500/45 bg-[#0b1f19] px-4 py-1 text-[11.5px] font-semibold tracking-[0.04em] text-[#34d399] shadow-lg">
          ↻ Real-Time Feedback Loop — Every status, payout, call &amp; sheet update syncs back to LeadPulse Brain
        </div>

        {/* Sub-branch micro labels */}
        <span className="absolute left-[968px] top-[174px] rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
          AI OK
        </span>
        <span className="absolute left-[958px] top-[319px] rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
          AI EXHAUSTED
        </span>

        {/* COL 1: 8 UNIVERSAL DATA SOURCES (Fits Any Company Worldwide!) */}
        <MapNode x={118} y={62} h={64} label="Meta Ads API" sub="FB & IG Campaigns" icon={<MetaLogo size={24} />} />
        <MapNode x={118} y={149} h={64} label="Google & YT Ads" sub="Search & Video" icon={<Globe className="h-5 w-5 text-[#fbbf24]" />} />
        <MapNode x={118} y={236} h={64} label="LinkedIn / Ads" sub="B2B Lead Forms" icon={<Users className="h-5 w-5 text-[#a78bfa]" />} />
        <MapNode x={118} y={323} h={64} label="Website & Funnels" sub="Forms + UTM" icon={<Globe className="h-5 w-5 text-[#38bdf8]" />} />
        <MapNode x={118} y={410} h={64} label="Shopify / Woo" sub="Store Orders" icon={<CheckCircle2 className="h-5 w-5 text-[#22c55e]" />} />
        <MapNode x={118} y={497} h={64} label="Razorpay / Stripe" sub="Cashfree & UPI" icon={<RazorpayLogo size={22} />} />
        <MapNode x={118} y={584} h={64} label="Inbound Calls" sub="IVR & Direct CRM" icon={<PhoneCall className="h-5 w-5 text-[#c4b5fd]" />} />
        <MapNode x={118} y={671} h={64} tone="core" label="Any Custom API" sub="Tally · SAP · Webhook" icon={<Cpu className="h-5 w-5 text-[#34d399]" />} />

        {/* COL 2: CENTRAL BRAIN */}
        <MapNode
          x={428}
          y={368}
          w={216}
          h={106}
          tone="core"
          label="LeadPulse Brain"
          sub="Live Routing Engine"
          icon={<Cpu className="h-6 w-6 text-[#c4b5fd]" />}
        />

        {/* COL 3: 4 MAIN BRANCHES */}
        <MapNode x={790} y={92} w={236} tone="green" label="Direct Paid" sub="GST & Net Verified" icon={<CheckCircle2 className="h-5 w-5 text-[#34d399]" />} />
        <MapNode x={790} y={246} w={236} tone="amber" dot="warn" label="AI Voice Dialer" sub="3 AM Recovery Call" icon={<PhoneCall className="h-5 w-5 text-[#fbbf24]" />} />
        <MapNode x={790} y={470} w={236} tone="blue" label="WATI + Webinar" sub="Templates & Zoom" icon={<Megaphone className="h-5 w-5 text-[#38bdf8]" />} />
        <MapNode x={790} y={656} w={236} tone="violet" label="Daily Briefing" sub="9 AM Auto Report" icon={<FileText className="h-5 w-5 text-[#c4b5fd]" />} />

        {/* COL 4: SMART ACTIONS (3 DISTINCT WHATSAPPS + ZOOM + HUMAN SALES!) */}
        <MapNode
          x={1210}
          y={198}
          w={252}
          tone="green"
          label="WA #1 · AI Customer"
          sub="2-Way Chat & Pay Link"
          icon={<WhatsAppLogo size={24} color="#25D366" />}
        />
        <MapNode
          x={1210}
          y={314}
          w={252}
          tone="amber"
          dot="warn"
          label="Human Sales Team"
          sub="AI Couldn't Recover"
          icon={<Users className="h-5 w-5 text-[#fbbf24]" />}
        />
        <MapNode
          x={1210}
          y={434}
          w={252}
          tone="green"
          label="WA #2 · WATI API"
          sub="Marketing Templates"
          icon={<WhatsAppLogo size={24} color="#10b981" />}
        />
        <MapNode
          x={1210}
          y={546}
          w={252}
          tone="blue"
          label="Zoom Webinar"
          sub="Missed? Auto Re-Join"
          icon={<ZoomLogo size={26} />}
        />
        <MapNode
          x={1210}
          y={656}
          w={252}
          tone="violet"
          label="Gmail + A4 PDF"
          sub="Multi-Manager Send"
          icon={<GmailLogo size={24} />}
        />

        {/* COL 5: FINAL OUTCOMES */}
        <MapNode x={1598} y={92} w={252} tone="green" label="31-Col CRM Log" sub="True Video ROAS" icon={<BarChart3 className="h-5 w-5 text-[#34d399]" />} />
        <MapNode x={1598} y={198} w={252} tone="green" label="Recovered Paid" sub="Audio + Score Sync" icon={<RazorpayLogo size={22} />} />
        <MapNode x={1598} y={314} w={252} tone="amber" dot="warn" label="Google Sheets" sub="Auto Sync Lost Leads" icon={<SheetsLogo size={24} />} />
        <MapNode x={1598} y={434} w={252} tone="green" label="Bulk Conversions" sub="Offers & Follow-ups" icon={<WhatsAppLogo size={22} color="#16a34a" />} />
        <MapNode x={1598} y={546} w={252} tone="blue" label="Higher Show-Up" sub="Live Attendee Push" icon={<ZoomLogo size={24} />} />
        <MapNode
          x={1598}
          y={656}
          w={252}
          tone="core"
          label="WA #3 · Owner AI"
          sub={t("Ask 'Loss kyun hua?'", "Ask 'Why did rev dip?'")}
          icon={<Bot className="h-5 w-5 text-[#34d399]" />}
        />
      </div>
    </SlideFrame>
  );
}
