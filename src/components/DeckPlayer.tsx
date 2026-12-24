"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Lightbulb,
  Maximize2,
  Minimize2,
  X,
} from "lucide-react";
import { SlideStage } from "@/components/slides/SlideStage";
import { DECK_META_V2 } from "@/data/deckData";
import { LanguageProvider, useDeckLang } from "@/components/v3/LanguageContext";
import V3Slide01 from "@/components/v3/slides/V3Slide01";
import V3Slide02 from "@/components/v3/slides/V3Slide02";
import V3Slide03 from "@/components/v3/slides/V3Slide03";
import V3Slide04 from "@/components/v3/slides/V3Slide04";
import V3Slide05 from "@/components/v3/slides/V3Slide05";
import V3Slide06 from "@/components/v3/slides/V3Slide06";
import V3Slide07 from "@/components/v3/slides/V3Slide07";
import V3Slide08 from "@/components/v3/slides/V3Slide08";
import V3Slide09 from "@/components/v3/slides/V3Slide09";
import V3Slide10 from "@/components/v3/slides/V3Slide10";
import V3Slide11 from "@/components/v3/slides/V3Slide11";
import V3Slide12 from "@/components/v3/slides/V3Slide12";
import V3Slide13Framework from "@/components/v3/slides/V3Slide13Framework";
import V3Slide15AIAgents from "@/components/v3/slides/V3Slide15AIAgents";
import V3Slide16LeadMgmt from "@/components/v3/slides/V3Slide16LeadMgmt";
import V3Slide17TaskTracker from "@/components/v3/slides/V3Slide17TaskTracker";
import V3Slide18AllProducts from "@/components/v3/slides/V3Slide18AllProducts";

// Clean 5-Act Story Pattern (17 Slides):
// Act I   (01-04): Story, Bottleneck, Contrast, Objections & 5-Dept Model
// Act II  (05-08): Live Closed-Loop System (8+ Sources), 3 AM AI, CEO AI, Live Dashboard
// Act III (09-11): Hard Proof (Video ROAS, Settlement Waterfall, Multi-Brand Scale)
// Act IV  (12-16): Our 5 Products Dedicated Spotlights + 100% Custom Build Promise
// Act V   (17):    War Room Annotate + 7-Day Roadmap + Low-Risk Pilot Close
const SLIDES_V3 = [
  V3Slide01,            // 01
  V3Slide02,            // 02
  V3Slide03,            // 03
  V3Slide13Framework,   // 04
  V3Slide04,            // 05 (8+ Universal Sources Closed-Loop Tree)
  V3Slide07,            // 06 (3:00 AM AI Recovery Tree)
  V3Slide11,            // 07 (Automation Hub & CEO WhatsApp AI)
  V3Slide06,            // 08 (Live Interactive Command Center)
  V3Slide08,            // 09 (Video-to-Bank ROAS)
  V3Slide09,            // 10 (Razorpay Waterfall & Funnels)
  V3Slide05,            // 11 (Multi-Brand RBAC Portal)
  V3Slide15AIAgents,    // 12 (Product 1: AI Agents)
  V3Slide16LeadMgmt,    // 13 (Product 2: AI Lead Management)
  V3Slide17TaskTracker, // 14 (Product 3: Daily Task AI-Tracker)
  V3Slide10,            // 15 (Product 4: Human + AI CRM)
  V3Slide18AllProducts, // 16 (All 5 Products + 100% Custom Build)
  V3Slide12,            // 17 (War Room + 7-Day Roadmap + Close)
];

