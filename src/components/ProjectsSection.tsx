"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  FolderGit2,
  Globe,
  Lock,
} from "lucide-react";
import { projects, ProjectItem } from "@/data/portfolio";
import { APPLE_EASE, AppleReveal } from "./MotionPrimitives";

const filterOptions = [
  { id: "all", label: "All Work" },
  { id: "web", label: "Web & Client" },
  { id: "enterprise", label: "Company Systems" },
] as const;

const accentGlowMap: Record<ProjectItem["accent"], string> = {
  champagne:
    "from-champagne-400/20 via-champagne-300/5 to-transparent border-champagne-400/25",
  blue: "from-sky-400/20 via-sky-400/5 to-transparent border-sky-400/25",
  emerald:
    "from-emerald-400/20 via-emerald-400/5 to-transparent border-emerald-400/25",
  titanium:
    "from-zinc-200/15 via-zinc-400/5 to-transparent border-white/15",
};

const badgeTintMap: Record<ProjectItem["accent"], string> = {
  champagne: "bg-champagne-400/12 text-champagne-200 border-champagne-400/25",
  blue: "bg-sky-400/12 text-sky-200 border-sky-400/25",
  emerald: "bg-emerald-400/12 text-emerald-200 border-emerald-400/25",
  titanium: "bg-white/[0.06] text-zinc-200 border-white/15",
};

const previewAccentBar: Record<ProjectItem["accent"], string> = {
  champagne: "from-champagne-300/50 via-champagne-400/25 to-transparent",
  blue: "from-sky-400/50 via-sky-400/20 to-transparent",
  emerald: "from-emerald-400/50 via-emerald-400/20 to-transparent",
  titanium: "from-zinc-300/40 via-zinc-500/15 to-transparent",
};

