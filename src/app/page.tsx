"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus, Download } from "lucide-react";
import { Skeleton } from "@/components/ui/Skeleton";
import { Button } from "@/components/ui/Button";
import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { CategoryBarChart } from "@/components/dashboard/CategoryBarChart";
import { TrendChart } from "@/components/dashboard/TrendChart";
import { RecentExpenses, RecentExpensesFooterLink } from "@/components/dashboard/RecentExpenses";
import { ExportModal } from "@/components/export/ExportModal";
import { useExpenses } from "@/context/ExpenseContext";
import {
  getCategoryTotals,
  getCurrentMonthKey,
  getExpensesForMonth,
  getMonthlyTrend,
  getPreviousMonthKey,
  getTotalSpending,
} from "@/lib/analytics";

export default function DashboardPage() {
  const { expenses, isLoading } = useExpenses();
  const [isExportOpen, setIsExportOpen] = useState(false);

  const stats = useMemo(() => {
    const currentMonthKey = getCurrentMonthKey();
    const previousMonthKey = getPreviousMonthKey(currentMonthKey);
    const monthExpenses = getExpensesForMonth(expenses, currentMonthKey);
    const prevMonthExpenses = getExpensesForMonth(expenses, previousMonthKey);
    const monthSpending = getTotalSpending(monthExpenses);
    const prevMonthSpending = getTotalSpending(prevMonthExpenses);
    const categoryTotals = getCategoryTotals(expenses);

    return {
      totalSpending: getTotalSpending(expenses),
      monthSpending,
      monthDeltaPercent:
        prevMonthSpending > 0 ? ((monthSpending - prevMonthSpending) / prevMonthSpending) * 100 : null,
      transactionCount: expenses.length,
      topCategory: categoryTotals[0] ?? null,
      categoryTotals,
      trend: getMonthlyTrend(expenses, 6),
      recent: [...expenses]
        .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt))
        .slice(0, 5),
    };
  }, [expenses]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 w-full" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Skeleton className="h-80 w-full" />
          <Skeleton className="h-80 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">Your spending at a glance.</p>
        </div>
        <div className="hidden items-center gap-3 sm:flex">
          <Button variant="secondary" onClick={() => setIsExportOpen(true)}>
            <Download className="h-4 w-4" />
            Export Data
          </Button>
          <Link
            href="/expenses"
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800"
          >
            <Plus className="h-4 w-4" />
            Add Expense
          </Link>
        </div>
      </div>

      <SummaryCards
        totalSpending={stats.totalSpending}
        monthSpending={stats.monthSpending}
        monthDeltaPercent={stats.monthDeltaPercent}
        transactionCount={stats.transactionCount}
        topCategory={stats.topCategory}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">Spending by Category</h2>
          <p className="mb-2 text-xs text-slate-500">All-time totals across your six categories.</p>
          <CategoryBarChart data={stats.categoryTotals} />
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">Monthly Trend</h2>
          <p className="mb-2 text-xs text-slate-500">Total spending over the last 6 months.</p>
          <TrendChart data={stats.trend} />
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-900">Recent Expenses</h2>
        <RecentExpenses expenses={stats.recent} />
        {stats.recent.length > 0 && <RecentExpensesFooterLink />}
      </div>

      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        expenses={expenses}
      />
    </div>
  );
}
