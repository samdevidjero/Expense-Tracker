import { CATEGORIES } from "@/lib/constants";
import type { Category } from "@/types/expense";

interface CategoryFilterGridProps {
  selected: Set<Category>;
  onToggle: (category: Category) => void;
  onSelectAll: () => void;
  onClear: () => void;
}

export function CategoryFilterGrid({ selected, onToggle, onSelectAll, onClear }: CategoryFilterGridProps) {
  const allSelected = selected.size === CATEGORIES.length;

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-medium text-slate-700">Categories</span>
        <button
          type="button"
          onClick={allSelected ? onClear : onSelectAll}
          className="text-xs font-medium text-slate-500 hover:text-slate-900"
        >
          {allSelected ? "Clear all" : "Select all"}
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {CATEGORIES.map((c) => {
          const checked = selected.has(c.label);
          return (
            <label
              key={c.label}
              className={`flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 text-sm transition-colors ${
                checked ? "border-slate-300 bg-slate-50" : "border-slate-200 bg-white hover:bg-slate-50"
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(c.label)}
                className="h-3.5 w-3.5 rounded border-slate-300 text-slate-900 focus:ring-slate-400"
              />
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: c.light }}
                aria-hidden="true"
              />
              <span className="truncate text-slate-700">{c.label}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
