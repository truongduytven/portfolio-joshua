"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import type { Locale } from "@/data/portfolio";

interface PortfolioContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  isMotionPaused: boolean;
  toggleMotion: () => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");
  const [motionOverride, setMotionOverride] = useState<boolean | null>(null);

  const systemReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const isMotionPaused = motionOverride ?? systemReducedMotion;

  // Keep <html lang="..."> synchronized with the selected language
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const toggleLocale = () => setLocale((prev) => (prev === "en" ? "vi" : "en"));
  const toggleMotion = () => setMotionOverride(!isMotionPaused);

  return (
    <PortfolioContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        isMotionPaused,
        toggleMotion,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used within PortfolioProvider");
  }
  return ctx;
}
