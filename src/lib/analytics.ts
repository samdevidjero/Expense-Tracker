import type { Category, Expense } from "@/types/expense";
import { CATEGORY_LABELS } from "@/lib/constants";
import { monthKey, monthLabel } from "@/lib/utils";

export function getTotalSpending(expenses: Expense[]): number {
  return expenses.reduce((sum, e) => sum + e.amount, 0);
}

export function getExpensesForMonth(expenses: Expense[], key: string): Expense[] {
  return expenses.filter((e) => monthKey(e.date) === key);
}

export function getCurrentMonthKey(): string {
  return monthKey(new Date().toISOString().slice(0, 10));
}

export function getPreviousMonthKey(key: string): string {
  const [year, month] = key.split("-").map(Number);
  const d = new Date(year, month - 2, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export interface CategoryTotal {
  category: Category;
  total: number;
  percent: number;
}

export function getCategoryTotals(expenses: Expense[]): CategoryTotal[] {
  const total = getTotalSpending(expenses);
  const totals = CATEGORY_LABELS.map((category) => {
    const sum = expenses
      .filter((e) => e.category === category)
      .reduce((acc, e) => acc + e.amount, 0);
    return { category, total: sum, percent: total > 0 ? (sum / total) * 100 : 0 };
  });
  return totals.sort((a, b) => b.total - a.total);
}

export interface MonthlyTotal {
  key: string;
  label: string;
  total: number;
}

export function getMonthlyTrend(expenses: Expense[], months = 6): MonthlyTotal[] {
  const now = new Date();
  const keys: string[] = [];
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    keys.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`);
  }

  return keys.map((key) => ({
    key,
    label: monthLabel(key),
    total: getExpensesForMonth(expenses, key).reduce((acc, e) => acc + e.amount, 0),
  }));
}
