import {
  UtensilsCrossed,
  Car,
  Clapperboard,
  ShoppingBag,
  Receipt,
  MoreHorizontal,
  type LucideIcon,
} from "lucide-react";
import type { Category } from "@/types/expense";

export interface CategoryMeta {
  label: Category;
  icon: LucideIcon;
  light: string;
  dark: string;
}

// Categorical palette slots 1-6 (blue, orange, aqua, yellow, magenta, green)
// from the validated dataviz reference palette — fixed order, never cycled.
export const CATEGORIES: CategoryMeta[] = [
  { label: "Food", icon: UtensilsCrossed, light: "#2a78d6", dark: "#3987e5" },
  { label: "Transportation", icon: Car, light: "#eb6834", dark: "#d95926" },
  { label: "Entertainment", icon: Clapperboard, light: "#1baf7a", dark: "#199e70" },
  { label: "Shopping", icon: ShoppingBag, light: "#eda100", dark: "#c98500" },
  { label: "Bills", icon: Receipt, light: "#e87ba4", dark: "#d55181" },
  { label: "Other", icon: MoreHorizontal, light: "#008300", dark: "#008300" },
];

export const CATEGORY_LABELS: Category[] = CATEGORIES.map((c) => c.label);

export const CATEGORY_MAP: Record<Category, CategoryMeta> = CATEGORIES.reduce(
  (acc, c) => {
    acc[c.label] = c;
    return acc;
  },
  {} as Record<Category, CategoryMeta>
);

export const STORAGE_KEY = "expense-tracker:expenses:v1";
