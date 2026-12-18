"use client";

import React, { useRef } from "react";
import { useRouter } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { GITHUB_URL, profile } from "@/data/portfolio";

export function Footer() {
  const router = useRouter();
  const tapState = useRef<{ count: number; lastTap: number }>({
    count: 0,
    lastTap: 0,
  });

  // Hidden owner-only gesture: 5 quick taps/clicks on copyright year navigates to /vault
  const handleSecretTap = () => {
    const now = Date.now();
    if (now - tapState.current.lastTap > 2500) {
      tapState.current.count = 1;
    } else {
      tapState.current.count += 1;
    }
    tapState.current.lastTap = now;

    if (tapState.current.count >= 5) {
      tapState.current.count = 0;
      router.push("/vault");
    }
  };

  return (
    <footer className="border-t border-white/[0.08] py-10 px-4 sm:px-6 bg-black">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
        <p className="text-center sm:text-left select-none">
          <span
            onClick={handleSecretTap}
            className="cursor-default"
            title=""
          >
            © {new Date().getFullYear()}
          </span>{" "}
          {profile.name}. Engineered in Kottayam, Kerala.
        </p>

        <div className="flex items-center gap-6">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-200 transition-colors"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-200 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
