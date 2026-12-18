"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

export function VisitorTracker() {
  const pathname = usePathname();
  const router = useRouter();
  const trackedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || pathname.startsWith("/vault")) return;
    if (trackedRef.current === pathname) return;
    trackedRef.current = pathname;

    const payload = JSON.stringify({
      path: pathname,
      referrer: typeof document !== "undefined" ? document.referrer : "",
    });

    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {
      // Silently ignore network errors so public UI is never affected
    });
  }, [pathname]);

  // Secret owner shortcut: Ctrl+Shift+V or Alt+Shift+R opens private analytics vault
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "v") ||
        (e.altKey && e.shiftKey && e.key.toLowerCase() === "r")
      ) {
        e.preventDefault();
        router.push("/vault");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router]);

  return null;
}
