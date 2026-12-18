"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Code2,
  Database,
  Globe,
  Server,
  Workflow,
} from "lucide-react";
import { skillCategories } from "@/data/portfolio";
import { APPLE_EASE, AppleReveal, SpotlightCard } from "./MotionPrimitives";

const categoryIcons: Record<string, React.ReactNode> = {
  "Polyglot Languages": <Code2 className="w-5 h-5" />,
  "AI & Intelligent Systems": <Bot className="w-5 h-5" />,
  "Web, Apps & E-Commerce": <Globe className="w-5 h-5" />,
  Databases: <Database className="w-5 h-5" />,
  "DevOps & Tooling": <Server className="w-5 h-5" />,
  "Architecture & Practices": <Workflow className="w-5 h-5" />,
};

const marqueeSkills = [
  "Any-Language Polyglot",
  "AI & LLM Integration",
  "E-Commerce Platforms",
  "Websites & Web Apps",
  "ASP.NET Core",
  "C#",
  "VB.NET",
  "Node.js",
  "TypeScript",
  "Python",
  "PostgreSQL",
  "MS SQL Server",
  "Docker",
  "REST APIs",
  "LIMS • QMS • CRM",
  "Microsoft Azure",
];

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const filterTabs = ["All", ...skillCategories.map((c) => c.title)];

  const visibleCategories =
    activeCategory === "All"
      ? skillCategories
      : skillCategories.filter((c) => c.title === activeCategory);

  return (
    <section
      id="expertise"
      className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.06] bg-titanium-950/60 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <AppleReveal>
            <p className="text-xs uppercase tracking-[0.22em] text-champagne-300 font-medium mb-3">
              Skills &amp; Expertise
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-gradient-luxury max-w-2xl">
              Full-stack capability from database kernel to glass UI.
            </h2>
          </AppleReveal>

          {/* Apple Segmented Filter Control */}
          <AppleReveal delay={0.1}>
            <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-titanium-900 apple-border">
              {filterTabs.map((tab) => {
                const isActive = activeCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveCategory(tab)}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-black"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skills-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-white"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </AppleReveal>
        </div>

        {/* Continuous Framer Motion Tech Marquee */}
        <div
          aria-hidden="true"
          className="mt-10 relative overflow-hidden py-3 border-y border-white/[0.06]"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
        >
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="flex items-center gap-6 w-max"
          >
            {[...marqueeSkills, ...marqueeSkills].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-3 text-xs sm:text-sm font-mono text-zinc-400 whitespace-nowrap"
              >
                <span className="h-1 w-1 rounded-full bg-champagne-400" />
                <span>{item}</span>
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {visibleCategories.map((category, idx) => (
            <motion.div
              layout
              key={category.title}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.06,
                ease: APPLE_EASE,
              }}
              className=""
            >
              <SpotlightCard className="p-7 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="h-11 w-11 rounded-2xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-champagne-300">
                      {categoryIcons[category.title]}
                    </div>
                    <span className="px-3 py-1 rounded-full bg-champagne-400/10 border border-champagne-400/25 text-[11px] font-medium text-champagne-200">
                      {category.highlight}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-white">
                    {category.title}
                  </h3>
                  <p className="text-sm text-zinc-400 mt-1">
                    {category.subtitle}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05, y: -1 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 22,
                      }}
                      className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-zinc-200 hover:border-champagne-300/40 hover:bg-white/[0.08] transition-colors cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
