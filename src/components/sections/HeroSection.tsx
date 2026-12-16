"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { PROFILE, UI_COPY } from "@/data/portfolio";

export function HeroSection() {
  const { locale } = usePortfolio();

  return (
    <section
      id="top"
      className="relative flex min-h-dvh items-center px-4 pb-16 pt-28 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left: Editorial & Engineering Identity */}
        <motion.div
          initial={{ y: 12 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-400/12 px-3.5 py-1.5 font-mono text-xs font-medium text-sky-100">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]"
            />
            <span>{UI_COPY.hero.badge[locale]}</span>
          </div>

          <h1
            id="main-content"
            tabIndex={-1}
            className="mt-6 text-4xl font-extrabold tracking-tight text-white outline-none sm:text-6xl lg:text-[4rem] lg:leading-[1.06]"
          >
            <span className="block text-white">{PROFILE.fullName}</span>
            <span className="mt-2 block bg-gradient-to-r from-sky-200 via-indigo-200 to-violet-200 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl lg:text-4xl">
              {PROFILE.role[locale]}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base font-medium leading-relaxed text-slate-200 sm:text-lg">
            {PROFILE.bioShort[locale]}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-sky-400 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-[0_0_28px_rgba(56,189,248,0.32)] transition-transform hover:-translate-y-0.5 hover:bg-sky-300"
            >
              <span>{UI_COPY.hero.exploreProjects[locale]}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="obsidian-glass inline-flex min-h-11 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-sky-300/50 hover:bg-white/10"
            >
              <Mail className="h-4 w-4 text-sky-300" aria-hidden="true" />
              <span>{UI_COPY.hero.contactMe[locale]}</span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2.5 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white"
            >
              <span>github.com/{PROFILE.handle}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Verifiable Key Metrics */}
          <dl className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/15 pt-6">
            {PROFILE.stats.map((stat) => (
              <div key={stat.value}>
                <dt className="font-mono text-xs font-medium uppercase tracking-wider text-slate-300">
                  {stat.label[locale]}
                </dt>
                <dd className="mt-1 text-lg font-bold text-white sm:text-2xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* Right: Spatial Window framing the real-time moving 3D Liquid-Titanium Sculpture */}
        <div className="hidden min-h-[26rem] flex-col items-end justify-end lg:col-span-5 lg:flex">
          <div className="obsidian-glass rounded-xl px-3.5 py-2 font-mono text-xs font-medium text-slate-200">
            {UI_COPY.hero.spatialHint[locale]}
          </div>
        </div>
      </div>
    </section>
  );
}
