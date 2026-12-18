"use client";

import React from "react";
import {
  Bot,
  CheckCircle2,
  Code2,
  Globe,
  Network,
  Shield,
  ShoppingBag,
} from "lucide-react";
import { services } from "@/data/portfolio";
import { AppleReveal, SpotlightCard } from "./MotionPrimitives";

const serviceIcons: Record<string, React.ReactNode> = {
  "ai-integration": <Bot className="w-5 h-5" />,
  ecommerce: <ShoppingBag className="w-5 h-5" />,
  "custom-web": <Globe className="w-5 h-5" />,
  "polyglot-dev": <Code2 className="w-5 h-5" />,
  "enterprise-apps": <Shield className="w-5 h-5" />,
  "api-backend": <Network className="w-5 h-5" />,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.06] bg-titanium-950/60"
    >
      <div className="mx-auto max-w-6xl">
        <AppleReveal>
          <p className="text-xs uppercase tracking-[0.22em] text-champagne-300 font-medium mb-3">
            Services
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-gradient-luxury max-w-3xl">
            Any language. AI-integrated. Built for web, commerce &amp; enterprise.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-400 max-w-2xl">
            From AI-powered e-commerce storefronts, custom websites, and web
            apps to mission-critical enterprise systems—delivered cleanly in
            whichever stack fits your goal.
          </p>
        </AppleReveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <AppleReveal key={service.id} delay={idx * 0.05}>
              <SpotlightCard className="p-7 sm:p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="h-12 w-12 rounded-2xl bg-champagne-400/12 border border-champagne-400/25 flex items-center justify-center text-champagne-300">
                      {serviceIcons[service.id]}
                    </div>
                    <span className="font-mono text-xs tracking-widest text-zinc-500">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <ul className="mt-7 pt-6 border-t border-white/[0.07] space-y-2.5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-champagne-300 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </AppleReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
