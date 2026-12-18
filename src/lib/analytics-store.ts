import crypto from "crypto";
import fs from "fs/promises";
import path from "path";

export type StorageMode = "upstash-kv" | "file-json" | "memory-ephemeral";

export interface VisitRecord {
  id: string;
  timestamp: string;
  path: string;
  device: "Desktop" | "Mobile" | "Tablet" | "Other";
  platform: string;
  browser: string;
  referrer: string;
  location: string;
  isNewVisitor: boolean;
}

export interface ContactMessageRecord {
  id: string;
  timestamp: string;
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface AnalyticsState {
  totalVisits: number;
  uniqueVisitors: number;
  dailyCounts: Record<string, { visits: number; unique: number }>;
  devices: Record<"Desktop" | "Mobile" | "Tablet" | "Other", number>;
  platforms: Record<string, number>;
  browsers: Record<string, number>;
  referrers: Record<string, number>;
  visitorHashesByDay: Record<string, string[]>;
  recentVisits: VisitRecord[];
  contactMessages: ContactMessageRecord[];
  lastUpdated: string | null;
}

const DEFAULT_STATE = (): AnalyticsState => ({
  totalVisits: 0,
  uniqueVisitors: 0,
  dailyCounts: {},
  devices: { Desktop: 0, Mobile: 0, Tablet: 0, Other: 0 },
  platforms: {},
  browsers: {},
  referrers: {},
  visitorHashesByDay: {},
  recentVisits: [],
  contactMessages: [],
  lastUpdated: null,
});

const DATA_FILE = path.join(process.cwd(), "data", "portfolio-analytics.json");
const KV_KEY = "roshan_portfolio_analytics_v1";

// In-memory store fallback when filesystem is read-only and KV isn't attached
const globalForAnalytics = globalThis as unknown as {
  __roshanPortfolioAnalytics?: AnalyticsState;
};

function getKvConfig(): { url: string; token: string } | null {
  const url =
    process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token =
    process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    return { url: url.replace(/\/+$/, ""), token };
  }
  return null;
}

async function readFromKv(
  kv: { url: string; token: string }
): Promise<AnalyticsState | null> {
  const res = await fetch(`${kv.url}/get/${KV_KEY}`, {
    headers: { Authorization: `Bearer ${kv.token}` },
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`KV read failed: ${res.status}`);
  }
  const data = (await res.json()) as { result?: string | null };
  if (!data.result) return null;
  let parsed: unknown = JSON.parse(data.result);
  if (typeof parsed === "string") {
    parsed = JSON.parse(parsed);
  }
  return { ...DEFAULT_STATE(), ...(parsed as AnalyticsState) };
}

async function writeToKv(
  kv: { url: string; token: string },
  state: AnalyticsState
): Promise<void> {
  const res = await fetch(kv.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${kv.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(["SET", KV_KEY, JSON.stringify(state)]),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`KV write failed: ${res.status}`);
  }
}

async function loadState(): Promise<{
  state: AnalyticsState;
  mode: StorageMode;
}> {
  const kv = getKvConfig();
  if (kv) {
    try {
      const existing = await readFromKv(kv);
      return { state: existing ?? DEFAULT_STATE(), mode: "upstash-kv" };
    } catch {
      // Fallback below
    }
  }

  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as AnalyticsState;
    return {
      state: { ...DEFAULT_STATE(), ...parsed },
      mode: "file-json",
    };
  } catch {
    if (!globalForAnalytics.__roshanPortfolioAnalytics) {
      globalForAnalytics.__roshanPortfolioAnalytics = DEFAULT_STATE();
    }
    // Test if filesystem is writable
    try {
      await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
      return {
        state: globalForAnalytics.__roshanPortfolioAnalytics,
        mode: "file-json",
      };
    } catch {
      return {
        state: globalForAnalytics.__roshanPortfolioAnalytics,
        mode: "memory-ephemeral",
      };
    }
  }
}

async function saveState(
  state: AnalyticsState,
  mode: StorageMode
): Promise<StorageMode> {
  globalForAnalytics.__roshanPortfolioAnalytics = state;

  if (mode === "upstash-kv") {
    const kv = getKvConfig();
    if (kv) {
      await writeToKv(kv, state);
      return "upstash-kv";
    }
  }

  if (mode === "file-json") {
    try {
      await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
      await fs.writeFile(DATA_FILE, JSON.stringify(state, null, 2), "utf8");
      return "file-json";
    } catch {
      return "memory-ephemeral";
    }
  }

  return "memory-ephemeral";
}

