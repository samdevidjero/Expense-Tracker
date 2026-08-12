import type { Expense } from "@/types/expense";
import type { ExportFilters } from "@/lib/export/types";

export function filterForExport(expenses: Expense[], filters: ExportFilters): Expense[] {
  return expenses
    .filter((e) => {
      if (filters.startDate && e.date < filters.startDate) return false;
      if (filters.endDate && e.date > filters.endDate) return false;
      if (!filters.categories.has(e.category)) return false;
      return true;
    })
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
}

export function summarize(expenses: Expense[]) {
  return {
    count: expenses.length,
    total: expenses.reduce((sum, e) => sum + e.amount, 0),
  };
}