function SafariMockupPreview({ project }: { project: ProjectItem }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="mb-6 rounded-2xl bg-black/70 border border-white/[0.09] overflow-hidden shadow-inner"
    >
      {/* Safari Traffic Lights + Address Pill */}
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/[0.06] bg-white/[0.02]">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/70" />
          <span className="h-2 w-2 rounded-full bg-amber-300/70" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
        </div>
        <div className="px-3 py-0.5 rounded-full bg-white/[0.05] text-[10px] font-medium text-zinc-400 truncate max-w-[160px]">
          {project.mockupLabel ?? project.title}
        </div>
        <span className="w-6" />
      </div>

      {/* Animated Glass UI Stage */}
      <div className="relative p-3.5 h-24 flex flex-col justify-between overflow-hidden">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${previewAccentBar[project.accent]} opacity-35`}
        />
        <div className="relative z-10 flex items-center justify-between gap-2">
          <div className="h-2.5 w-20 rounded-full bg-white/25" />
          <div className="h-4 w-12 rounded-full bg-white/10 border border-white/15" />
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-2">
          <motion.div
            animate={{ opacity: [0.45, 0.85, 0.45] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            className="h-8 rounded-xl bg-white/[0.07] border border-white/[0.08]"
          />
          <motion.div
            animate={{ opacity: [0.6, 0.95, 0.6] }}
            transition={{
              duration: 3.4,
              delay: 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-8 rounded-xl bg-white/[0.1] border border-white/[0.12]"
          />
          <motion.div
            animate={{ opacity: [0.45, 0.85, 0.45] }}
            transition={{
              duration: 3.4,
              delay: 0.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-8 rounded-xl bg-white/[0.07] border border-white/[0.08]"
          />
        </div>
      </div>
    </motion.div>
  );
}

function EnterpriseArchitecturePreview() {
  return (
    <div className="mb-6 rounded-2xl bg-black/70 border border-white/[0.09] p-3.5 h-[126px] flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
        <span>SYSTEM ARCHITECTURE</span>
        <span className="inline-flex items-center gap-1 text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          PRODUCTION
        </span>
      </div>

      <div className="relative flex items-center justify-between gap-2 px-1">
        <div className="px-2.5 py-2 rounded-xl bg-white/[0.05] border border-white/[0.1] text-[10px] font-mono text-zinc-200">
          API Layer
        </div>

        {/* Pulsing flow connector */}
        <div className="relative flex-1 h-px bg-white/15 overflow-hidden">
          <motion.div
            animate={{ x: ["-100%", "220%"] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            className="h-full w-1/2 bg-gradient-to-r from-transparent via-champagne-300 to-transparent"
          />
        </div>

        <div className="px-2.5 py-2 rounded-xl bg-champagne-400/15 border border-champagne-400/30 text-[10px] font-mono text-champagne-200">
          Core Engine
        </div>

        <div className="relative flex-1 h-px bg-white/15 overflow-hidden">
          <motion.div
            animate={{ x: ["-100%", "220%"] }}
            transition={{
              duration: 2.2,
              delay: 0.9,
              repeat: Infinity,
              ease: "linear",
            }}
            className="h-full w-1/2 bg-gradient-to-r from-transparent via-sky-400 to-transparent"
          />
        </div>

        <div className="px-2.5 py-2 rounded-xl bg-white/[0.05] border border-white/[0.1] text-[10px] font-mono text-zinc-200">
          SQL / DB
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] text-zinc-500">
        <span>Role-Based Security</span>
        <span>Multi-Client Ready</span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<"all" | "web" | "enterprise">("all");

  const filteredProjects = projects.filter((project) => {
    if (filter === "all") return true;
    if (filter === "web") return Boolean(project.featured);
    return Boolean(project.isCompanyProject);
  });

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <AppleReveal>
            <p className="text-xs uppercase tracking-[0.22em] text-champagne-300 font-medium mb-3">
              Selected Projects
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-gradient-luxury max-w-2xl">
              Web platforms, client websites &amp; enterprise architecture.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-zinc-400 max-w-xl">
              Explore live web deployments alongside their GitHub presence, plus
              proprietary enterprise systems built in production environments.
            </p>
          </AppleReveal>

          <AppleReveal delay={0.1}>
            <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-titanium-900 apple-border">
              {filterOptions.map((opt) => {
                const active = filter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFilter(opt.id)}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      active ? "text-black" : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="projects-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-white"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </AppleReveal>
        </div>

        <motion.div
          layout
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                layout
                key={project.id}
                initial={{
                  opacity: 0,
                  y: 28,
                  scale: 0.96,
                  filter: "blur(6px)",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: "blur(0px)",
                }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.05,
                  ease: APPLE_EASE,
                }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col justify-between rounded-[2rem] bg-titanium-900/90 apple-border p-7 sm:p-8 overflow-hidden shadow-apple-card transition-colors duration-300 hover:border-white/25"
              >
                {/* Ambient gradient header wash */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b ${accentGlowMap[project.accent]} opacity-55 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10">
                  {/* Top meta row */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-medium ${badgeTintMap[project.accent]}`}
                    >
                      {project.badge}
                    </span>

                    {project.isCompanyProject ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-400">
                        <Building2 className="w-3 h-3 text-champagne-300" />
                        <span>Enterprise</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-300/90">
                        <Globe className="w-3 h-3" />
                        <span>Live + Git</span>
                      </span>
                    )}
                  </div>

                  {/* Interactive Visual Preview */}
                  {project.isCompanyProject ? (
                    <EnterpriseArchitecturePreview />
                  ) : (
                    <SafariMockupPreview project={project} />
                  )}

                  {/* Category & Title */}
                  <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-400 font-medium">
                    {project.category}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white group-hover:text-champagne-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-zinc-400 mt-1">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-sm text-zinc-300 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <ul className="mt-5 space-y-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs text-zinc-400"
                      >
                        <span className="h-1 w-1 rounded-full bg-champagne-300 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stack & Actions */}
                <div className="relative z-10 mt-7 pt-5 border-t border-white/[0.08]">
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.07] text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.isCompanyProject ? (
                    <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-white/[0.03] border border-white/[0.07] text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-2">
                        <Lock className="w-3.5 h-3.5 text-champagne-300" />
                        <span>Proprietary Company System</span>
                      </span>
                      <span className="font-mono text-[10px] text-zinc-500">
                        NO PUBLIC REPO
                      </span>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2.5">
                      {project.liveUrl && (
                        <motion.a
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-full bg-white text-black text-xs font-semibold hover:bg-champagne-200 transition-colors"
                        >
                          <Globe className="w-3.5 h-3.5" />
                          <span>Live Website</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </motion.a>
                      )}

                      {project.githubUrl && (
                        <motion.a
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-full bg-white/[0.06] border border-white/[0.12] text-white text-xs font-medium hover:bg-white/[0.14] transition-colors"
                        >
                          <FolderGit2 className="w-3.5 h-3.5 text-champagne-300" />
                          <span>GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </motion.a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
