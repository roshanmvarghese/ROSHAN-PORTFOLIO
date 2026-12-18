"use client";

import React from "react";
import { Award, Briefcase, GraduationCap, MapPin, Sparkles } from "lucide-react";
import { education, experience, leadership, profile } from "@/data/portfolio";
import { AppleReveal, SpotlightCard } from "./MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl">
        <AppleReveal>
          <p className="text-xs uppercase tracking-[0.22em] text-champagne-300 font-medium mb-3">
            About Me
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-gradient-luxury max-w-3xl">
            Built in enterprise operations.
            <br />
            Obsessed with architectural clarity.
          </h2>
        </AppleReveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Narrative + Experience */}
          <AppleReveal delay={0.05} className="lg:col-span-7">
            <SpotlightCard className="p-7 sm:p-9 h-full">
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400">
                  <MapPin className="w-3.5 h-3.5 text-champagne-300" />
                  {profile.location}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-[11px] font-medium text-champagne-200">
                  May 2024 – Present
                </span>
              </div>

              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
                {profile.summary}
              </p>

              <div className="mt-8 pt-8 border-t border-white/[0.07]">
                <div className="flex items-center gap-2.5 mb-5">
                  <Briefcase className="w-4 h-4 text-champagne-300" />
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-zinc-200">
                    Professional Experience
                  </h3>
                </div>

                {experience.map((exp) => (
                  <div key={exp.company} className="space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h4 className="text-xl font-semibold text-white">
                          {exp.role}
                        </h4>
                        <p className="text-sm text-champagne-200">
                          {exp.company} • {exp.location}
                        </p>
                      </div>
                      <span className="text-xs font-mono text-zinc-400">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="space-y-2.5 pt-2">
                      {exp.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-sm text-zinc-400 leading-relaxed"
                        >
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-champagne-400 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </AppleReveal>

          {/* Education + Leadership + Cloud Focus */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <AppleReveal delay={0.12}>
              <SpotlightCard className="p-7 sm:p-8">
                <div className="flex items-center gap-2.5 mb-5">
                  <GraduationCap className="w-4 h-4 text-champagne-300" />
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-zinc-200">
                    Education
                  </h3>
                </div>

                <div className="space-y-5">
                  {education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="pb-4 last:pb-0 border-b last:border-b-0 border-white/[0.06]"
                    >
                      <h4 className="text-base font-semibold text-white">
                        {edu.degree}
                      </h4>
                      <p className="text-sm text-zinc-400 mt-0.5">
                        {edu.institution}
                      </p>
                      <div className="mt-2 flex items-center justify-between text-xs font-mono text-zinc-500">
                        <span>{edu.period}</span>
                        <span className="text-champagne-200">{edu.detail}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </AppleReveal>

            <AppleReveal delay={0.18}>
              <SpotlightCard className="p-7 sm:p-8">
                <div className="flex items-center gap-2.5 mb-5">
                  <Award className="w-4 h-4 text-champagne-300" />
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-zinc-200">
                    Leadership &amp; Community
                  </h3>
                </div>

                <div className="space-y-4">
                  {leadership.map((item) => (
                    <div key={item.title}>
                      <p className="text-sm font-semibold text-white">
                        {item.title}
                      </p>
                      <p className="text-xs text-zinc-400 mt-0.5 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-white/[0.07] flex items-start gap-2.5 text-xs text-zinc-300">
                  <Sparkles className="w-4 h-4 text-champagne-300 shrink-0 mt-0.5" />
                  <span>
                    Actively advancing cloud architecture on{" "}
                    <strong className="text-white font-medium">
                      Microsoft Azure
                    </strong>{" "}
                    &amp; distributed backend systems.
                  </span>
                </div>
              </SpotlightCard>
            </AppleReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
