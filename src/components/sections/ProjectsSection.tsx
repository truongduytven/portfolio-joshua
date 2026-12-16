"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, ExternalLink, Info, X } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import {
  FEATURED_PROJECTS,
  PROFILE,
  UI_COPY,
  type ProjectItem,
} from "@/data/portfolio";
import { SpatialCard } from "@/components/ui/SpatialCard";

type FilterKey = "all" | ProjectItem["category"];

const FILTERS: FilterKey[] = ["all", "fullstack", "finance", "product"];

function BrowserPreview({
  project,
  tall = false,
}: {
  project: ProjectItem;
  tall?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/14 bg-[#0a0d16] shadow-lg">
      {/* Minimal Browser Chrome */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0d111d] px-3 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-rose-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
        </div>
        <span className="truncate font-mono text-[10px] font-medium text-slate-300">
          {project.domainLabel}
        </span>
        <span className="w-6" aria-hidden="true" />
      </div>

      {/* Real Captured Screenshot */}
      <div
        className={`relative w-full overflow-hidden bg-slate-950 ${
          tall ? "aspect-[16/10]" : "aspect-[16/10]"
        }`}
      >
        <Image
          src={project.screenshot}
          alt={`${project.title} live application preview`}
          fill
          sizes={
            tall
              ? "(max-width: 768px) 92vw, 680px"
              : "(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 360px"
          }
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const { locale } = usePortfolio();
  const [filter, setFilter] = useState<FilterKey>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visibleProjects =
    filter === "all"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedProject) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  return (
    <section id="projects" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ y: 14 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-300">
              {UI_COPY.sections.projectsKicker[locale]}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {UI_COPY.sections.projectsTitle[locale]}
            </h2>
            <p className="mt-3 text-sm font-medium leading-relaxed text-slate-200 sm:text-base">
              {UI_COPY.sections.projectsSubtitle[locale]}
            </p>
          </div>

          {/* Category Filter */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((key) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(key)}
                  className={`min-h-9 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "border-sky-400/60 bg-sky-400/18 text-white"
                      : "border-white/12 bg-white/[0.04] text-slate-200 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {UI_COPY.filters[key][locale]}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Project Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ y: 14 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              className="group h-full"
            >
              <SpatialCard
                className="flex h-full flex-col p-5"
                accent={`${project.accent}28`}
                tiltStrength={4}
              >
                <div className="flex h-full flex-col justify-between gap-5">
                  <div>
                    <BrowserPreview project={project} />

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-sky-300">
                        {project.metricsLabel[locale]}
                      </span>
                      <span className="font-mono text-xs font-medium text-slate-300">
                        {project.year}
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold text-white">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium leading-relaxed text-slate-200">
                      {project.tagline[locale]}
                    </p>

                    {project.demoNote && (
                      <p className="mt-2 font-mono text-[11px] font-medium text-indigo-200">
                        {project.demoNote[locale]}
                      </p>
                    )}

                    <ul
                      role="list"
                      className="mt-4 flex flex-wrap gap-1.5"
                    >
                      {project.tech.slice(0, 4).map((t) => (
                        <li
                          key={t}
                          className="rounded-md border border-white/14 bg-white/[0.05] px-2 py-0.5 font-mono text-[11px] font-medium text-slate-200"
                        >
                          {t}
                        </li>
                      ))}
                      {project.tech.length > 4 && (
                        <li className="rounded-md border border-white/12 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] font-medium text-slate-300">
                          +{project.tech.length - 4}
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* Card Actions */}
                  <div className="flex items-center gap-2 border-t border-white/12 pt-4">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${UI_COPY.projectActions.liveDemo[locale]} — ${project.title}`}
                      className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-sky-400/18 px-3 py-1.5 text-xs font-bold text-sky-100 ring-1 ring-inset ring-sky-400/45 transition-colors hover:bg-sky-400/30 hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{UI_COPY.projectActions.liveDemo[locale]}</span>
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${UI_COPY.projectActions.source[locale]} — ${project.title}`}
                      className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-semibold text-slate-100 transition-colors hover:border-white/30 hover:bg-white/12 hover:text-white"
                    >
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{UI_COPY.projectActions.source[locale]}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`${UI_COPY.projectActions.details[locale]} — ${project.title}`}
                      className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-slate-100 transition-colors hover:border-sky-400/50 hover:bg-sky-400/15 hover:text-sky-100"
                    >
                      <Info className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </SpatialCard>
            </motion.article>
          ))}
        </div>

        {/* Link to Full GitHub */}
        <div className="mt-10 flex justify-center">
          <a
            href={`${PROFILE.githubUrl}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="obsidian-glass inline-flex min-h-11 items-center gap-2 rounded-xl px-5 py-2.5 font-mono text-xs font-semibold text-slate-100 transition-colors hover:border-sky-400/50 hover:text-white"
          >
            <span>{UI_COPY.sections.allReposLink[locale]}</span>
            <ArrowUpRight className="h-4 w-4 text-sky-300" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Native <dialog> for accessible project architecture details */}
      <dialog
        ref={dialogRef}
        className="spatial-dialog"
        aria-labelledby="project-dialog-title"
        onClose={() => setSelectedProject(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            setSelectedProject(null);
          }
        }}
      >
        {selectedProject && (
          <div className="obsidian-glass-strong max-h-[85dvh] overflow-y-auto rounded-2xl p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold text-sky-300">
                  {selectedProject.metricsLabel[locale]} · {selectedProject.year}
                </p>
                <h2
                  id="project-dialog-title"
                  className="mt-1 text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={UI_COPY.projectActions.close[locale]}
                className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-lg border border-white/15 bg-white/8 text-slate-100 transition-colors hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5">
              <BrowserPreview project={selectedProject} tall />
            </div>

            <p className="mt-5 text-sm font-medium leading-relaxed text-slate-100 sm:text-base">
              {selectedProject.summary[locale]}
            </p>

            {selectedProject.demoNote && (
              <p className="mt-3 rounded-lg border border-indigo-400/30 bg-indigo-400/12 px-3.5 py-2 font-mono text-xs font-medium text-indigo-100">
                {selectedProject.demoNote[locale]}
              </p>
            )}

            <div className="mt-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-300">
                {UI_COPY.projectActions.highlightsTitle[locale]}
              </h3>
              <ul className="mt-3 space-y-2 text-sm font-medium text-slate-200">
                {selectedProject.highlights[locale].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-300">
                {UI_COPY.projectActions.techTitle[locale]}
              </h3>
              <ul role="list" className="mt-3 flex flex-wrap gap-2">
                {selectedProject.tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-xs font-medium text-slate-100"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/12 pt-5">
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-sky-400 px-5 py-2 text-sm font-bold text-slate-950 transition-colors hover:bg-sky-300"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>{UI_COPY.projectActions.liveDemo[locale]}</span>
              </a>
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/15"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>{UI_COPY.projectActions.source[locale]}</span>
              </a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
