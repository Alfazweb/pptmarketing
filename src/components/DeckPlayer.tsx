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

// Ordered by Human Buyer Psychology: Identity -> Pain -> Contrast -> Big Picture -> Magic AI -> Hard Proof -> Scale -> Close
const SLIDES_V3 = [
  V3Slide01, // 1. Identity & Hook (Ayurrishi Global AI + Humanoid AI)
  V3Slide02, // 2. Pain Agitation (5 Revenue Leaks)
  V3Slide03, // 3. Desire / Contrast (Before vs After)
  V3Slide04, // 4. The "AHA!" Closed-Loop Enterprise Tree
  V3Slide07, // 5. Magic Demo #1: 3:00 AM AI Recovery Tree
  V3Slide11, // 6. Magic Demo #2: CEO WhatsApp AI Analyst
  V3Slide06, // 7. Proof #1: Unified Command Center
  V3Slide08, // 8. Proof #2: True Video ROAS Attribution
  V3Slide09, // 9. Proof #3: Razorpay Waterfall & Landing Page Leaks
  V3Slide05, // 10. Scale: Multi-Company & Category Portal
  V3Slide10, // 11. Depth: 31-Col Journey 360° & 2-Yr Data Revival
  V3Slide12, // 12. Team War Room Annotate + 7-Day Pilot Close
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
