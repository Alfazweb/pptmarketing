"use client";

import React from "react";
import { Moon, PhoneCall, MessageSquare, CreditCard, CheckCircle2, Database } from "lucide-react";
import { ExecNode, SlideFrame } from "@/components/v3/DeckChrome";
import { useDeckLang } from "@/components/v3/LanguageContext";

export default function V3Slide07() {
  const { t } = useDeckLang();
  return (
    <SlideFrame
      section="Instant Revenue Rescue · 24×7"
      title="Every failed payment gets recovered — even at 3:00 AM"
      subtitle="Your team sleeps while AI Voice calls in under 60 seconds and WhatsApp AI closes the objection automatically."
      num="06"
      dark
    >
      <div className="relative h-[680px] rounded-3xl border border-white/[0.1] bg-[#0e1015]/85">
        <svg viewBox="0 0 1760 680" className="pointer-events-none absolute inset-0 h-full w-full" fill="none">
          <path d="M 278 340 L 422 340" stroke="#f59e0b" strokeWidth="3" className="wire-signal-fast" />
          <path d="M 678 310 C 790 310, 790 170, 902 170" stroke="#10b981" strokeWidth="3" className="wire-signal-fast" />
          <path d="M 678 370 C 790 370, 790 505, 902 505" stroke="#f59e0b" strokeWidth="3" className="wire-signal-fast" />
          <path d="M 1168 170 C 1255 170, 1255 340, 1342 340" stroke="#10b981" strokeWidth="2.8" className="wire-signal" />
          <path d="M 1168 505 C 1255 505, 1255 340, 1342 340" stroke="#10b981" strokeWidth="2.8" className="wire-signal" />
        </svg>

        <div className="absolute left-[400px] top-[96px] w-[360px] rounded-2xl border border-[#8b5cf6]/40 bg-[#18142c] px-6 py-4 text-[18px] italic leading-[1.4] text-white shadow-2xl">
          {t(
            "“Sir, payment fail ho gayi — kya main WhatsApp pe link share kar du?”",
            "“Your payment timed out — would you like me to share the checkout link on WhatsApp?”"
          )}
        </div>

        <span className="absolute left-[786px] top-[132px] rounded-md bg-[#10b981]/20 px-3 py-1 text-[14px] font-bold text-[#34d399]">
          CUSTOMER: YES
        </span>
        <span className="absolute left-[786px] top-[518px] rounded-md bg-[#f59e0b]/20 px-3 py-1 text-[14px] font-bold text-[#fbbf24]">
          CUSTOMER: NO
        </span>

        <ExecNode x={160} y={340} w={236} h={112} status="alert" label="03:00 AM Failed" meta="or Form Abandoned" icon={<Moon className="h-7 w-7 text-[#fbbf24]" />} />
        <ExecNode x={550} y={340} w={256} h={124} active label="AI Voice Dialer" meta="Calls in < 60 sec" icon={<PhoneCall className="h-7 w-7 text-[#c4b5fd]" />} />
        <ExecNode x={1035} y={170} w={266} h={112} label="Instant WA Link" meta="Sent live during call" icon={<CreditCard className="h-7 w-7 text-[#34d399]" />} />
        <ExecNode x={1035} y={505} w={266} h={112} status="alert" label="WA AI Follow-Up" meta="Asks issue & closes" icon={<MessageSquare className="h-7 w-7 text-[#fbbf24]" />} />
        <ExecNode x={1460} y={340} w={236} h={118} active label="Paid & Logged" meta="Audio + Score in CRM" icon={<Database className="h-7 w-7 text-[#34d399]" />} />

        <div className="bottom-7 left-8 right-8 absolute flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-7 py-4 text-[17px]">
          <span className="flex items-center gap-2.5 text-white/85">
            <CheckCircle2 className="h-5 w-5 text-[#34d399]" /> AI exhausted? Lost leads auto-push to <strong className="text-white">Sales Team + Google Sheets</strong> &amp; missed Zoom leads get auto-rejoin alerts.
          </span>
          <span className="font-semibold text-[#34d399] tabular-nums">
            Live Queue: ₹6.4L+ Pool (318 Leads)
          </span>
        </div>
      </div>
    </SlideFrame>
  );
}
