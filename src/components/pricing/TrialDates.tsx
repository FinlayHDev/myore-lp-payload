"use client";

import { useEffect, useState } from "react";
import { TRIAL_DAYS } from "@/lib/plans";

/**
 * Today's date, or the day a trial starting today ends, in the reader's own time zone.
 *
 * Filled in after load so a cached page never shows yesterday's date; until then it reads
 * "Today" and "For 14 days", which are true for everyone.
 */
export function TrialDate({ which }: { which: "start" | "end" }) {
  const [label, setLabel] = useState<string | null>(null);
  useEffect(() => {
    const day = new Date();
    if (which === "end") day.setDate(day.getDate() + TRIAL_DAYS);
    setLabel(day.toLocaleDateString("en-GB", { day: "numeric", month: "long" }));
  }, [which]);

  if (which === "start") return <>Today{label ? `, ${label}` : ""}</>;
  return <>{label ? `Until ${label}` : `For ${TRIAL_DAYS} days`}</>;
}