function DeckPlayerInner() {
  const { lang, setLang, t } = useDeckLang();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isOverviewOpen, setIsOverviewOpen] = useState(false);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const totalSlides = SLIDES_V3.length;
  const ActiveSlide = SLIDES_V3[currentIndex];
  const activeMeta = DECK_META_V2[currentIndex];

  const scheduleHideControls = useCallback(() => {
    setControlsVisible(true);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      setControlsVisible(false);
    }, 2400);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      setCurrentIndex(Math.max(0, Math.min(totalSlides - 1, index)));
      scheduleHideControls();
    },
    [totalSlides, scheduleHideControls]
  );

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < totalSlides - 1 ? prev + 1 : prev));
    scheduleHideControls();
  }, [totalSlides, scheduleHideControls]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
    scheduleHideControls();
  }, [scheduleHideControls]);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    scheduleHideControls();
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, [scheduleHideControls]);

  useEffect(() => {
    const onFullscreenChange = () =>
      setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isOverviewOpen) {
        if (e.key === "Escape" || e.key.toLowerCase() === "g") {
          e.preventDefault();
          setIsOverviewOpen(false);
        }
        return;
      }

      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
        case "PageDown":
        case " ":
          e.preventDefault();
          goNext();
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
          e.preventDefault();
          goPrev();
          break;
        case "f":
        case "F":
          e.preventDefault();
          void toggleFullscreen();
          break;
        case "g":
        case "G":
          e.preventDefault();
          setIsOverviewOpen(true);
          break;
        case "p":
        case "P":
          e.preventDefault();
          setIsNotesOpen((v) => !v);
          break;
        case "Escape":
          setIsNotesOpen(false);
          break;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev, isOverviewOpen, toggleFullscreen]);

  return (
    <main
      className="relative h-screen w-screen overflow-hidden bg-[#090a0e]"
      onMouseMove={scheduleHideControls}
    >
      <div key={currentIndex} className="slide-enter h-full w-full">
        <SlideStage>
          <ActiveSlide />
        </SlideStage>
      </div>

      {/* Minimal top progress hairline */}
      <div
        className={`pointer-events-none fixed top-0 left-0 right-0 z-40 h-[2px] bg-white/10 transition-opacity duration-300 ${
          controlsVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className="h-full bg-[#5b21b6] transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / totalSlides) * 100}%` }}
        />
      </div>

      {/* Presenter Question Notes (opens right below top bar) */}
      {isNotesOpen && (
        <aside className="fixed top-14 left-1/2 z-50 w-[min(92vw,720px)] -translate-x-1/2 rounded-xl border border-white/15 bg-[#111318]/96 p-5 text-white shadow-2xl backdrop-blur-xl">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#34d399]">
              <Lightbulb className="h-3.5 w-3.5" />
              Presenter Guide · Slide {activeMeta.id}
            </div>
            <button
              type="button"
              onClick={() => setIsNotesOpen(false)}
              className="rounded p-1 text-white/50 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="text-[14.5px] font-medium text-white">
            {t(activeMeta.presenterQuestion, activeMeta.presenterQuestionEn ?? activeMeta.presenterQuestion)}
          </p>
          <p className="mt-1.5 text-[13px] text-white/60">
            {activeMeta.talkingPoint}
          </p>
        </aside>
      )}

      {/* Top-Center Floating Utility Bar (Counter, Sales Questions, Overview, Fullscreen) */}
      <nav
        aria-label="Slide tools"
        onMouseEnter={() => {
          setControlsVisible(true);
          if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
        }}
        onMouseLeave={scheduleHideControls}
        className={`fixed top-3 left-1/2 z-50 -translate-x-1/2 flex items-center gap-1.5 rounded-full border border-white/15 bg-[#111318]/92 px-3 py-1.5 text-white shadow-2xl backdrop-blur-md transition-all duration-300 ${
          controlsVisible && !isOverviewOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <span className="px-2 text-xs font-semibold tabular-nums text-white/90">
          {currentIndex + 1} / {totalSlides}
        </span>

        <span className="h-3.5 w-px bg-white/15" />

        {/* Language Toggle: Hinglish | English */}
        <div className="flex items-center rounded-full border border-white/15 bg-white/[0.06] p-0.5 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => setLang("hinglish")}
            className={`rounded-full px-2.5 py-0.5 transition cursor-pointer ${
              lang === "hinglish"
                ? "bg-[#5b21b6] text-white"
                : "text-white/60 hover:text-white"
            }`}
          >
            Hinglish
          </button>
          <button
            type="button"
            onClick={() => setLang("en")}
            className={`rounded-full px-2.5 py-0.5 transition cursor-pointer ${
              lang === "en"
                ? "bg-[#059669] text-white"
                : "text-white/60 hover:text-white"
            }`}
          >
            English
          </button>
        </div>

        <span className="h-3.5 w-px bg-white/15" />

        <button
          type="button"
          onClick={() => setIsNotesOpen((v) => !v)}
          title="Sales Questions (P)"
          className={`flex h-7 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium transition cursor-pointer ${
            isNotesOpen ? "bg-[#059669]/25 text-[#34d399]" : "text-white/80 hover:bg-white/10 hover:text-white"
          }`}
        >
          <Lightbulb className="h-3.5 w-3.5" />
          <span>Questions</span>
        </button>

        <button
          type="button"
          onClick={() => setIsOverviewOpen(true)}
          title="Overview (G)"
          className="flex h-7 w-7 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <LayoutGrid className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          title="Fullscreen (F)"
          className="flex h-7 w-7 items-center justify-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white cursor-pointer"
        >
          {isFullscreen ? (
            <Minimize2 className="h-3.5 w-3.5" />
          ) : (
            <Maximize2 className="h-3.5 w-3.5" />
          )}
        </button>
      </nav>

      {/* Left Edge Previous Arrow */}
      <button
        type="button"
        onClick={goPrev}
        disabled={currentIndex === 0}
        aria-label="Previous slide"
        onMouseEnter={() => {
          setControlsVisible(true);
          if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
        }}
        onMouseLeave={scheduleHideControls}
        className={`fixed left-4 top-1/2 z-50 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#111318]/85 text-white shadow-2xl backdrop-blur-md transition-all duration-300 hover:bg-[#1e222d] hover:scale-105 disabled:opacity-20 disabled:hover:scale-100 cursor-pointer disabled:cursor-not-allowed ${
          controlsVisible && !isOverviewOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      {/* Right Edge Next Arrow */}
      <button
        type="button"
        onClick={goNext}
        disabled={currentIndex === totalSlides - 1}
        aria-label="Next slide"
        onMouseEnter={() => {
          setControlsVisible(true);
          if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
        }}
        onMouseLeave={scheduleHideControls}
        className={`fixed right-4 top-1/2 z-50 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#111318]/85 text-white shadow-2xl backdrop-blur-md transition-all duration-300 hover:bg-[#1e222d] hover:scale-105 disabled:opacity-20 disabled:hover:scale-100 cursor-pointer disabled:cursor-not-allowed ${
          controlsVisible && !isOverviewOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Clean Overview Grid */}
      {isOverviewOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[#090a0e]/97 p-8 backdrop-blur-xl">
          <div className="mb-6 flex items-center justify-between text-white">
            <div>
              <h2 className="text-base font-semibold">LeadPulse — Executive Deck</h2>
              <p className="text-xs text-white/50">
                Arrow/Space navigate · F fullscreen · G overview · P presenter notes
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOverviewOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 hover:bg-white/15 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-5 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {SLIDES_V3.map((Component, idx) => {
              const meta = DECK_META_V2[idx];
              return (
                <button
                  key={meta.id}
                  type="button"
                  onClick={() => {
                    goTo(idx);
                    setIsOverviewOpen(false);
                  }}
                  className={`flex flex-col overflow-hidden rounded-lg border text-left transition cursor-pointer ${
                    idx === currentIndex
                      ? "border-[#7c3aed] ring-1 ring-[#7c3aed]"
                      : "border-white/12 hover:border-white/35"
                  }`}
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-white">
                    <SlideStage>
                      <Component />
                    </SlideStage>
                    <span className="absolute top-2 left-2 rounded bg-black/75 px-1.5 py-0.5 text-[10px] font-semibold text-white tabular-nums">
                      {String(meta.id).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="bg-[#12141a] px-3 py-2 text-white">
                    <p className="truncate text-xs font-medium">{meta.title}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </main>
  );
}

export default function DeckPlayer() {
  return (
    <LanguageProvider>
      <DeckPlayerInner />
    </LanguageProvider>
  );
}
