"use client";

import { useCallback } from "react";
import { useLocalStorageState } from "@/hooks/useLocalStorageState";
import { generateId } from "@/lib/utils";
import type { HistoryEntry } from "@/lib/cloudExport/types";

const KEY = "expense-tracker:export-history:v1";

export function useExportHistory() {
  const [entries, setEntries] = useLocalStorageState<HistoryEntry[]>(KEY, []);

  const addEntry = useCallback(
    (entry: Omit<HistoryEntry, "id" | "createdAt">) => {
      const full: HistoryEntry = { ...entry, id: generateId(), createdAt: new Date().toISOString() };
      setEntries((prev) => [full, ...prev].slice(0, 50));
      return full;
    },
    [setEntries]
  );

  const clearHistory = useCallback(() => setEntries([]), [setEntries]);

  return { entries, addEntry, clearHistory };
}
