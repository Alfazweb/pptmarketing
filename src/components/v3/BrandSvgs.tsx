"use client";

import React from "react";

export function MetaLogo({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 24" fill="none">
      <path
        d="M8.5 18C5.2 18 3.5 15.2 3.5 12C3.5 8.8 5.2 6 8.5 6C12.3 6 15.2 10.6 18 14.5C20.8 10.6 23.7 6 27.5 6C30.8 6 32.5 8.8 32.5 12C32.5 15.2 30.8 18 27.5 18C24.2 18 21.8 14.8 19.3 11.4L18 9.6C15.5 13.1 12.6 18 8.5 18Z"
        stroke="#0081FB"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RazorpayLogo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M14.5 2L5.5 14.5H11L8.5 22L18.5 9.5H13L14.5 2Z" fill="#3395FF" />
      <path d="M14.5 2L13 9.5H18.5L14.5 2Z" fill="#0C2451" />
    </svg>
  );
}

export function WhatsAppLogo({ size = 22, color = "#25D366" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="13.5" r="10.5" fill={color} />
      <path d="M7.5 21L5.8 25.5L10.6 23.9" fill={color} />
      <path
        d="M11 9.5C10.7 8.9 10.3 8.9 10 8.9H9.3C9 8.9 8.5 9.1 8.2 9.5C7.9 9.9 7 10.7 7 12.5C7 14.3 8.3 16 8.5 16.2C8.7 16.5 10.9 19.9 14.4 21.3C17.3 22.4 17.9 22.2 18.5 22.1C19.1 22 20.5 21.3 20.8 20.5C21.1 19.7 21.1 19 21 18.8C20.9 18.6 20.6 18.5 20.1 18.3L18.2 17.3C17.8 17.1 17.6 17.1 17.4 17.4C17.1 17.8 16.6 18.4 16.4 18.6C16.2 18.8 16 18.9 15.6 18.7C14.1 18 13 17 12.1 15.5C11.9 15.2 12.1 15 12.3 14.8L13 14C13.2 13.8 13.2 13.6 13.1 13.3L12.1 11L11 9.5Z"
        transform="translate(1 -1.5) scale(0.95)"
        fill="white"
      />
    </svg>
  );
}

export function ZoomLogo({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 24" fill="none">
      <rect x="1" y="4" width="18" height="16" rx="4" fill="#2D8CFF" />
      <path d="M20 9.5L26.5 5.5V18.5L20 14.5V9.5Z" fill="#2D8CFF" />
    </svg>
  );
}

export function SheetsLogo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M6 2H14L19 7V20C19 21.1 18.1 22 17 22H6C4.9 22 4 21.1 4 20V4C4 2.9 4.9 2 6 2Z" fill="#0F9D58" />
      <path d="M14 2V7H19L14 2Z" fill="#87CEAC" />
      <rect x="7" y="11" width="10" height="7" rx="0.8" fill="none" stroke="white" strokeWidth="1.3" />
      <line x1="7" y1="14.5" x2="17" y2="14.5" stroke="white" strokeWidth="1.2" />
      <line x1="12" y1="11" x2="12" y2="18" stroke="white" strokeWidth="1.2" />
    </svg>
  );
}

export function GmailLogo({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 22" fill="none">
      <rect x="1" y="1" width="26" height="20" rx="3" fill="white" stroke="#e5e7eb" />
      <path d="M2 3.5L14 12.5L26 3.5" stroke="#EA4335" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 20V5L8.5 9V20H3Z" fill="#4285F4" />
      <path d="M25 20V5L19.5 9V20H25Z" fill="#34A853" />
    </svg>
  );
}
