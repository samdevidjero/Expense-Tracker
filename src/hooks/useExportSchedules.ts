"use client";

import { useCallback } from "react";
import { useLocalStorageState } from "@/hooks/useLocalStorageState";
import { generateId } from "@/lib/utils";
import type { ScheduleEntry } from "@/lib/cloudExport/types";

const KEY = "expense-tracker:export-schedules:v1";

export function useExportSchedules() {
  const [schedules, setSchedules] = useLocalStorageState<ScheduleEntry[]>(KEY, []);

  const addSchedule = useCallback(
    (schedule: Omit<ScheduleEntry, "id" | "createdAt" | "enabled">) => {
      const full: ScheduleEntry = {
        ...schedule,
        id: generateId(),
        enabled: true,
        createdAt: new Date().toISOString(),
      };
      setSchedules((prev) => [full, ...prev]);
    },
    [setSchedules]
  );

  const toggleSchedule = useCallback(
    (id: string) => {
      setSchedules((prev) => prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)));
    },
    [setSchedules]
  );

  const removeSchedule = useCallback(
    (id: string) => {
      setSchedules((prev) => prev.filter((s) => s.id !== id));
    },
    [setSchedules]
  );

  return { schedules, addSchedule, toggleSchedule, removeSchedule };
}
