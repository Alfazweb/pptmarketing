"use client";

import React, { createContext, useContext, useState } from "react";

export type DeckLang = "hinglish" | "en";

interface LanguageContextValue {
  lang: DeckLang;
  setLang: (lang: DeckLang) => void;
  t: (hinglish: string, en: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "hinglish",
  setLang: () => {},
  t: (hinglish) => hinglish,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<DeckLang>("hinglish");
  const t = (hinglish: string, en: string) => (lang === "en" ? en : hinglish);
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useDeckLang() {
  return useContext(LanguageContext);
}
