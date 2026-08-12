import { Inbox, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/cloud-export/StatusPill";
import { getDestination } from "@/lib/cloudExport/providers";
import { formatRelativeTime } from "@/lib/cloudExport/relativeTime";
import { formatCurrency } from "@/lib/utils";
import type { HistoryStatus } from "@/lib/cloudExport/types";
import type { useExportHistory } from "@/hooks/useExportHistory";

const STATUS_META: Record<HistoryStatus, { label: string; tone: "success" | "pending" | "error"; spin?: boolean }> = {
  completed: { label: "Completed", tone: "success" },
  processing: { label: "Processing", tone: "pending", spin: true },
  failed: { label: "Failed", tone: "error" },
};

interface HistoryTabProps {
  history: ReturnType<typeof useExportHistory>;
}

export function HistoryTab({ history }: HistoryTabProps) {
  if (history.entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
          <Inbox className="h-6 w-6 text-slate-400" />
        </div>
        <p className="text-sm font-medium text-slate-700">No exports yet</p>
        <p className="text-sm text-slate-500">Runs from Quick Export will show up here.</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs text-slate-400">{history.entries.length} export{history.entries.length === 1 ? "" : "s"}</span>
        <Button variant="ghost" size="sm" onClick={history.clearHistory}>
          <Trash2 className="h-3.5 w-3.5" />
          Clear
        </Button>
      </div>
      <ul className="space-y-2">
        {history.entries.map((entry) => {
          const destination = getDestination(entry.destination);
          const Icon = destination.icon;
          const status = STATUS_META[entry.status];
          return (
            <li key={entry.id} className="rounded-xl border border-slate-200 p-3.5">
              <div className="flex items-start gap-3">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                  style={{ backgroundColor: `${destination.color}1a` }}
                >
                  <Icon className="h-4 w-4" style={{ color: destination.color }} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-medium text-slate-900">{entry.templateName}</p>
                    <StatusPill label={status.label} tone={status.tone} spin={status.spin} />
                  </div>
                  <p className="mt-0.5 truncate text-xs text-slate-500">{entry.detail}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    {entry.recordCount} record{entry.recordCount === 1 ? "" : "s"} ·{" "}
                    {formatCurrency(entry.totalAmount)} · {formatRelativeTime(entry.createdAt)}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
