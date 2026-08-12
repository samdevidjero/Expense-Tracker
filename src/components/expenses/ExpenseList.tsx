"use client";

import { Pencil, Trash2, Receipt } from "lucide-react";
import { CategoryBadge } from "@/components/ui/CategoryBadge";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Expense } from "@/types/expense";

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (expense: Expense) => void;
  hasAnyExpenses: boolean;
}

export function ExpenseList({ expenses, onEdit, onDelete, hasAnyExpenses }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100">
          <Receipt className="h-6 w-6 text-slate-400" />
        </div>
        <p className="font-medium text-slate-700">
          {hasAnyExpenses ? "No expenses match your filters" : "No expenses yet"}
        </p>
        <p className="mt-1 text-sm text-slate-500">
          {hasAnyExpenses
            ? "Try adjusting your search or filters."
            : "Add your first expense to get started."}
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* Desktop table */}
      <table className="hidden w-full text-left text-sm sm:table">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium uppercase tracking-wide text-slate-500">
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Category</th>
            <th className="px-4 py-3">Description</th>
            <th className="px-4 py-3 text-right">Amount</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {expenses.map((expense) => (
            <tr key={expense.id} className="group hover:bg-slate-50">
              <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                {formatDate(expense.date)}
              </td>
              <td className="px-4 py-3">
                <CategoryBadge category={expense.category} />
              </td>
              <td className="max-w-xs px-4 py-3 text-slate-700">
                <span className="line-clamp-1">{expense.description}</span>
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-right font-medium tabular-nums text-slate-900">
                {formatCurrency(expense.amount)}
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
                  <button
                    type="button"
                    onClick={() => onEdit(expense)}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200 hover:text-slate-900"
                    aria-label={`Edit ${expense.description}`}
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(expense)}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-red-100 hover:text-red-600"
                    aria-label={`Delete ${expense.description}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile cards */}
      <ul className="divide-y divide-slate-100 sm:hidden">
        {expenses.map((expense) => (
          <li key={expense.id} className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <CategoryBadge category={expense.category} />
                <p className="mt-1.5 truncate text-sm font-medium text-slate-800">
                  {expense.description}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">{formatDate(expense.date)}</p>
              </div>
              <span className="shrink-0 font-semibold tabular-nums text-slate-900">
                {formatCurrency(expense.amount)}
              </span>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => onEdit(expense)}
                className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600"
              >
                <Pencil className="h-3.5 w-3.5" /> Edit
              </button>
              <button
                type="button"
                onClick={() => onDelete(expense)}
                className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-red-600"
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
