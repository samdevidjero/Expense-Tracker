import { CATEGORY_MAP } from "@/lib/constants";
import type { Category } from "@/types/expense";

export function CategoryBadge({ category }: { category: Category }) {
  const meta = CATEGORY_MAP[category];
  const Icon = meta.icon;
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium text-slate-700"
      style={{ backgroundColor: `${meta.light}1a` }}
    >
      <Icon className="h-3.5 w-3.5" style={{ color: meta.light }} />
      {category}
    </span>
  );
}
