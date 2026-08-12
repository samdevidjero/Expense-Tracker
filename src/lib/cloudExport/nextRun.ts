import type { ScheduleFrequency } from "@/lib/cloudExport/types";

const DAY_MS = 24 * 60 * 60 * 1000;

export function computeNextRun(createdAt: string, frequency: ScheduleFrequency): Date {
  const created = new Date(createdAt);
  const next = new Date(created);
  next.setHours(9, 0, 0, 0);
  if (next <= created) {
    if (frequency === "daily") next.setTime(next.getTime() + DAY_MS);
    else if (frequency === "weekly") next.setTime(next.getTime() + 7 * DAY_MS);
    else next.setMonth(next.getMonth() + 1);
  }
  return next;
}

export function formatNextRun(date: Date): string {
  const now = new Date();
  const diffMs = date.getTime() - now.getTime();
  const diffHours = Math.round(diffMs / (60 * 60 * 1000));

  if (diffHours < 1) return "Within the hour";
  if (diffHours < 24) return `In ${diffHours}h, ${date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`;
  const diffDays = Math.round(diffHours / 24);
  return `In ${diffDays}d — ${date.toLocaleDateString("en-US", { month: "short", day: "numeric" })}, ${date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`;
}
