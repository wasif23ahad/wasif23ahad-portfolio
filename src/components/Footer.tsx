"use client";

import { useSyncExternalStore } from "react";
import { PROFILE } from "@/data/portfolioData";

const SERVER_TIME_PLACEHOLDER = "--:--:--";

function formatDhakaTime(): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return SERVER_TIME_PLACEHOLDER;
  }
}

let cachedDhakaTime = "";

function getClientDhakaTime(): string {
  if (!cachedDhakaTime) {
    cachedDhakaTime = formatDhakaTime();
  }
  return cachedDhakaTime;
}

function getServerDhakaTime(): string {
  return SERVER_TIME_PLACEHOLDER;
}

function subscribeDhakaTime(onStoreChange: () => void): () => void {
  cachedDhakaTime = formatDhakaTime();
  const interval = window.setInterval(() => {
    const next = formatDhakaTime();
    if (next !== cachedDhakaTime) {
      cachedDhakaTime = next;
      onStoreChange();
    }
  }, 1000);
  return () => window.clearInterval(interval);
}

export function Footer() {
  const time = useSyncExternalStore(
    subscribeDhakaTime,
    getClientDhakaTime,
    getServerDhakaTime
  );

  return (
    <footer id="contact" className="bg-surface">
      <div className="max-w-6xl mx-auto px-lg md:px-xl py-xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-lg">
          <div className="flex flex-wrap items-center gap-x-lg gap-y-sm">
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-mono text-mono-sm text-on-surface hover:text-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
            >
              {PROFILE.email}
            </a>
            <a
              href={`tel:${PROFILE.phone}`}
              className="font-mono text-mono-sm text-on-surface-muted hover:text-on-surface tabular-nums transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
            >
              {PROFILE.phone}
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-mono-sm text-on-surface-muted hover:text-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-mono-sm text-on-surface-muted hover:text-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
            >
              LinkedIn
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-lg font-mono text-mono-xs text-on-surface-muted tabular-nums">
            <span>{PROFILE.copyright}</span>
            <span className="flex items-center gap-xs">
              <span className="text-accent">GMT+6</span>
              <span>{time}</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
