"use client";

import { useCallback, useMemo, useState } from "react";
import type { Category, Expense } from "@/types/expense";
import type { ExportFormat } from "@/lib/export/types";
import { CATEGORY_LABELS } from "@/lib/constants";
import { filterForExport, summarize } from "@/lib/export/filterForExport";
import { buildExport } from "@/lib/export/generators";
import { downloadBlob, yieldToPaint } from "@/lib/export/download";
import { todayIso } from "@/lib/utils";

export type ExportStatus = "idle" | "exporting" | "success" | "error";

export function useExportBuilder(expenses: Expense[]) {
  const [format, setFormat] = useState<ExportFormat>("csv");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [categories, setCategories] = useState<Set<Category>>(() => new Set(CATEGORY_LABELS));
  const [filename, setFilename] = useState(`expenses-${todayIso()}`);
  const [status, setStatus] = useState<ExportStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  const filtered = useMemo(
    () => filterForExport(expenses, { startDate, endDate, categories }),
    [expenses, startDate, endDate, categories]
  );

  const summary = useMemo(() => summarize(filtered), [filtered]);

  const toggleCategory = useCallback((category: Category) => {
    setCategories((prev) => {
      const next = new Set(prev);
      if (next.has(category)) next.delete(category);
      else next.add(category);
      return next;
    });
  }, []);

  const selectAllCategories = useCallback(() => setCategories(new Set(CATEGORY_LABELS)), []);
  const clearCategories = useCallback(() => setCategories(new Set()), []);

  const reset = useCallback(() => {
    setFormat("csv");
    setStartDate("");
    setEndDate("");
    setCategories(new Set(CATEGORY_LABELS));
    setFilename(`expenses-${todayIso()}`);
    setStatus("idle");
    setError(null);
  }, []);

  const runExport = useCallback(async () => {
    if (filtered.length === 0) {
      setError("No records match the selected filters.");
      setStatus("error");
      return;
    }
    setStatus("exporting");
    setError(null);
    try {
      await yieldToPaint();
      const result = await buildExport(format, {
        expenses: filtered,
        filters: { startDate, endDate, categories },
        filename,
        generatedAt: new Date(),
      });
      downloadBlob(result.blob, result.filename);
      setStatus("success");
    } catch {
      setError("Something went wrong while generating the export. Please try again.");
      setStatus("error");
    }
  }, [filtered, format, startDate, endDate, categories, filename]);

  return {
    format,
    setFormat,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    categories,
    toggleCategory,
    selectAllCategories,
    clearCategories,
    filename,
    setFilename,
    status,
    error,
    filtered,
    summary,
    runExport,
    reset,
  };
}
