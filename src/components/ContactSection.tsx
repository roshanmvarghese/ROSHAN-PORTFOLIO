"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GITHUB_URL, profile } from "@/data/portfolio";
import { APPLE_EASE, AppleReveal, SpotlightCard } from "./MotionPrimitives";

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(
    null
  );
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const copyValue = async (text: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong.");
        return;
      }
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please reach out directly via email.");
    }
  };

  return (
    <section
      id="contact"
      className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl">
        <AppleReveal>
          <p className="text-xs uppercase tracking-[0.22em] text-champagne-300 font-medium mb-3">
            Contact Us
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-gradient-luxury max-w-3xl">
            Let&apos;s architect something extraordinary together.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-400 max-w-2xl">
            Available for enterprise software consulting, custom web
            development, system integrations, and full-stack engineering roles.
          </p>
        </AppleReveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Direct Channels */}
          <AppleReveal delay={0.05} className="lg:col-span-5">
            <div className="space-y-4 h-full flex flex-col justify-between">
              <SpotlightCard className="p-7 space-y-5">
                {/* Email */}
                <div className="flex items-start justify-between gap-3 pb-5 border-b border-white/[0.07]">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="h-10 w-10 rounded-2xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-champagne-300 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wider text-zinc-500">
                        Email
                      </p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="text-sm sm:text-base font-medium text-white hover:text-champagne-200 transition-colors break-all"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue(profile.email, "email")}
                    aria-label="Copy email address"
                    className="p-2 rounded-full bg-white/[0.05] hover:bg-white/[0.12] text-zinc-300 transition-colors shrink-0"
                  >
                    {copiedField === "email" ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-start justify-between gap-3 pb-5 border-b border-white/[0.07]">
                  <div className="flex items-start gap-3.5">
                    <div className="h-10 w-10 rounded-2xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-champagne-300 shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-zinc-500">
                        Phone
                      </p>
                      <a
                        href={`tel:+91${profile.phone}`}
                        className="text-sm sm:text-base font-medium text-white hover:text-champagne-200 transition-colors"
                      >
                        {profile.phoneFormatted}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue(profile.phone, "phone")}
                    aria-label="Copy phone number"
                    className="p-2 rounded-full bg-white/[0.05] hover:bg-white/[0.12] text-zinc-300 transition-colors shrink-0"
                  >
                    {copiedField === "phone" ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3.5">
                  <div className="h-10 w-10 rounded-2xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-champagne-300 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-zinc-500">
                      Location
                    </p>
                    <p className="text-sm sm:text-base font-medium text-white">
                      {profile.location}
                    </p>
                  </div>
                </div>
              </SpotlightCard>

              {/* Social Links */}
              <div className="grid grid-cols-2 gap-4">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-3xl bg-titanium-900/90 apple-border p-5 flex items-center justify-between hover:border-white/25 transition-all"
                >
                  <div>
                    <p className="text-xs text-zinc-500">Code</p>
                    <p className="text-sm font-semibold text-white group-hover:text-champagne-200 transition-colors">
                      GitHub
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" />
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-3xl bg-titanium-900/90 apple-border p-5 flex items-center justify-between hover:border-white/25 transition-all"
                >
                  <div>
                    <p className="text-xs text-zinc-500">Network</p>
                    <p className="text-sm font-semibold text-white group-hover:text-champagne-200 transition-colors">
                      LinkedIn
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>
          </AppleReveal>

          {/* Inquiry Form */}
          <AppleReveal delay={0.12} className="lg:col-span-7">
            <SpotlightCard className="p-7 sm:p-9 h-full">
              {status === "sent" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: APPLE_EASE }}
                  className="h-full min-h-[320px] flex flex-col items-center justify-center text-center px-4"
                >
                  <div className="h-14 w-14 rounded-full bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400 mb-4">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    Message Received
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400 max-w-md">
                    Thank you for reaching out. Roshan will review your inquiry
                    and respond shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 px-6 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] text-xs font-medium text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-zinc-300 mb-2"
                      >
                        Your Name <span className="text-champagne-300">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        aria-required="true"
                        value={form.name}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, name: e.target.value }))
                        }
                        placeholder="Alex Thomas"
                        className="w-full rounded-2xl bg-black/50 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-champagne-300/60 transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-zinc-300 mb-2"
                      >
                        Email Address <span className="text-champagne-300">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        aria-required="true"
                        value={form.email}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, email: e.target.value }))
                        }
                        placeholder="alex@company.com"
                        className="w-full rounded-2xl bg-black/50 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-champagne-300/60 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-zinc-400 mb-2"
                    >
                      Project / Inquiry Topic
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, subject: e.target.value }))
                      }
                      placeholder="Enterprise System, E-Commerce, AI App, or Website"
                      className="w-full rounded-2xl bg-black/50 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-champagne-300/60 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-zinc-400 mb-2"
                    >
                      Message <span className="text-zinc-500">(Optional)</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, message: e.target.value }))
                      }
                      placeholder="Tell me about your timeline, goals, or technical requirements..."
                      className="w-full rounded-2xl bg-black/50 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-champagne-300/60 transition-colors resize-none"
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-xs text-rose-400">{errorMsg}</p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-zinc-500">
                      <span className="text-champagne-300">*</span> Name &amp; Email are required. Direct delivery to Roshan&apos;s inbox.
                    </p>
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-champagne-200 disabled:opacity-60 transition-all duration-200"
                    >
                      <span>
                        {status === "submitting"
                          ? "Sending..."
                          : "Send Message"}
                      </span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              )}
            </SpotlightCard>
          </AppleReveal>
        </div>
      </div>
    </section>
  );
}
