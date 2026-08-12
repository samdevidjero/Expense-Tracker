"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { ExpenseFilters, DEFAULT_FILTERS, type FilterState } from "@/components/expenses/ExpenseFilters";
import { ExpenseList } from "@/components/expenses/ExpenseList";
import { ExpenseFormModal } from "@/components/expenses/ExpenseFormModal";
import { useExpenses } from "@/context/ExpenseContext";
import { filterExpenses } from "@/lib/filterExpenses";
import { exportExpensesToCsv } from "@/lib/utils";
import type { Expense } from "@/types/expense";

export default function ExpensesPage() {
  const { expenses, isLoading, deleteExpense } = useExpenses();
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [formState, setFormState] = useState<{ open: boolean; expense: Expense | null }>({
    open: false,
    expense: null,
  });
  const [pendingDelete, setPendingDelete] = useState<Expense | null>(null);

  const filtered = useMemo(() => filterExpenses(expenses, filters), [expenses, filters]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Expenses</h1>
          <p className="mt-1 text-sm text-slate-500">
            {expenses.length} total expense{expenses.length === 1 ? "" : "s"}
          </p>
        </div>
        <Button onClick={() => setFormState({ open: true, expense: null })}>
          <Plus className="h-4 w-4" />
          Add Expense
        </Button>
      </div>

      <ExpenseFilters
        filters={filters}
        onChange={setFilters}
        onExport={() => exportExpensesToCsv(filtered)}
        resultCount={filtered.length}
      />

      {isLoading ? (
        <div className="space-y-2">
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-14 w-full" />
        </div>
      ) : (
        <ExpenseList
          expenses={filtered}
          hasAnyExpenses={expenses.length > 0}
          onEdit={(expense) => setFormState({ open: true, expense })}
          onDelete={(expense) => setPendingDelete(expense)}
        />
      )}

      <ExpenseFormModal
        isOpen={formState.open}
        expense={formState.expense}
        onClose={() => setFormState({ open: false, expense: null })}
      />

      <ConfirmDialog
        isOpen={pendingDelete !== null}
        title="Delete expense"
        message={
          pendingDelete
            ? `Delete "${pendingDelete.description}" for ${new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
              }).format(pendingDelete.amount)}? This cannot be undone.`
            : ""
        }
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) deleteExpense(pendingDelete.id);
          setPendingDelete(null);
        }}
      />
    </div>
  );
}
