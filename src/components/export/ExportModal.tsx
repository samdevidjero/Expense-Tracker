"use client";

import { useEffect, useId } from "react";
import { X, Loader2, AlertCircle, Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TextInput } from "@/components/ui/Field";
import { FormatSelector } from "@/components/export/FormatSelector";
import { DateRangeFields } from "@/components/export/DateRangeFields";
import { CategoryFilterGrid } from "@/components/export/CategoryFilterGrid";
import { ExportPreviewTable } from "@/components/export/ExportPreviewTable";
import { ExportSummaryBar } from "@/components/export/ExportSummaryBar";
import { useExportBuilder } from "@/hooks/useExportBuilder";
import { useToast } from "@/context/ToastContext";
import type { Expense } from "@/types/expense";

const EXTENSION: Record<string, string> = { csv: ".csv", json: ".json", pdf: ".pdf" };

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  expenses: Expense[];
}

export function ExportModal({ isOpen, onClose, expenses }: ExportModalProps) {
  const builder = useExportBuilder(expenses);
  const { showToast } = useToast();
  const titleId = useId();
  const isExporting = builder.status === "exporting";

  useEffect(() => {
    if (!isOpen) return;
    builder.reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isExporting) onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, isExporting, onClose]);

  // Fire the success toast + close as a side effect of a successful run,
  // driven by status rather than inline in runExport so the hook stays UI-agnostic.
  // This must stay a real effect (not a call during render) — showToast and
  // onClose both trigger state updates in ancestor components.
  useEffect(() => {
    if (builder.status !== "success") return;
    showToast(
      `Exported ${builder.summary.count} record${builder.summary.count === 1 ? "" : "s"} as ${builder.format.toUpperCase()}`,
      "success"
    );
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [builder.status]);

  if (!isOpen) return null;

  async function handleExport() {
    await builder.runExport();
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center sm:items-center">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={() => !isExporting && onClose()}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-xl sm:m-4 sm:rounded-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h2 id={titleId} className="text-lg font-semibold text-slate-900">
              Export Data
            </h2>
            <p className="text-sm text-slate-500">Choose a format, filter what to include, and export.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isExporting}
            aria-label="Close"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 disabled:opacity-40"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          <div>
            <span className="mb-2 block text-sm font-medium text-slate-700">Format</span>
            <FormatSelector value={builder.format} onChange={builder.setFormat} />
          </div>

          <DateRangeFields
            startDate={builder.startDate}
            endDate={builder.endDate}
            onStartDateChange={builder.setStartDate}
            onEndDateChange={builder.setEndDate}
          />
          <CategoryFilterGrid
            selected={builder.categories}
            onToggle={builder.toggleCategory}
            onSelectAll={builder.selectAllCategories}
            onClear={builder.clearCategories}
          />

          <div>
            <label htmlFor="export-filename" className="mb-1.5 block text-sm font-medium text-slate-700">
              Filename
            </label>
            <div className="flex items-center gap-2">
              <TextInput
                id="export-filename"
                value={builder.filename}
                onChange={(e) => builder.setFilename(e.target.value)}
                placeholder="expenses-export"
                className="flex-1"
              />
              <span className="shrink-0 text-sm text-slate-400">{EXTENSION[builder.format]}</span>
            </div>
          </div>

          <div>
            <span className="mb-2 block text-sm font-medium text-slate-700">Preview</span>
            <ExportPreviewTable expenses={builder.filtered} />
          </div>

          <ExportSummaryBar count={builder.summary.count} total={builder.summary.total} />

          {builder.status === "error" && builder.error && (
            <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {builder.error}
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3 border-t border-slate-100 px-6 py-4">
          <Button variant="secondary" onClick={onClose} disabled={isExporting}>
            Cancel
          </Button>
          <Button onClick={handleExport} disabled={isExporting || builder.summary.count === 0}>
            {isExporting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating…
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Export {builder.summary.count} record{builder.summary.count === 1 ? "" : "s"}
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
