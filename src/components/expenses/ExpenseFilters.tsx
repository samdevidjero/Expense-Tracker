"use client";

import { Search, Download, X } from "lucide-react";
import { TextInput, SelectInput } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { CATEGORY_LABELS } from "@/lib/constants";
import type { Category } from "@/types/expense";

export type SortOption = "date-desc" | "date-asc" | "amount-desc" | "amount-asc";

export interface FilterState {
  search: string;
  category: Category | "All";
  startDate: string;
  endDate: string;
  sort: SortOption;
}

export const DEFAULT_FILTERS: FilterState = {
  search: "",
  category: "All",
  startDate: "",
  endDate: "",
  sort: "date-desc",
};

interface ExpenseFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onExport: () => void;
  resultCount: number;
}

export function ExpenseFilters({ filters, onChange, onExport, resultCount }: ExpenseFiltersProps) {
  const hasActiveFilters =
    filters.search || filters.category !== "All" || filters.startDate || filters.endDate;

  function set<K extends keyof FilterState>(key: K, value: FilterState[K]) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <TextInput
            type="text"
            placeholder="Search descriptions..."
            className="pl-9"
            value={filters.search}
            onChange={(e) => set("search", e.target.value)}
            aria-label="Search expenses"
          />
        </div>

        <SelectInput
          value={filters.category}
          onChange={(e) => set("category", e.target.value as FilterState["category"])}
          className="sm:w-44"
          aria-label="Filter by category"
        >
          <option value="All">All categories</option>
          {CATEGORY_LABELS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </SelectInput>

        <SelectInput
          value={filters.sort}
          onChange={(e) => set("sort", e.target.value as SortOption)}
          className="sm:w-44"
          aria-label="Sort expenses"
        >
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="amount-desc">Amount: high to low</option>
          <option value="amount-asc">Amount: low to high</option>
        </SelectInput>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-2">
          <TextInput
            type="date"
            value={filters.startDate}
            max={filters.endDate || undefined}
            onChange={(e) => set("startDate", e.target.value)}
            aria-label="Start date"
          />
          <span className="text-sm text-slate-400">to</span>
          <TextInput
            type="date"
            value={filters.endDate}
            min={filters.startDate || undefined}
            onChange={(e) => set("endDate", e.target.value)}
            aria-label="End date"
          />
        </div>

        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={() => onChange(DEFAULT_FILTERS)}>
              <X className="h-3.5 w-3.5" />
              Clear
            </Button>
          )}
          <Button variant="secondary" size="sm" onClick={onExport} disabled={resultCount === 0}>
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </Button>
        </div>
      </div>
    </div>
  );
}
