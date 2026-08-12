import type { Expense } from "@/types/expense";
import type { FilterState } from "@/components/expenses/ExpenseFilters";

export function filterExpenses(expenses: Expense[], filters: FilterState): Expense[] {
  const search = filters.search.trim().toLowerCase();

  const filtered = expenses.filter((e) => {
    if (search && !e.description.toLowerCase().includes(search)) return false;
    if (filters.category !== "All" && e.category !== filters.category) return false;
    if (filters.startDate && e.date < filters.startDate) return false;
    if (filters.endDate && e.date > filters.endDate) return false;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    switch (filters.sort) {
      case "date-asc":
        return a.date.localeCompare(b.date) || a.createdAt.localeCompare(b.createdAt);
      case "amount-desc":
        return b.amount - a.amount;
      case "amount-asc":
        return a.amount - b.amount;
      case "date-desc":
      default:
        return b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt);
    }
  });

  return sorted;
}
