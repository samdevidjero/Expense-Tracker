"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Expense, ExpenseInput } from "@/types/expense";
import { STORAGE_KEY } from "@/lib/constants";
import { generateId } from "@/lib/utils";
import { buildSeedExpenses } from "@/lib/seed";
import { useToast } from "@/context/ToastContext";

const SEEDED_KEY = "expense-tracker:seeded:v1";

interface ExpenseContextValue {
  expenses: Expense[];
  isLoading: boolean;
  addExpense: (input: ExpenseInput) => void;
  updateExpense: (id: string, input: ExpenseInput) => void;
  deleteExpense: (id: string) => void;
}

const ExpenseContext = createContext<ExpenseContextValue | undefined>(undefined);

export function ExpenseProvider({ children }: { children: ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { showToast } = useToast();

  // Load once on mount. This effect only ever reads storage / seeds initial
  // state — persistence back to storage is handled by the effect below, so
  // this stays a pure "hydrate from storage" step.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setExpenses(JSON.parse(raw) as Expense[]);
      } else if (!window.localStorage.getItem(SEEDED_KEY)) {
        setExpenses(buildSeedExpenses());
      }
    } catch {
      // localStorage unavailable (private browsing, etc.) — fall back to in-memory state.
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Persist whenever expenses change, once initial hydration has finished.
  // Keeping this separate from the setters below avoids side effects inside
  // a setState updater, which React can invoke more than once per commit.
  useEffect(() => {
    if (isLoading) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
      window.localStorage.setItem(SEEDED_KEY, "true");
    } catch {
      // Ignore quota/availability errors; state still updates in-memory.
    }
  }, [expenses, isLoading]);

  const addExpense = useCallback(
    (input: ExpenseInput) => {
      const expense: Expense = {
        ...input,
        id: generateId(),
        createdAt: new Date().toISOString(),
      };
      setExpenses((prev) => [expense, ...prev]);
      showToast("Expense added", "success");
    },
    [showToast]
  );

  const updateExpense = useCallback(
    (id: string, input: ExpenseInput) => {
      setExpenses((prev) => prev.map((e) => (e.id === id ? { ...e, ...input } : e)));
      showToast("Expense updated", "success");
    },
    [showToast]
  );

  const deleteExpense = useCallback(
    (id: string) => {
      setExpenses((prev) => prev.filter((e) => e.id !== id));
      showToast("Expense deleted", "success");
    },
    [showToast]
  );

  const value = useMemo(
    () => ({ expenses, isLoading, addExpense, updateExpense, deleteExpense }),
    [expenses, isLoading, addExpense, updateExpense, deleteExpense]
  );

  return <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>;
}

export function useExpenses(): ExpenseContextValue {
  const ctx = useContext(ExpenseContext);
  if (!ctx) {
    throw new Error("useExpenses must be used within an ExpenseProvider");
  }
  return ctx;
}
