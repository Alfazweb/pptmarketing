"use client";

import React, { useEffect, useRef, useState } from "react";

interface SlideStageProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Fixed 1920x1080 virtual canvas that scales smoothly to fill any viewport
 * while preserving exact 16:9 PPT proportions.
 */
export function SlideStage({ children, className = "" }: SlideStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const el = containerRef.current;
      if (!el) return;
      const { clientWidth, clientHeight } = el;
      const s = Math.min(clientWidth / 1920, clientHeight / 1080);
      setScale(s || 1);
    };

    updateScale();
    const ro = new ResizeObserver(updateScale);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${className}`}
    >
      <div
        style={{
          width: 1920,
          height: 1080,
          transform: `scale(${scale})`,
          transformOrigin: "center center",
        }}
        className="relative shrink-0 overflow-hidden bg-white shadow-2xl"
      >
        {children}
      </div>
    </div>
  );
}
