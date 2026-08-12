import type { Expense } from "@/types/expense";
import type { ExportTemplate } from "@/lib/cloudExport/types";
import { monthLabel, todayIso } from "@/lib/utils";
import { getCurrentMonthKey } from "@/lib/analytics";

function currentYearStart(): string {
  return `${new Date().getFullYear()}-01-01`;
}

export const EXPORT_TEMPLATES: ExportTemplate[] = [
  {
    id: "tax-report",
    name: "Tax Report",
    description: "Every expense so far this calendar year, ordered by date.",
    compute: (expenses: Expense[]) => {
      const yearStart = currentYearStart();
      const filtered = expenses
        .filter((e) => e.date >= yearStart && e.date <= todayIso())
        .sort((a, b) => a.date.localeCompare(b.date));
      return { filtered, rangeLabel: `Jan 1 – today, ${new Date().getFullYear()}` };
    },
  },
  {
    id: "monthly-summary",
    name: "Monthly Summary",
    description: "This month's spending only — great for a quick recap.",
    compute: (expenses: Expense[]) => {
      const key = getCurrentMonthKey();
      const filtered = expenses
        .filter((e) => e.date.slice(0, 7) === key)
        .sort((a, b) => a.date.localeCompare(b.date));
      return { filtered, rangeLabel: monthLabel(key) };
    },
  },
  {
    id: "category-analysis",
    name: "Category Analysis",
    description: "All-time expenses grouped by category, for spotting trends.",
    compute: (expenses: Expense[]) => {
      const filtered = [...expenses].sort(
        (a, b) => a.category.localeCompare(b.category) || a.date.localeCompare(b.date)
      );
      return { filtered, rangeLabel: "All time, grouped by category" };
    },
  },
  {
    id: "custom",
    name: "All Expenses",
    description: "Every expense on record, no filtering applied.",
    compute: (expenses: Expense[]) => {
      const filtered = [...expenses].sort((a, b) => b.date.localeCompare(a.date));
      return { filtered, rangeLabel: "All time" };
    },
  },
];

export function getTemplate(id: string): ExportTemplate {
  return EXPORT_TEMPLATES.find((t) => t.id === id) ?? EXPORT_TEMPLATES[EXPORT_TEMPLATES.length - 1];
}
