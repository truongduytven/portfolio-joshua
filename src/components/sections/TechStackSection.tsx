"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Cpu, Layers } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { TECH_GROUPS, UI_COPY } from "@/data/portfolio";
import { SpatialCard } from "@/components/ui/SpatialCard";

export function TechStackSection() {
  const { locale } = usePortfolio();
  const [activeId, setActiveId] = useState<string>(TECH_GROUPS[0].id);

  const activeGroup =
    TECH_GROUPS.find((g) => g.id === activeId) ?? TECH_GROUPS[0];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = TECH_GROUPS.findIndex((g) => g.id === activeId);
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveId(TECH_GROUPS[(idx + 1) % TECH_GROUPS.length].id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveId(
        TECH_GROUPS[(idx - 1 + TECH_GROUPS.length) % TECH_GROUPS.length].id
      );
    }
  };

  return (
    <section id="stack" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ y: 14 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-300">
            {UI_COPY.sections.stackKicker[locale]}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {UI_COPY.sections.stackTitle[locale]}
          </h2>
        </motion.div>

        {/* Accessible Tabs */}
        <div
          role="tablist"
          aria-label={UI_COPY.sections.stackTitle[locale]}
          onKeyDown={handleKeyDown}
          className="mt-8 flex flex-wrap gap-2"
        >
          {TECH_GROUPS.map((group) => {
            const isSelected = group.id === activeId;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                id={`tab-${group.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${group.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveId(group.id)}
                className={`min-h-10 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                  isSelected
                    ? "border-sky-400/70 bg-sky-400/20 text-white shadow-[0_0_24px_rgba(56,189,248,0.22)]"
                    : "border-white/14 bg-[#0b101d]/85 text-slate-200 hover:border-white/30 hover:text-white"
                }`}
              >
                {group.label[locale]}
              </button>
            );
          })}
        </div>

        {/* Active Panel — Elevated Showcase Grid */}
        <div
          role="tabpanel"
          id={`panel-${activeGroup.id}`}
          aria-labelledby={`tab-${activeGroup.id}`}
          className="mt-6"
        >
          <SpatialCard className="p-6 sm:p-8" tiltStrength={2}>
            <div className="flex flex-col gap-2 border-b border-white/12 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-sky-300">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <span>{activeGroup.label[locale]}</span>
                </div>
                <p className="mt-2 max-w-2xl text-sm font-medium leading-relaxed text-slate-100 sm:text-base">
                  {activeGroup.description[locale]}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 font-mono text-xs text-slate-300">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]"
                />
                <span>{locale === "en" ? "Core Stack" : "Công nghệ chính"}</span>
              </div>
            </div>

            <ul
              role="list"
              className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
            >
              {activeGroup.items.map((item) => (
                <li
                  key={item.name}
                  className={`group/tech relative flex items-center gap-3 rounded-xl border px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 ${
                    item.focus
                      ? "border-sky-400/50 bg-gradient-to-br from-sky-500/18 via-indigo-500/12 to-[#0e1424]/95 text-white shadow-[0_4px_20px_rgba(56,189,248,0.14)] hover:border-sky-300/80"
                      : "border-white/14 bg-[#0f1525]/90 text-slate-100 hover:border-white/30 hover:bg-[#141c31]"
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                      item.focus
                        ? "border-sky-300/35 bg-white/[0.1]"
                        : "border-white/12 bg-white/[0.06]"
                    }`}
                  >
                    {item.icon ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={item.icon}
                        alt=""
                        width={22}
                        height={22}
                        className="h-[22px] w-[22px] object-contain transition-transform duration-200 group-hover/tech:scale-110"
                      />
                    ) : (
                      <Cpu
                        className="h-5 w-5 text-sky-300"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-white">
                      {item.name}
                    </span>
                  </div>

                  {item.focus && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]"
                    />
                  )}
                </li>
              ))}
            </ul>
          </SpatialCard>
        </div>
      </div>
    </section>
  );
}
