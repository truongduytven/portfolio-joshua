"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  GraduationCap,
  Mail,
} from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { CERTIFICATIONS, PROFILE, UI_COPY } from "@/data/portfolio";
import { SpatialCard } from "@/components/ui/SpatialCard";

export function CredentialsAndContact() {
  const { locale } = usePortfolio();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback: open mailto if clipboard API is restricted
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <>
      {/* 05 / CREDENTIALS */}
      <section
        id="credentials"
        className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ y: 14 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-300">
              {UI_COPY.sections.credentialsKicker[locale]}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {UI_COPY.sections.credentialsTitle[locale]}
            </h2>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Education */}
            <SpatialCard className="p-6 lg:col-span-5" tiltStrength={4}>
              <div className="flex h-full flex-col justify-between gap-4">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-300">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-white">
                    {PROFILE.education.school}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-slate-200">
                    {PROFILE.education.degree[locale]}
                  </p>
                </div>
                <p className="border-t border-white/12 pt-4 font-mono text-xs font-medium text-slate-300">
                  Software Engineering · Full-Stack & Mobile Systems
                </p>
              </div>
            </SpatialCard>

            {/* Certifications */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {CERTIFICATIONS.map((cert) => (
                <SpatialCard key={cert.title} className="p-5" tiltStrength={4}>
                  <div className="flex h-full flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <Award
                        className="mt-0.5 h-4 w-4 shrink-0 text-indigo-300"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs text-slate-400">
                        {cert.year}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold leading-snug text-white">
                        {cert.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-sky-300/80">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                </SpatialCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 / CONTACT */}
      <section
        id="contact"
        className="scroll-mt-24 px-4 pb-24 pt-20 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <SpatialCard className="p-8 sm:p-12" tiltStrength={2}>
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-mono text-xs uppercase tracking-widest text-sky-300">
                {UI_COPY.sections.contactKicker[locale]}
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {UI_COPY.sections.contactTitle[locale]}
              </h2>
              <p className="mt-4 text-sm font-medium leading-relaxed text-slate-200 sm:text-base">
                {UI_COPY.sections.contactSubtitle[locale]}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-sky-400 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_28px_rgba(56,189,248,0.28)] transition-transform hover:-translate-y-0.5 hover:bg-sky-300"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{UI_COPY.contactActions.sendEmail[locale]}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 font-mono text-xs text-slate-200 transition-colors hover:border-sky-300/40 hover:bg-white/10 hover:text-white"
                >
                  {copied ? (
                    <Check
                      className="h-4 w-4 text-emerald-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy className="h-4 w-4 text-sky-300" aria-hidden="true" />
                  )}
                  <span>{PROFILE.email}</span>
                </button>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
                >
                  <span>{UI_COPY.contactActions.viewGithub[locale]}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              {/* Polite Live Region for clipboard feedback */}
              <div
                aria-live="polite"
                className="mt-4 min-h-5 font-mono text-xs text-emerald-300"
              >
                {copied ? UI_COPY.contactActions.copied[locale] : ""}
              </div>
            </div>
          </SpatialCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            Next.js · TypeScript · Three.js · Tailwind CSS
          </p>
        </div>
      </footer>
    </>
  );
}
