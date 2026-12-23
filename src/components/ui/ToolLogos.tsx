"use client";

import React from "react";
import { MoreHorizontal } from "lucide-react";

export function ToolLogoTile({
  name,
  compact = false,
}: {
  name:
    | "Meta Ads"
    | "Google Ads"
    | "Razorpay"
    | "Cashfree"
    | "Google Analytics"
    | "Zoho CRM"
    | "WhatsApp (WATI)"
    | "WhatsApp"
    | "Pabbly"
    | "n8n"
    | "Others";
  compact?: boolean;
}) {
  const icon = (() => {
    switch (name) {
      case "Meta Ads":
        return (
          <svg viewBox="0 0 40 24" className={compact ? "h-5 w-8" : "h-7 w-11"}>
            <path
              d="M6 17c-2.8 0-4-2.5-4-5s1.2-5 4-5c3.5 0 6.5 4.2 10 8.5C19.5 11.2 22.5 7 26 7c2.8 0 4 2.5 4 5s-1.2 5-4 5c-3 0-5.4-2.8-8-6.2C15.4 14.2 13 17 6 17Z"
              transform="translate(4 0)"
              fill="none"
              stroke="#0081FB"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case "Google Ads":
        return (
          <svg viewBox="0 0 36 32" className={compact ? "h-5 w-6" : "h-7 w-8"}>
            <path d="M16 4L5 25a4 4 0 0 0 7 3.8L23 7.8A4 4 0 0 0 16 4Z" fill="#FBBC04" />
            <path d="M20 4l11 21a4 4 0 0 1-7 3.8L13 7.8A4 4 0 0 1 20 4Z" fill="#4285F4" />
            <circle cx="8.5" cy="26.5" r="4.5" fill="#34A853" />
          </svg>
        );
      case "Razorpay":
        return (
          <svg viewBox="0 0 28 32" className={compact ? "h-5 w-5" : "h-7 w-6"}>
            <path d="M16 2L6 20h7l-3 10 12-18h-7l1-10Z" fill="#0C2451" />
            <path d="M16 2l-2 12h7l1-12h-6Z" fill="#3395FF" />
          </svg>
        );
      case "Cashfree":
        return (
          <svg viewBox="0 0 28 28" className={compact ? "h-5 w-5" : "h-6 w-6"}>
            <rect x="3" y="4" width="5" height="20" rx="1.5" fill="#5D3FD3" />
            <path d="M11 4h13v5H16v4h7v5h-7v6h-5V4Z" fill="#18B87D" />
          </svg>
        );
      case "Google Analytics":
        return (
          <svg viewBox="0 0 32 32" className={compact ? "h-5 w-5" : "h-7 w-7"}>
            <rect x="4" y="20" width="6" height="8" rx="3" fill="#F9AB00" />
            <rect x="13" y="13" width="6" height="15" rx="3" fill="#E37400" />
            <rect x="22" y="4" width="6" height="24" rx="3" fill="#F9AB00" />
          </svg>
        );
      case "Zoho CRM":
        return (
          <svg viewBox="0 0 46 24" className={compact ? "h-5 w-8" : "h-6 w-10"}>
            <rect x="1" y="4" width="11" height="14" rx="2" fill="none" stroke="#E42527" strokeWidth="2.4" />
            <rect x="12" y="2" width="11" height="14" rx="2" fill="none" stroke="#089949" strokeWidth="2.4" />
            <rect x="23" y="5" width="11" height="14" rx="2" fill="none" stroke="#226DB4" strokeWidth="2.4" />
            <rect x="34" y="3" width="11" height="14" rx="2" fill="none" stroke="#F9B21D" strokeWidth="2.4" />
          </svg>
        );
      case "WhatsApp (WATI)":
      case "WhatsApp":
        return (
          <svg viewBox="0 0 32 32" className={compact ? "h-6 w-6" : "h-8 w-8"}>
            <circle cx="16" cy="15" r="12" fill="#25D366" />
            <path d="M9 24l-2 5 5.2-1.8" fill="#25D366" />
            <path
              d="M12.4 10.6c-.4-.9-.9-.9-1.3-.9h-.9c-.4 0-1 .2-1.4.7-.5.5-1.5 1.5-1.5 3.6s1.5 4.2 1.7 4.5c.2.3 3 4.8 7.5 6.5 3.7 1.4 4.5 1.1 5.3 1 .8-.1 2.6-1.1 3-2.1.4-1 .4-1.9.3-2.1-.1-.2-.5-.3-1-.6l-2.6-1.3c-.4-.2-.8-.2-1.1.3-.3.5-1.1 1.4-1.4 1.7-.3.3-.6.3-1 .1-1.9-.8-3.4-2.1-4.5-3.9-.3-.4 0-.7.3-1l.9-1c.2-.3.2-.6.1-.9l-1.3-3.1Z"
              transform="translate(2.2 -1) scale(0.84)"
              fill="#FFFFFF"
            />
          </svg>
        );
      case "Pabbly":
        return (
          <div
            className={`flex items-center justify-center rounded-full bg-[#19C37D] font-extrabold text-white ${
              compact ? "h-6 w-6 text-sm" : "h-8 w-8 text-lg"
            }`}
          >
            P
          </div>
        );
      case "n8n":
        return (
          <svg viewBox="0 0 40 24" className={compact ? "h-5 w-8" : "h-6 w-10"}>
            <circle cx="6" cy="12" r="3.2" fill="none" stroke="#EA4B71" strokeWidth="2.4" />
            <circle cx="19" cy="12" r="3.2" fill="none" stroke="#EA4B71" strokeWidth="2.4" />
            <circle cx="32" cy="6" r="3.2" fill="none" stroke="#EA4B71" strokeWidth="2.4" />
            <circle cx="32" cy="18" r="3.2" fill="none" stroke="#EA4B71" strokeWidth="2.4" />
            <path d="M9.5 12h6M22.2 10.6l6.8-3.4M22.2 13.4l6.8 3.4" stroke="#EA4B71" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        );
      case "Others":
        return (
          <div
            className={`flex items-center justify-center rounded-full bg-[#9CA3AF] text-white ${
              compact ? "h-6 w-6" : "h-8 w-8"
            }`}
          >
            <MoreHorizontal className={compact ? "h-3.5 w-3.5" : "h-5 w-5"} />
          </div>
        );
    }
  })();

  if (compact) {
    return (
      <div className="flex items-center gap-2 rounded-2xl bg-white/95 px-3.5 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.22)] border border-white/80">
        <span className="shrink-0">{icon}</span>
        <span className="text-[16px] font-bold leading-tight text-[#111827] whitespace-nowrap">
          {name}
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center gap-1.5 rounded-[18px] bg-white px-3 py-3.5 shadow-[0_6px_18px_rgba(76,29,149,0.08)] border border-purple-100/70">
      <div className="flex items-center gap-2">
        {icon}
        {name === "Razorpay" && (
          <span className="text-[20px] font-extrabold italic tracking-tight text-[#0C2451]">
            Razorpay
          </span>
        )}
        {name === "Cashfree" && (
          <span className="text-[20px] font-bold tracking-tight text-[#0F172A]">
            Cashfree
          </span>
        )}
        {name === "Google Analytics" && (
          <span className="text-[15px] font-semibold leading-[1.1] text-[#374151]">
            Google
            <br />
            Analytics
          </span>
        )}
        {name === "Zoho CRM" && (
          <span className="text-[18px] font-extrabold leading-[1.05] text-[#111827]">
            CRM
          </span>
        )}
        {name === "WhatsApp (WATI)" && (
          <span className="text-[15px] font-bold leading-[1.1] text-[#111827]">
            WhatsApp
            <br />
            (WATI)
          </span>
        )}
        {name === "Pabbly" && (
          <span className="text-[20px] font-bold tracking-tight text-[#111827]">
            Pabbly
          </span>
        )}
        {name === "n8n" && (
          <span className="text-[22px] font-extrabold tracking-tight text-[#111827]">
            n8n
          </span>
        )}
        {name === "Others" && (
          <span className="text-[19px] font-bold text-[#374151]">Others</span>
        )}
      </div>
      {(name === "Meta Ads" || name === "Google Ads") && (
        <span className="text-[17px] font-semibold text-[#111827]">{name}</span>
      )}
    </div>
  );
}
