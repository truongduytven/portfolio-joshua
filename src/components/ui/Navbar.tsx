"use client";

import React, { useState } from "react";
import { Menu, Pause, Play, X } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { PROFILE, UI_COPY } from "@/data/portfolio";

const NAV_ITEMS = [
  { href: "#about", key: "about" },
  { href: "#experience", key: "experience" },
  { href: "#stack", key: "stack" },
  { href: "#projects", key: "projects" },
  { href: "#credentials", key: "credentials" },
  { href: "#contact", key: "contact" },
] as const;

export function Navbar() {
  const { locale, toggleLocale, isMotionPaused, toggleMotion } = usePortfolio();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <a
        href="#main-content"
        className="visually-hidden fixed left-4 top-4 z-50 rounded-lg bg-sky-400 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg"
      >
        {UI_COPY.skipToContent[locale]}
      </a>

      <div className="obsidian-glass-strong mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.45)] sm:px-5">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/35 bg-sky-400/10 font-mono text-xs font-semibold text-sky-300 transition-colors group-hover:border-sky-300/60 group-hover:bg-sky-400/20">
            {PROFILE.monogram}
          </span>
          <span className="hidden sm:inline">{PROFILE.fullName}</span>
        </a>

        {/* Primary Desktop Nav */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <a
                  href={item.href}
                  className="inline-flex min-h-9 items-center rounded-lg px-3 py-1.5 text-sm font-medium text-slate-200 transition-colors hover:bg-white/8 hover:text-white"
                >
                  {UI_COPY.nav[item.key][locale]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Pause/Play 3D motion control (WCAG 2.2.2) */}
          <button
            type="button"
            onClick={toggleMotion}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-sky-400/40 hover:bg-white/10 hover:text-white"
          >
            {isMotionPaused ? (
              <Play className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {isMotionPaused
                ? UI_COPY.motion.play[locale]
                : UI_COPY.motion.pause[locale]}
            </span>
            <span className="sr-only sm:hidden">
              {isMotionPaused
                ? UI_COPY.motion.play[locale]
                : UI_COPY.motion.pause[locale]}
            </span>
          </button>

          {/* Language Switcher EN / VI */}
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={
              locale === "en"
                ? "Switch language to Vietnamese"
                : "Chuyển ngôn ngữ sang tiếng Anh"
            }
            className="inline-flex min-h-9 min-w-[3.25rem] items-center justify-center rounded-lg border border-sky-400/30 bg-sky-400/10 px-2.5 py-1.5 font-mono text-xs font-semibold text-sky-200 transition-colors hover:border-sky-300/60 hover:bg-sky-400/20"
          >
            {locale === "en" ? "EN / VI" : "VI / EN"}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 transition-colors hover:bg-white/10 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile"
          className="obsidian-glass-strong mx-auto mt-2 max-w-6xl rounded-2xl p-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-10 items-center rounded-lg px-3 py-2 text-sm text-slate-200 transition-colors hover:bg-white/8 hover:text-white"
                >
                  {UI_COPY.nav[item.key][locale]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
