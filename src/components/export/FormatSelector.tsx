import { FileSpreadsheet, FileJson, FileText } from "lucide-react";
import type { ExportFormat } from "@/lib/export/types";

const FORMATS: Array<{ value: ExportFormat; label: string; hint: string; icon: typeof FileText }> = [
  { value: "csv", label: "CSV", hint: "Spreadsheet-ready", icon: FileSpreadsheet },
  { value: "json", label: "JSON", hint: "For developers", icon: FileJson },
  { value: "pdf", label: "PDF", hint: "Printable report", icon: FileText },
];

interface FormatSelectorProps {
  value: ExportFormat;
  onChange: (format: ExportFormat) => void;
}

export function FormatSelector({ value, onChange }: FormatSelectorProps) {
  return (
    <div role="radiogroup" aria-label="Export format" className="grid grid-cols-3 gap-2">
      {FORMATS.map(({ value: fv, label, hint, icon: Icon }) => {
        const selected = value === fv;
        return (
          <button
            key={fv}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(fv)}
            className={`flex flex-col items-center gap-1 rounded-lg border px-3 py-3 text-center transition-colors ${
              selected
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            <Icon className={`h-5 w-5 ${selected ? "text-white" : "text-slate-400"}`} />
            <span className="text-sm font-semibold">{label}</span>
            <span className={`text-[11px] ${selected ? "text-slate-300" : "text-slate-400"}`}>{hint}</span>
          </button>
        );
      })}
    </div>
  );
}
