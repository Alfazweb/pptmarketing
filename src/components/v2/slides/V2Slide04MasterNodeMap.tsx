"use client";

import React from "react";
import {
  Video,
  Globe,
  CreditCard,
  Wrench,
  BrainCircuit,
  PhoneCall,
  MessageCircle,
  GitBranch,
  Database,
  BarChart3,
  FileText,
  Zap,
  ShieldAlert,
} from "lucide-react";
import { SlideTopBar, WorkflowNode } from "@/components/v2/BrandMarks";

/**
 * n8n-STYLE 3-TIER LIVE AUTOMATION BLUEPRINT (Zero screenshots, pure glowing animated node graph!)
 */
export default function V2Slide04MasterNodeMap() {
  return (
    <div className="bg-n8n-dots relative h-full w-full overflow-hidden text-white">
      <SlideTopBar
        eyebrow="Live n8n-Style System Blueprint"
        title="Complete LeadPulse"
        highlight="Automation Architecture"
        dark
        num="04"
      />

      {/* Row Labels */}
      <div className="pointer-events-none absolute left-[72px] top-[186px] z-10 text-[18px] font-bold text-white/55">
        V1: Multi-Channel Ingestion &amp; UTM Capture
      </div>
      <div className="pointer-events-none absolute left-[72px] top-[446px] z-10 text-[18px] font-bold text-white/55">
        V2: 24×7 Autonomous AI Recovery &amp; Objection Loop
      </div>
      <div className="pointer-events-none absolute left-[72px] top-[708px] z-10 text-[18px] font-bold text-white/55">
        V3: Unified Aggregation &amp; Executive Intelligence
      </div>

      {/* Animated Bezier Cables Canvas */}
      <svg viewBox="0 0 1920 1080" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
        {/* V1 Cables */}
        {[
          { d: "M 230 300 C 310 300, 310 300, 410 300", c: "#60A5FA" },
          { d: "M 510 300 C 590 300, 590 300, 680 300", c: "#A78BFA" },
          { d: "M 780 300 C 870 300, 870 300, 960 300", c: "#34D399" },
          { d: "M 1060 300 C 1150 300, 1150 300, 1250 300", c: "#34D399" },
          { d: "M 1350 300 C 1450 300, 1450 300, 1560 300", c: "#FBBF24" },
          // V1 drop error branch down to V2
          { d: "M 1010 350 C 1010 420, 190 420, 190 510", c: "#F472B6" },
        ].map(({ d, c }, i) => (
          <React.Fragment key={`v1-${i}`}>
            <path d={d} stroke="rgba(255,255,255,0.16)" strokeWidth="3.5" />
            <path d={d} stroke={c} strokeWidth="3.5" strokeLinecap="round" className="cable-flow" />
          </React.Fragment>
        ))}

        {/* V2 Cables */}
        {[
          { d: "M 240 562 L 420 562", c: "#F472B6" },
          { d: "M 520 562 C 620 562, 620 562, 700 562", c: "#A78BFA" },
          // Split YES / NO
          { d: "M 800 545 C 880 545, 880 505, 970 505", c: "#34D399" },
          { d: "M 800 580 C 880 580, 880 620, 970 620", c: "#F59E0B" },
          // Merge into AI Recovery Complete
          { d: "M 1070 505 C 1160 505, 1160 562, 1250 562", c: "#34D399" },
          { d: "M 1070 620 C 1160 620, 1160 562, 1250 562", c: "#34D399" },
          { d: "M 1350 562 L 1560 562", c: "#34D399" },
          // Connect V2 into V3 aggregation
          { d: "M 1610 612 C 1610 680, 190 680, 190 790", c: "#60A5FA" },
        ].map(({ d, c }, i) => (
          <React.Fragment key={`v2-${i}`}>
            <path d={d} stroke="rgba(255,255,255,0.16)" strokeWidth="3.5" />
            <path d={d} stroke={c} strokeWidth="3.5" strokeLinecap="round" className="cable-flow-fast" />
          </React.Fragment>
        ))}

        {/* V3 Cables */}
        {[
          { d: "M 240 845 L 440 845", c: "#60A5FA" },
          { d: "M 540 845 L 740 845", c: "#A78BFA" },
          { d: "M 840 845 L 1040 845", c: "#34D399" },
          { d: "M 1140 845 L 1340 845", c: "#FBBF24" },
          { d: "M 1440 845 L 1610 845", c: "#22D3EE" },
        ].map(({ d, c }, i) => (
          <React.Fragment key={`v3-${i}`}>
            <path d={d} stroke="rgba(255,255,255,0.18)" strokeWidth="4" />
            <path d={d} stroke={c} strokeWidth="4" strokeLinecap="round" className="cable-flow" />
          </React.Fragment>
        ))}
      </svg>

      {/* V1 Nodes */}
      <WorkflowNode
        x={190}
        y={300}
        label="Meta Ads API"
        sub="10+ Accounts"
        badgeText="BULK"
        accent="#60A5FA"
        icon={<Video className="h-11 w-11 text-blue-400" />}
      />
      <WorkflowNode
        x={460}
        y={300}
        label="Landing Pages"
        sub="UTM Capture"
        icon={<Globe className="h-11 w-11 text-violet-400" />}
      />
      <WorkflowNode
        x={730}
        y={300}
        label="Razorpay"
        sub="Notes + GST"
        icon={<CreditCard className="h-11 w-11 text-emerald-400" />}
      />
      <WorkflowNode
        x={1010}
        y={300}
        label="Data Sanitize"
        sub="Dedupe + Match"
        icon={<Wrench className="h-11 w-11 text-sky-400" />}
      />
      <WorkflowNode
        x={1300}
        y={300}
        label="LeadPulse Brain"
        sub="PostgreSQL"
        highlight
        accent="#8B5CF6"
        icon={<BrainCircuit className="h-12 w-12 text-violet-300" />}
      />
      <WorkflowNode
        x={1610}
        y={300}
        label="Paid Synced"
        sub="₹4.02L Live"
        accent="#34D399"
        icon={<Zap className="h-11 w-11 text-amber-300" />}
      />

      {/* V2 Nodes */}
      <WorkflowNode
        x={190}
        y={562}
        label="Drop / Failed"
        sub="3 AM Trigger"
        status="warn"
        accent="#F59E0B"
        icon={<ShieldAlert className="h-11 w-11 text-amber-400" />}
      />
      <WorkflowNode
        x={470}
        y={562}
        label="AI Voice Call"
        sub="Instant Dial"
        highlight
        accent="#EC4899"
        icon={<PhoneCall className="h-11 w-11 text-pink-400" />}
      />
      <WorkflowNode
        x={750}
        y={562}
        label="Condition"
        sub="YES / NO"
        icon={<GitBranch className="h-11 w-11 text-violet-300" />}
      />
      <WorkflowNode
        x={1020}
        y={505}
        size={80}
        label="WA Pay Link"
        icon={<MessageCircle className="h-8 w-8 text-emerald-400" />}
      />
      <WorkflowNode
        x={1020}
        y={620}
        size={80}
        label="WA AI Chat"
        status="warn"
        icon={<MessageCircle className="h-8 w-8 text-amber-300" />}
      />
      <WorkflowNode
        x={1300}
        y={562}
        label="Recovered ₹"
        sub="Auto Verified"
        icon={<CreditCard className="h-11 w-11 text-emerald-400" />}
      />
      <WorkflowNode
        x={1610}
        y={562}
        label="CRM Updated"
        sub="Audio + Score"
        icon={<Database className="h-11 w-11 text-cyan-300" />}
      />

      {/* V3 Nodes */}
      <WorkflowNode
        x={190}
        y={845}
        label="Batch Merge"
        sub="All Brands"
        icon={<Database className="h-11 w-11 text-blue-300" />}
      />
      <WorkflowNode
        x={490}
        y={845}
        label="Video ROAS"
        sub="2.45x vs 0.0x"
        icon={<Video className="h-11 w-11 text-violet-300" />}
      />
      <WorkflowNode
        x={790}
        y={845}
        label="31-Col 360°"
        sub="1 Row = 1 Lead"
        icon={<Wrench className="h-11 w-11 text-emerald-300" />}
      />
      <WorkflowNode
        x={1090}
        y={845}
        label="Auto A4 PDF"
        sub="9 AM Briefing"
        icon={<FileText className="h-11 w-11 text-amber-300" />}
      />
      <WorkflowNode
        x={1390}
        y={845}
        label="CEO WA AI"
        sub="Ask 'Loss kyun?'"
        icon={<MessageCircle className="h-11 w-11 text-emerald-400" />}
      />
      <WorkflowNode
        x={1660}
        y={845}
        size={116}
        highlight
        status="spin"
        accent="#22D3EE"
        label="Analytics OS"
        sub="10x Growth"
        icon={<BarChart3 className="h-12 w-12 text-cyan-300" />}
      />
    </div>
  );
}
