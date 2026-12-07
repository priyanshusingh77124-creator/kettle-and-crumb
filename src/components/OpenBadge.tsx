"use client";

import { useSyncExternalStore } from "react";
import { cafe } from "@/data/cafe";
import { openState } from "@/lib/hours";

/** Re-check every minute so the badge flips at opening and closing time. */
function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
}

/** Returns "open|<label>" or "closed|<label>"; a string keeps the snapshot stable between renders. */
function getSnapshot() {
  const s = openState(cafe.hours, cafe.timeZone);
  const t = cafe.openStatus;
  if (s.open) return `open|${t.openUntil.replace("{time}", s.closes)}`;
  if (s.daysAway === 0) return `closed|${t.closedOpensAt.replace("{time}", s.opens)}`;
  const day = s.daysAway === 1 ? t.tomorrow : s.dayName;
  return `closed|${t.closedOpensDay.replace("{day}", day).replace("{time}", s.opens)}`;
}

const getServerSnapshot = () => "";

export function OpenBadge() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [state, label] = snapshot ? snapshot.split("|") : ["", ""];

  return (
    // Fixed height so nothing shifts when the label appears after load
    <p className="flex h-7 items-center gap-2 text-[0.9375rem] font-semibold" aria-live="polite">
      {snapshot && (
        <>
          <span
            aria-hidden="true"
            className={`h-2.5 w-2.5 rounded-full ${
              state === "open" ? "bg-[#15803D] ring-4 ring-[#15803D]/20" : "bg-chai/50"
            }`}
          />
          {label}
        </>
      )}
    </p>
  );
}
