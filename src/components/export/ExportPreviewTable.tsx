import { Inbox } from "lucide-react";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Expense } from "@/types/expense";

const PREVIEW_LIMIT = 6;

export function ExportPreviewTable({ expenses }: { expenses: Expense[] }) {
  if (expenses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 py-8 text-center">
        <Inbox className="h-5 w-5 text-slate-300" />
        <p className="text-sm text-slate-500">No records match these filters.</p>
      </div>
    );
  }

  const visible = expenses.slice(0, PREVIEW_LIMIT);
  const remaining = expenses.length - visible.length;

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200">
      <table className="w-full text-left text-xs">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 uppercase tracking-wide text-slate-500">
            <th className="px-3 py-2 font-medium">Date</th>
            <th className="px-3 py-2 font-medium">Category</th>
            <th className="px-3 py-2 font-medium">Description</th>
            <th className="px-3 py-2 text-right font-medium">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {visible.map((e) => (
            <tr key={e.id}>
              <td className="whitespace-nowrap px-3 py-2 text-slate-600">{formatDate(e.date)}</td>
              <td className="px-3 py-2">
                <CategoryBadge category={e.category} />
              </td>
              <td className="max-w-[160px] truncate px-3 py-2 text-slate-700">{e.description}</td>
              <td className="whitespace-nowrap px-3 py-2 text-right font-medium tabular-nums text-slate-900">
                {formatCurrency(e.amount)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {remaining > 0 && (
        <div className="border-t border-slate-100 bg-slate-50 px-3 py-1.5 text-center text-xs text-slate-500">
          +{remaining} more record{remaining === 1 ? "" : "s"} not shown in preview
        </div>
      )}
    </div>
  );
}
