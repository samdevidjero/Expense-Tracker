import { formatCurrency } from "@/lib/utils";

interface ExportSummaryBarProps {
  count: number;
  total: number;
}

export function ExportSummaryBar({ count, total }: ExportSummaryBarProps) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3.5 py-2.5 text-sm">
      <span className="text-slate-600">
        <span className="font-semibold text-slate-900">{count}</span> record{count === 1 ? "" : "s"}{" "}
        selected
      </span>
      <span className="font-semibold tabular-nums text-slate-900">{formatCurrency(total)}</span>
    </div>
  );
}
