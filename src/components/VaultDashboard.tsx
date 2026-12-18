"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  Eye,
  Globe,
  Laptop,
  Lock,
  LogOut,
  Mail,
  Monitor,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Tablet,
  Trash2,
  Users,
} from "lucide-react";
import { APPLE_EASE } from "./MotionPrimitives";

interface AnalyticsSnapshot {
  storageMode: "upstash-kv" | "file-json" | "memory-ephemeral";
  totalVisits: number;
  uniqueVisitors: number;
  todayVisits: number;
  todayUnique: number;
  dailySeries: Array<{ date: string; visits: number; unique: number }>;
  devices: Record<"Desktop" | "Mobile" | "Tablet" | "Other", number>;
  platforms: Array<{ name: string; count: number }>;
  browsers: Array<{ name: string; count: number }>;
  referrers: Array<{ name: string; count: number }>;
  recentVisits: Array<{
    id: string;
    timestamp: string;
    path: string;
    device: string;
    platform: string;
    browser: string;
    referrer: string;
    location: string;
    isNewVisitor: boolean;
  }>;
  contactMessages: Array<{
    id: string;
    timestamp: string;
    name: string;
    email: string;
    subject: string;
    message: string;
  }>;
  lastUpdated: string | null;
}

export function VaultDashboard({
  initialAuthenticated,
}: {
  initialAuthenticated: boolean;
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [data, setData] = useState<AnalyticsSnapshot | null>(null);
  const [loadingStats, setLoadingStats] = useState(false);
  const [activeTab, setActiveTab] = useState<"analytics" | "messages">(
    "analytics"
  );

  const fetchStats = useCallback(async () => {
    setLoadingStats(true);
    try {
      const res = await fetch("/api/analytics/stats", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (res.ok) {
        const json = (await res.json()) as AnalyticsSnapshot;
        setData(json);
      }
    } finally {
      setLoadingStats(false);
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      fetchStats();
    }
  }, [authenticated, fetchStats]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError("");
    try {
      const res = await fetch("/api/analytics/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        setAuthError(err.error || "Invalid passcode.");
        return;
      }
      setPasscode("");
      setAuthenticated(true);
    } catch {
      setAuthError("Unable to verify passcode.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/analytics/auth", { method: "DELETE" });
    setAuthenticated(false);
    setData(null);
  };

  const handleReset = async () => {
    if (!confirm("Reset visit counters? Contact messages will be preserved.")) {
      return;
    }
    setLoadingStats(true);
    try {
      const res = await fetch("/api/analytics/stats", { method: "DELETE" });
      if (res.ok) {
        setData((await res.json()) as AnalyticsSnapshot);
      }
    } finally {
      setLoadingStats(false);
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 bg-apple-radial">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, ease: APPLE_EASE }}
          className="w-full max-w-md rounded-[2rem] bg-titanium-900/90 apple-border shadow-apple-card p-8 sm:p-10"
        >
          <div className="h-12 w-12 rounded-2xl bg-champagne-400/15 border border-champagne-400/30 flex items-center justify-center text-champagne-300 mb-6">
            <Lock className="w-5 h-5" />
          </div>

          <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-300 font-medium">
            Private Owner Vault
          </p>
          <h1 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
            Portfolio Telemetry
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            This analytics console is hidden from public visitors. Enter your
            owner passcode to view visitor counts and inquiries.
          </p>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="owner-passcode"
                className="block text-xs font-medium text-zinc-400 mb-2"
              >
                Owner Passcode
              </label>
              <input
                id="owner-passcode"
                type="password"
                required
                autoFocus
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-2xl bg-black/60 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-champagne-300/60"
              />
            </div>

            {authError && (
              <p className="text-xs text-rose-400">{authError}</p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-champagne-200 transition-colors disabled:opacity-60"
            >
              {authLoading ? "Verifying..." : "Unlock Vault"}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/[0.08] flex items-center justify-between text-xs text-zinc-500">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Portfolio</span>
            </Link>
            <span>HMAC Protected</span>
          </div>
        </motion.div>
      </div>
    );
  }

  const maxDaily = Math.max(
    1,
    ...(data?.dailySeries.map((d) => d.visits) ?? [1])
  );

  return (
    <div className="min-h-screen bg-black text-white px-4 sm:px-6 py-8 sm:py-12">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-2.5 text-xs text-champagne-300 font-medium uppercase tracking-[0.2em]">
              <ShieldCheck className="w-4 h-4" />
              <span>Owner-Only Analytics</span>
            </div>
            <h1 className="mt-1 font-display text-2xl sm:text-4xl font-semibold text-white">
              Roshan&apos;s Portfolio Insights
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.06] apple-border text-xs font-medium text-zinc-200 hover:bg-white/[0.12] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Portfolio</span>
            </Link>

            <button
              type="button"
              onClick={fetchStats}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.06] apple-border text-xs font-medium text-zinc-200 hover:bg-white/[0.12] transition-colors"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loadingStats ? "animate-spin" : ""}`}
              />
              <span>Refresh</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.06] apple-border text-xs font-medium text-zinc-300 hover:text-rose-300 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Reset Counts</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-champagne-200 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Lock</span>
            </button>
          </div>
        </div>

        {/* Storage Notice if ephemeral */}
        {data?.storageMode === "memory-ephemeral" && (
          <div className="rounded-2xl bg-amber-500/10 border border-amber-400/30 p-4 text-xs text-amber-200">
            Running on read-only serverless memory. Add{" "}
            <code className="font-mono">KV_REST_API_URL</code> and{" "}
            <code className="font-mono">KV_REST_API_TOKEN</code> (Upstash /
            Vercel KV) in environment variables for permanent cloud-wide visitor
            counts across deployments.
          </div>
        )}

        {/* Tabs */}
        <div className="inline-flex gap-1.5 p-1.5 rounded-full bg-titanium-900 apple-border">
          <button
            type="button"
            onClick={() => setActiveTab("analytics")}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
              activeTab === "analytics"
                ? "bg-white text-black"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Visitor Analytics
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("messages")}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors inline-flex items-center gap-2 ${
              activeTab === "messages"
                ? "bg-white text-black"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            <span>Inbox Messages</span>
            <span className="px-1.5 py-0.5 rounded-full bg-champagne-400/20 text-champagne-200 text-[10px] font-mono">
              {data?.contactMessages.length ?? 0}
            </span>
          </button>
        </div>

        {activeTab === "analytics" ? (
          <>
            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="rounded-3xl bg-titanium-900/90 apple-border p-6">
                <div className="flex items-center justify-between text-zinc-400 text-xs mb-3">
                  <span>Total Visits</span>
                  <Eye className="w-4 h-4 text-champagne-300" />
                </div>
                <p className="font-display text-3xl sm:text-4xl font-semibold text-white tabular-nums">
                  {data?.totalVisits ?? 0}
                </p>
                <p className="text-[11px] text-zinc-500 mt-1">
                  All recorded page views
                </p>
              </div>

              <div className="rounded-3xl bg-titanium-900/90 apple-border p-6">
                <div className="flex items-center justify-between text-zinc-400 text-xs mb-3">
                  <span>Unique Visitors</span>
                  <Users className="w-4 h-4 text-sky-400" />
                </div>
                <p className="font-display text-3xl sm:text-4xl font-semibold text-white tabular-nums">
                  {data?.uniqueVisitors ?? 0}
                </p>
                <p className="text-[11px] text-zinc-500 mt-1">
                  Deduplicated daily visitors
                </p>
              </div>

              <div className="rounded-3xl bg-titanium-900/90 apple-border p-6">
                <div className="flex items-center justify-between text-zinc-400 text-xs mb-3">
                  <span>Today&apos;s Visits</span>
                  <Activity className="w-4 h-4 text-emerald-400" />
                </div>
                <p className="font-display text-3xl sm:text-4xl font-semibold text-white tabular-nums">
                  {data?.todayVisits ?? 0}
                </p>
                <p className="text-[11px] text-zinc-500 mt-1">
                  {data?.todayUnique ?? 0} unique today
                </p>
              </div>

              <div className="rounded-3xl bg-titanium-900/90 apple-border p-6">
                <div className="flex items-center justify-between text-zinc-400 text-xs mb-3">
                  <span>Storage Engine</span>
                  <Globe className="w-4 h-4 text-champagne-300" />
                </div>
                <p className="font-mono text-sm font-semibold text-champagne-200 mt-2">
                  {data?.storageMode ?? "loading..."}
                </p>
                <p className="text-[11px] text-zinc-500 mt-2">
                  {data?.lastUpdated
                    ? `Updated ${new Date(data.lastUpdated).toLocaleTimeString()}`
                    : "Waiting for traffic"}
                </p>
              </div>
            </div>

            {/* 14-day Trend + Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 rounded-3xl bg-titanium-900/90 apple-border p-6 sm:p-8">
                <h2 className="text-base font-semibold text-white">
                  14-Day Traffic Trend
                </h2>
                <p className="text-xs text-zinc-400 mt-1">
                  Daily visits across desktop &amp; mobile devices
                </p>

                <div className="mt-8 h-48 flex items-end gap-2">
                  {(data?.dailySeries ?? []).map((day) => {
                    const heightPct = Math.max(
                      6,
                      Math.round((day.visits / maxDaily) * 100)
                    );
                    return (
                      <div
                        key={day.date}
                        className="flex-1 flex flex-col items-center gap-2 group"
                      >
                        <div className="relative w-full flex items-end justify-center h-36">
                          <div
                            title={`${day.date}: ${day.visits} visits (${day.unique} unique)`}
                            style={{ height: `${heightPct}%` }}
                            className="w-full max-w-[26px] rounded-t-lg bg-gradient-to-t from-champagne-500/40 to-champagne-300 group-hover:from-champagne-400 group-hover:to-white transition-all"
                          />
                        </div>
                        <span className="text-[10px] font-mono text-zinc-500 rotate-0">
                          {day.date.slice(5)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-3xl bg-titanium-900/90 apple-border p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="text-base font-semibold text-white mb-4">
                    Devices &amp; Platforms
                  </h2>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-2xl bg-black/50 border border-white/[0.07] p-3.5 text-center">
                      <Monitor className="w-4 h-4 text-champagne-300 mx-auto mb-1.5" />
                      <p className="text-lg font-semibold text-white tabular-nums">
                        {data?.devices.Desktop ?? 0}
                      </p>
                      <p className="text-[11px] text-zinc-400">Desktop</p>
                    </div>
                    <div className="rounded-2xl bg-black/50 border border-white/[0.07] p-3.5 text-center">
                      <Smartphone className="w-4 h-4 text-sky-400 mx-auto mb-1.5" />
                      <p className="text-lg font-semibold text-white tabular-nums">
                        {data?.devices.Mobile ?? 0}
                      </p>
                      <p className="text-[11px] text-zinc-400">Mobile</p>
                    </div>
                    <div className="rounded-2xl bg-black/50 border border-white/[0.07] p-3.5 text-center">
                      <Tablet className="w-4 h-4 text-emerald-400 mx-auto mb-1.5" />
                      <p className="text-lg font-semibold text-white tabular-nums">
                        {data?.devices.Tablet ?? 0}
                      </p>
                      <p className="text-[11px] text-zinc-400">Tablet</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs uppercase tracking-wider text-zinc-400 mb-3">
                    Operating Systems
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {(data?.platforms ?? []).length === 0 ? (
                      <span className="text-xs text-zinc-500">
                        No OS data yet
                      </span>
                    ) : (
                      data?.platforms.map((p) => (
                        <span
                          key={p.name}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-xs text-zinc-200"
                        >
                          <Laptop className="w-3 h-3 text-champagne-300" />
                          <span>{p.name}</span>
                          <span className="font-mono text-zinc-400">
                            {p.count}
                          </span>
                        </span>
                      ))
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs uppercase tracking-wider text-zinc-400 mb-3">
                    Top Referrers
                  </h3>
                  <div className="space-y-2">
                    {(data?.referrers ?? []).slice(0, 4).map((ref) => (
                      <div
                        key={ref.name}
                        className="flex items-center justify-between text-xs"
                      >
                        <span className="text-zinc-300">{ref.name}</span>
                        <span className="font-mono text-zinc-400">
                          {ref.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Visit Log */}
            <div className="rounded-3xl bg-titanium-900/90 apple-border p-6 sm:p-8 overflow-hidden">
              <h2 className="text-base font-semibold text-white mb-4">
                Recent Visitor Activity
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/[0.08] text-zinc-500">
                      <th className="pb-3 pr-4 font-medium">Time</th>
                      <th className="pb-3 pr-4 font-medium">Device</th>
                      <th className="pb-3 pr-4 font-medium">Platform</th>
                      <th className="pb-3 pr-4 font-medium">Browser</th>
                      <th className="pb-3 pr-4 font-medium">Source</th>
                      <th className="pb-3 font-medium">Location</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.05]">
                    {(data?.recentVisits ?? []).length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="py-8 text-center text-zinc-500"
                        >
                          No visits recorded yet. Open the homepage to record
                          the first visit.
                        </td>
                      </tr>
                    ) : (
                      data?.recentVisits.map((visit) => (
                        <tr key={visit.id} className="text-zinc-300">
                          <td className="py-3 pr-4 font-mono text-zinc-400 whitespace-nowrap">
                            {new Date(visit.timestamp).toLocaleString()}
                          </td>
                          <td className="py-3 pr-4">{visit.device}</td>
                          <td className="py-3 pr-4">{visit.platform}</td>
                          <td className="py-3 pr-4">{visit.browser}</td>
                          <td className="py-3 pr-4">{visit.referrer}</td>
                          <td className="py-3">{visit.location}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : (
          /* Contact Messages Inbox */
          <div className="rounded-3xl bg-titanium-900/90 apple-border p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-champagne-300" />
              <h2 className="text-base font-semibold text-white">
                Contact Form Submissions
              </h2>
            </div>

            {(data?.contactMessages ?? []).length === 0 ? (
              <p className="py-10 text-center text-sm text-zinc-500">
                No messages received via the Contact Us form yet.
              </p>
            ) : (
              <div className="space-y-4">
                {data?.contactMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className="rounded-2xl bg-black/50 border border-white/[0.07] p-5 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {msg.name}{" "}
                          <span className="text-zinc-400 font-normal">
                            &lt;{msg.email}&gt;
                          </span>
                        </p>
                        <p className="text-xs text-champagne-200 mt-0.5">
                          {msg.subject}
                        </p>
                      </div>
                      <span className="text-[11px] font-mono text-zinc-500">
                        {new Date(msg.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-300 leading-relaxed pt-2 border-t border-white/[0.05]">
                      {msg.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
