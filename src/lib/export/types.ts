import type { Category, Expense } from "@/types/expense";

export type ExportFormat = "csv" | "json" | "pdf";

export interface ExportFilters {
  startDate: string; // "" = no lower bound
  endDate: string; // "" = no upper bound
  categories: Set<Category>;
}

export interface ExportSummary {
  count: number;
  total: number;
}

export interface BuiltExport {
  blob: Blob;
  filename: string;
}

export interface ExportContext {
  expenses: Expense[];
  filters: ExportFilters;
  filename: string;
  generatedAt: Date;
}
