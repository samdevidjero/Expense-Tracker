import type { Expense } from "@/types/expense";
import { generateId, todayIso } from "@/lib/utils";

function isoDaysAgo(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

export function buildSeedExpenses(): Expense[] {
  const now = new Date().toISOString();
  const rows: Array<[number, number, Expense["category"], string]> = [
    [1, 42.5, "Food", "Groceries at Trader Joe's"],
    [2, 14.0, "Transportation", "Uber ride downtown"],
    [3, 65.99, "Entertainment", "Concert tickets"],
    [5, 89.2, "Shopping", "New running shoes"],
    [6, 120.0, "Bills", "Electricity bill"],
    [8, 22.75, "Food", "Lunch with coworkers"],
    [10, 55.0, "Other", "Gift for a friend"],
    [12, 9.5, "Transportation", "Metro pass top-up"],
    [15, 34.4, "Food", "Weekly groceries"],
    [18, 15.99, "Entertainment", "Streaming subscription"],
    [22, 210.0, "Bills", "Internet + phone bundle"],
    [27, 48.3, "Shopping", "Household supplies"],
    [33, 60.0, "Food", "Dinner out"],
    [40, 25.0, "Transportation", "Gas fill-up"],
    [48, 150.0, "Bills", "Rent utilities share"],
  ];

  return rows.map(([daysAgo, amount, category, description]) => ({
    id: generateId(),
    date: isoDaysAgo(daysAgo),
    amount,
    category,
    description,
    createdAt: now,
  }));
}

export const TODAY = todayIso();
