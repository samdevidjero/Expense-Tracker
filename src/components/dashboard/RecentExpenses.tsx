import Link from "next/link";
import { Receipt } from "lucide-react";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Expense } from "@/types/expense";

export function RecentExpenses({ expenses }: { expenses: Expense[] }) {
  if (expenses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
          <Receipt className="h-6 w-6 text-slate-400" />
        </div>
        <p className="text-sm font-medium text-slate-700">No expenses yet</p>
        <p className="mt-1 text-sm text-slate-500">
          Add your first expense from the Expenses page.
        </p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-slate-100">
      {expenses.map((expense) => (
        <li key={expense.id} className="flex items-center justify-between gap-3 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-slate-800">{expense.description}</p>
            <div className="mt-1 flex items-center gap-2">
              <CategoryBadge category={expense.category} />
              <span className="text-xs text-slate-400">{formatDate(expense.date)}</span>
            </div>
          </div>
          <span className="shrink-0 font-semibold tabular-nums text-slate-900">
            {formatCurrency(expense.amount)}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function RecentExpensesFooterLink() {
  return (
    <Link
      href="/expenses"
      className="mt-3 block text-center text-sm font-medium text-slate-600 hover:text-slate-900"
    >
      View all expenses →
    </Link>
  );
}
