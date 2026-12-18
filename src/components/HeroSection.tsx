"use client";

import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Layers, Mail, ShieldCheck } from "lucide-react";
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

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -45]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 overflow-hidden"
    >
      {/* Breathing Apple-style Radial Ambient Aurora */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(212,175,55,0.20) 0%, rgba(41,151,255,0.12) 45%, transparent 72%)",
        }}
      />

      {/* Subtle Architectural Grid */}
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
        {/* Centered Apple Keynote Hero Copy */}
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
              <span>{profile.name} • Software Developer at LQMS</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 36, filter: "blur(12px)", scale: 0.97 }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
            transition={{ duration: 0.95, delay: 0.08, ease: APPLE_EASE }}
            className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-semibold tracking-[-0.04em] leading-[1.02] text-gradient-luxury"
          >
            Enterprise Precision.
            <br />
            <span className="text-gradient-champagne">
              Crafted for the Web.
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

          {/* Keynote CTAs */}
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

        {/* 3D Scroll-Tilting Apple Hardware Glass Stage */}
        <AppleScrollStage className="mt-14 sm:mt-16">
          <motion.div
            initial={{ opacity: 0, y: 44 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: APPLE_EASE }}
            className="rounded-[2rem] bg-titanium-900/85 apple-border shadow-apple-card overflow-hidden"
          >
            {/* macOS Style Chrome Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 sm:px-8 py-4 border-b border-white/[0.07] bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-600/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-600/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-600/80" />
                </div>
                <div className="h-4 w-px bg-white/10 mx-1 hidden sm:block" />
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-champagne-300" />
                  <span className="text-xs font-medium text-zinc-300">
                    Production Engineering Telemetry
                  </span>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] text-zinc-300">
                <ShieldCheck className="w-3.5 h-3.5 text-champagne-300" />
                <span>AI Integration • Any Language • Web &amp; E-Commerce • .NET / Node</span>
              </div>
            </div>

            {/* Animated Metrics Grid */}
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
                  {/* Animated progress bar */}
                  <div className="h-1 w-full rounded-full bg-white/[0.06] overflow-hidden pt-0">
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