export function parseUserAgent(ua: string): {
  device: "Desktop" | "Mobile" | "Tablet" | "Other";
  platform: string;
  browser: string;
} {
  const lower = ua.toLowerCase();

  let device: "Desktop" | "Mobile" | "Tablet" | "Other" = "Desktop";
  if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(ua)) {
    device = "Tablet";
  } else if (/mobile|iphone|ipod|android|blackberry|iemobile|opera mini/i.test(ua)) {
    device = "Mobile";
  } else if (!ua || /bot|crawler|spider/i.test(lower)) {
    device = "Other";
  }

  let platform = "Other";
  if (/iphone|ipad|ipod/i.test(ua)) platform = "iOS";
  else if (/android/i.test(ua)) platform = "Android";
  else if (/mac os x|macintosh/i.test(ua)) platform = "macOS";
  else if (/windows/i.test(ua)) platform = "Windows";
  else if (/linux/i.test(ua)) platform = "Linux";

  let browser = "Other";
  if (/edg\//i.test(ua)) browser = "Edge";
  else if (/opr\//i.test(ua) || /opera/i.test(ua)) browser = "Opera";
  else if (/chrome|crios/i.test(ua)) browser = "Chrome";
  else if (/safari/i.test(ua) && !/chrome|crios/i.test(ua)) browser = "Safari";
  else if (/firefox|fxios/i.test(ua)) browser = "Firefox";

  return { device, platform, browser };
}

function normalizeReferrer(raw: string | undefined): string {
  if (!raw || raw.trim() === "") return "Direct";
  try {
    const url = new URL(raw);
    return url.hostname.replace(/^www\./, "") || "Direct";
  } catch {
    return "Direct";
  }
}

export async function recordVisit(params: {
  ip: string;
  userAgent: string;
  path: string;
  referrer?: string;
  location?: string;
}): Promise<void> {
  const { state, mode } = await loadState();
  const now = new Date();
  const dayKey = now.toISOString().slice(0, 10);

  const { device, platform, browser } = parseUserAgent(params.userAgent);
  const refHost = normalizeReferrer(params.referrer);

  // Privacy-preserving daily visitor hash
  const visitorHash = crypto
    .createHash("sha256")
    .update(`${dayKey}:${params.ip}:${params.userAgent}`)
    .digest("hex")
    .slice(0, 16);

  const dayHashes = state.visitorHashesByDay[dayKey] ?? [];
  const isNewVisitorToday = !dayHashes.includes(visitorHash);

  // Check if seen in any recent day stored
  const seenBefore = Object.values(state.visitorHashesByDay).some((list) =>
    list.includes(visitorHash)
  );

  state.totalVisits += 1;
  if (!seenBefore) {
    state.uniqueVisitors += 1;
  }

  if (!state.dailyCounts[dayKey]) {
    state.dailyCounts[dayKey] = { visits: 0, unique: 0 };
  }
  state.dailyCounts[dayKey].visits += 1;
  if (isNewVisitorToday) {
    state.dailyCounts[dayKey].unique += 1;
    state.visitorHashesByDay[dayKey] = [...dayHashes, visitorHash];
  }

  // Prune visitorHashesByDay older than 30 days to keep payload compact
  const sortedDays = Object.keys(state.visitorHashesByDay).sort();
  if (sortedDays.length > 30) {
    for (const oldDay of sortedDays.slice(0, sortedDays.length - 30)) {
      delete state.visitorHashesByDay[oldDay];
    }
  }

  state.devices[device] = (state.devices[device] ?? 0) + 1;
  state.platforms[platform] = (state.platforms[platform] ?? 0) + 1;
  state.browsers[browser] = (state.browsers[browser] ?? 0) + 1;
  state.referrers[refHost] = (state.referrers[refHost] ?? 0) + 1;

  const visit: VisitRecord = {
    id: crypto.randomUUID(),
    timestamp: now.toISOString(),
    path: params.path || "/",
    device,
    platform,
    browser,
    referrer: refHost,
    location: params.location || "Unknown",
    isNewVisitor: !seenBefore,
  };

  state.recentVisits = [visit, ...state.recentVisits].slice(0, 60);
  state.lastUpdated = now.toISOString();

  await saveState(state, mode);
}

export async function recordContactMessage(params: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<ContactMessageRecord> {
  const { state, mode } = await loadState();
  const entry: ContactMessageRecord = {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    name: params.name.trim().slice(0, 120),
    email: params.email.trim().slice(0, 160),
    subject: params.subject.trim().slice(0, 180) || "Portfolio Inquiry",
    message: params.message.trim().slice(0, 2500),
  };

  state.contactMessages = [entry, ...(state.contactMessages ?? [])].slice(0, 50);
  state.lastUpdated = entry.timestamp;
  await saveState(state, mode);
  return entry;
}

export async function getOwnerAnalyticsSnapshot(): Promise<{
  storageMode: StorageMode;
  totalVisits: number;
  uniqueVisitors: number;
  todayVisits: number;
  todayUnique: number;
  dailySeries: Array<{ date: string; visits: number; unique: number }>;
  devices: AnalyticsState["devices"];
  platforms: Array<{ name: string; count: number }>;
  browsers: Array<{ name: string; count: number }>;
  referrers: Array<{ name: string; count: number }>;
  recentVisits: VisitRecord[];
  contactMessages: ContactMessageRecord[];
  lastUpdated: string | null;
}> {
  const { state, mode } = await loadState();
  const todayKey = new Date().toISOString().slice(0, 10);
  const todayStats = state.dailyCounts[todayKey] ?? { visits: 0, unique: 0 };

  // Build 14-day series
  const dailySeries: Array<{ date: string; visits: number; unique: number }> = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setUTCDate(d.getUTCDate() - i);
    const key = d.toISOString().slice(0, 10);
    const entry = state.dailyCounts[key] ?? { visits: 0, unique: 0 };
    dailySeries.push({ date: key, visits: entry.visits, unique: entry.unique });
  }

  const sortRecord = (rec: Record<string, number>) =>
    Object.entries(rec)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

  return {
    storageMode: mode,
    totalVisits: state.totalVisits,
    uniqueVisitors: state.uniqueVisitors,
    todayVisits: todayStats.visits,
    todayUnique: todayStats.unique,
    dailySeries,
    devices: state.devices,
    platforms: sortRecord(state.platforms),
    browsers: sortRecord(state.browsers),
    referrers: sortRecord(state.referrers),
    recentVisits: state.recentVisits,
    contactMessages: state.contactMessages ?? [],
    lastUpdated: state.lastUpdated,
  };
}

export async function resetAnalyticsStats(): Promise<void> {
  const { state, mode } = await loadState();
  const fresh = DEFAULT_STATE();
  // Preserve contact messages when resetting visit counters
  fresh.contactMessages = state.contactMessages ?? [];
  await saveState(fresh, mode);
}
