"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Bot,
  Cpu,
  Globe,
  Layers,
  Mail,
  ShieldCheck,
} from "lucide-react";
import {
  GITHUB_URL,
  LINKEDIN_URL,
  impactMetrics,
  profile,
} from "@/data/portfolio";
import { BrandLogo } from "./BrandLogo";
import {
  APPLE_EASE,
  AnimatedCounter,
  AppleScrollStage,
} from "./MotionPrimitives";

const domainPillars = [
  {
    id: "enterprise",
    label: "Enterprise & SI",
    icon: ShieldCheck,
    headline: "LIMS • QMS • CRM • System Integration",
    summary:
      "Production enterprise engineering at LQMS Software Solutions—automating multi-system workflows and supporting UAE international client deployments.",
    tags: ["ASP.NET Core", "C#", "VB.NET", "MS SQL Server", "REST APIs"],
  },
  {
    id: "ai",
    label: "AI Integration",
    icon: Bot,
    headline: "LLM Workflows • Smart Assistants • Automation",
    summary:
      "Embedding practical AI capabilities directly into web apps, customer portals, and business pipelines to cut manual effort and accelerate decisions.",
    tags: ["AI Chatbots", "LLM APIs", "Smart Search", "Workflow Automation"],
  },
  {
    id: "commerce",
    label: "Web & E-Commerce",
    icon: Globe,
    headline: "Storefronts • Client Websites • Web Apps",
    summary:
      "Crafting fast, conversion-focused e-commerce platforms, bespoke commercial websites, and interactive full-stack web apps built for every screen.",
    tags: ["Next.js", "React", "E-Commerce", "Framer Motion", "Responsive UI"],
  },
  {
    id: "polyglot",
    label: "Any-Language Stack",
    icon: Cpu,
    headline: "Polyglot Backend • PostgreSQL • Docker",
    summary:
      "Adaptable across any programming language or runtime required—architecting modular APIs, tuned relational databases, and containerized deployments.",
    tags: ["Node.js", "TypeScript", "Python", "PostgreSQL", "Docker", "Azure"],
  },
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activePillar, setActivePillar] = useState<string>("enterprise");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -42]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);

  const currentPillar =
    domainPillars.find((p) => p.id === activePillar) ?? domainPillars[0];

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 overflow-hidden"
    >
      {/* Breathing Ambient Radial Aurora */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.48, 0.78, 0.48],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(212,175,55,0.22) 0%, rgba(41,151,255,0.10) 48%, transparent 74%)",
        }}
      />

      {/* Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 75% 60% at 50% 25%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 60% at 50% 25%, black 35%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl w-full">
        {/* Centered Signature Identity Copy */}
        <motion.div
          style={{ y: headlineY, opacity: headlineOpacity }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: APPLE_EASE }}
            className="flex flex-col items-center gap-4 mb-7"
          >
            <BrandLogo className="h-14 w-14 rounded-2xl shadow-champagne-glow" />
            <div className="inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.05] apple-border text-xs sm:text-[13px] text-zinc-200 backdrop-blur-xl">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>
                {profile.name} • Kottayam, Kerala • Software Developer
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 36, filter: "blur(12px)", scale: 0.97 }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
            transition={{ duration: 0.95, delay: 0.08, ease: APPLE_EASE }}
            className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-semibold tracking-[-0.04em] leading-[1.03] text-gradient-luxury"
          >
            Systems Built to Scale.
            <br />
            <span className="text-gradient-champagne">
              Experiences Built to Last.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.85, delay: 0.22, ease: APPLE_EASE }}
            className="mt-6 text-base sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed"
          >
            I&apos;m{" "}
            <span className="text-white font-medium">{profile.name}</span> — a
            polyglot Software Developer building{" "}
            <span className="text-zinc-200">
              AI-integrated websites, web apps, e-commerce platforms
            </span>{" "}
            &amp; mission-critical{" "}
            <span className="text-zinc-200">LIMS, QMS, CRM &amp; SI</span>{" "}
            systems across any language or stack.
          </motion.p>

          {/* Direct Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease: APPLE_EASE }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
          >
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-champagne-200 transition-colors shadow-[0_0_40px_rgba(255,255,255,0.2)]"
            >
              <span>View Selected Work</span>
              <ArrowDownRight className="w-4 h-4" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.06] text-white apple-border font-medium text-sm hover:bg-white/[0.12] transition-colors"
            >
              <span>Contact Me</span>
            </motion.a>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-zinc-300 hover:text-champagne-200 transition-colors"
            >
              <Mail className="w-4 h-4 text-champagne-300" />
              <span>{profile.email}</span>
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-zinc-300 hover:text-champagne-200 transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-zinc-400 hover:text-white transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        </motion.div>

        {/* Bespoke Roshan Interactive Engineering Console (Scroll-Tilted 3D Stage) */}
        <AppleScrollStage className="mt-14 sm:mt-16">
          <motion.div
            initial={{ opacity: 0, y: 44 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: APPLE_EASE }}
            className="rounded-[2rem] bg-titanium-900/90 apple-border shadow-apple-card overflow-hidden"
          >
            {/* Interactive Domain Selector Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 px-6 sm:px-8 py-4 border-b border-white/[0.07] bg-white/[0.02]">
              <div className="flex items-center gap-2.5">
                <span className="h-7 w-7 rounded-xl bg-champagne-400/15 border border-champagne-400/30 flex items-center justify-center text-champagne-300">
                  <Layers className="w-3.5 h-3.5" />
                </span>
                <span className="text-xs font-mono uppercase tracking-[0.16em] text-zinc-300">
                  Roshan&apos;s Engineering Blueprint
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {domainPillars.map((pillar) => {
                  const Icon = pillar.icon;
                  const active = activePillar === pillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActivePillar(pillar.id)}
                      className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                        active ? "text-black" : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-pillar-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-full bg-champagne-200"
                        />
                      )}
                      <Icon className="relative z-10 w-3.5 h-3.5" />
                      <span className="relative z-10">{pillar.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Pillar Spotlight */}
            <div className="px-6 sm:px-9 pt-6 pb-6 border-b border-white/[0.06] bg-black/25">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPillar.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: APPLE_EASE }}
                  className="flex flex-col lg:flex-row lg:items-center justify-between gap-5"
                >
                  <div className="space-y-1.5 max-w-2xl">
                    <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-champagne-300">
                      {currentPillar.headline}
                    </p>
                    <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                      {currentPillar.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 lg:justify-end">
                    {currentPillar.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.09] text-xs font-mono text-zinc-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Verified CV Impact Metrics */}
            <div className="p-6 sm:p-9 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {impactMetrics.map((metric, idx) => (
                <div key={metric.label} className="space-y-2">
                  <div className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
                    <AnimatedCounter
                      value={metric.value}
                      suffix={metric.suffix}
                    />
                  </div>
                  <p className="text-sm font-medium text-champagne-200">
                    {metric.label}
                  </p>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {metric.detail}
                  </p>
                  <div className="h-1 w-full rounded-full bg-white/[0.06] overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: metric.fill / 100 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1.1,
                        delay: 0.25 + idx * 0.1,
                        ease: APPLE_EASE,
                      }}
                      className="h-full origin-left rounded-full bg-gradient-to-r from-champagne-400 to-champagne-200"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </AppleScrollStage>
      </div>
    </section>
  );
}
