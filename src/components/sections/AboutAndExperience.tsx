"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Building2, GraduationCap, Quote } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { EXPERIENCE, PROFILE, UI_COPY } from "@/data/portfolio";
import { SpatialCard } from "@/components/ui/SpatialCard";

export function AboutAndExperience() {
  const { locale } = usePortfolio();

  return (
    <>
      {/* 01 / ABOUT */}
      <section id="about" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ y: 14 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-300">
              {UI_COPY.sections.aboutKicker[locale]}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {UI_COPY.sections.aboutTitle[locale]}
            </h2>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Editorial Studio Portrait Card */}
            <SpatialCard className="overflow-hidden p-0 lg:col-span-4" tiltStrength={4}>
              <div className="flex h-full flex-col">
                {/* Studio Cutout Portrait Stage */}
                <div className="relative aspect-[4/4.2] w-full overflow-hidden bg-[#070a13]">
                  {/* Subtle architectural grid & volumetric cyan-indigo studio halo behind subject */}
                  <div
                    aria-hidden="true"
                    className="spatial-grid absolute inset-0 opacity-45"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(circle_at_68%_38%,rgba(56,189,248,0.22),rgba(99,102,241,0.12)_42%,transparent_72%)]"
                  />

                  <Image
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.fullName}
                    fill
                    sizes="(max-width: 1024px) 90vw, 360px"
                    className="object-contain object-bottom px-4 pt-4 drop-shadow-[0_12px_32px_rgba(56,189,248,0.18)]"
                  />

                  {/* Seamless obsidian gradient blend into card body */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#090c16] via-[#090c16]/65 to-transparent"
                  />
                </div>

                {/* Profile Metadata & Quote */}
                <div className="flex flex-1 flex-col justify-between gap-4 p-6 pt-2">
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {PROFILE.fullName}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs font-medium text-sky-300">
                      @{PROFILE.handle}
                    </p>
                  </div>

                  <ul className="w-full space-y-2.5 border-t border-white/12 pt-4 text-sm font-medium text-slate-200">
                    <li className="flex items-center gap-2.5">
                      <Building2
                        className="h-4 w-4 shrink-0 text-indigo-300"
                        aria-hidden="true"
                      />
                      <span>{PROFILE.domain} · {EXPERIENCE.period[locale]}</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <GraduationCap
                        className="h-4 w-4 shrink-0 text-sky-300"
                        aria-hidden="true"
                      />
                      <span>{PROFILE.education.school}</span>
                    </li>
                  </ul>

                  <blockquote className="w-full rounded-xl border border-white/12 bg-white/[0.04] p-3.5 text-xs font-medium italic text-slate-200">
                    <Quote
                      className="mb-1.5 h-3.5 w-3.5 text-sky-400"
                      aria-hidden="true"
                    />
                    &ldquo;{PROFILE.quote[locale]}&rdquo;
                  </blockquote>
                </div>
              </div>
            </SpatialCard>

            {/* Narrative */}
            <SpatialCard className="p-6 sm:p-8 lg:col-span-8" tiltStrength={3}>
              <div className="flex h-full flex-col justify-between gap-6">
                <div className="space-y-4 text-base font-medium leading-relaxed text-slate-200">
                  {PROFILE.aboutParagraphs[locale].map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-3">
                  <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-sky-300">
                      Frontend
                    </p>
                    <p className="mt-1 text-sm text-slate-200">
                      React · Next.js · TypeScript · Three.js
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-indigo-300">
                      Mobile & Mini App
                    </p>
                    <p className="mt-1 text-sm text-slate-200">
                      React Native · Flutter · Zalo Mini App
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-violet-300">
                      Backend & Data
                    </p>
                    <p className="mt-1 text-sm text-slate-200">
                      .NET · Node.js · Kafka · PostgreSQL
                    </p>
                  </div>
                </div>
              </div>
            </SpatialCard>
          </div>
        </div>
      </section>

      {/* 02 / EXPERIENCE */}
      <section
        id="experience"
        className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ y: 14 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-sky-300">
                {UI_COPY.sections.expKicker[locale]}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
                {UI_COPY.sections.expTitle[locale]}
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 self-start rounded-full border border-indigo-400/30 bg-indigo-400/10 px-3.5 py-1.5 font-mono text-xs text-indigo-200 sm:self-auto">
              <span>{EXPERIENCE.role[locale]}</span>
              <span aria-hidden="true">·</span>
              <span>{EXPERIENCE.period[locale]}</span>
            </div>
          </motion.div>

          <p className="mt-4 max-w-3xl text-base font-medium text-slate-200">
            {EXPERIENCE.summary[locale]}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {EXPERIENCE.pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title.en}
                initial={{ y: 14 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <SpatialCard className="h-full p-6" tiltStrength={4}>
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div>
                      <span className="font-mono text-xs text-sky-300/80">
                        0{index + 1}
                      </span>
                      <h3 className="mt-2 text-lg font-semibold text-white">
                        {pillar.title[locale]}
                      </h3>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-slate-200">
                        {pillar.description[locale]}
                      </p>
                    </div>

                    <ul className="flex flex-wrap gap-1.5" role="list">
                      {pillar.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpatialCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
