import { ArrowDown, ArrowUp, Minus, type LucideIcon } from "lucide-react";
import { Wallet, CalendarDays, Receipt, Trophy } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { CATEGORY_MAP } from "@/lib/constants";
import type { CategoryTotal } from "@/lib/analytics";

interface StatTileProps {
  label: string;
  value: string;
  icon: LucideIcon;
  delta?: { percent: number; isGoodWhenDown?: boolean } | null;
  accent?: string;
}

function StatTile({ label, value, icon: Icon, delta, accent }: StatTileProps) {
  let DeltaIcon = Minus;
  let deltaColor = "text-slate-400";
  if (delta && Math.abs(delta.percent) >= 0.5) {
    const isUp = delta.percent > 0;
    DeltaIcon = isUp ? ArrowUp : ArrowDown;
    const isGood = delta.isGoodWhenDown ? !isUp : isUp;
    deltaColor = isGood ? "text-emerald-600" : "text-red-600";
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-500">{label}</span>
        <span
          className="flex h-8 w-8 items-center justify-center rounded-lg"
          style={{ backgroundColor: accent ? `${accent}1a` : "#f1f5f9" }}
        >
          <Icon className="h-4 w-4" style={{ color: accent ?? "#64748b" }} />
        </span>
      </div>
      <p className="mt-3 text-2xl font-semibold text-slate-900">{value}</p>
      {delta && (
        <p className={`mt-1.5 flex items-center gap-1 text-xs font-medium ${deltaColor}`}>
          <DeltaIcon className="h-3.5 w-3.5" />
          {Math.abs(delta.percent).toFixed(0)}% vs last month
        </p>
      )}
    </div>
  );
}

interface SummaryCardsProps {
  totalSpending: number;
  monthSpending: number;
  monthDeltaPercent: number | null;
  transactionCount: number;
  topCategory: CategoryTotal | null;
}

export function SummaryCards({
  totalSpending,
  monthSpending,
  monthDeltaPercent,
  transactionCount,
  topCategory,
}: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatTile label="Total Spending" value={formatCurrency(totalSpending)} icon={Wallet} accent="#2a78d6" />
      <StatTile
        label="This Month"
        value={formatCurrency(monthSpending)}
        icon={CalendarDays}
        accent="#eb6834"
        delta={monthDeltaPercent === null ? null : { percent: monthDeltaPercent, isGoodWhenDown: true }}
      />
      <StatTile
        label="Transactions"
        value={String(transactionCount)}
        icon={Receipt}
        accent="#1baf7a"
      />
      <StatTile
        label="Top Category"
        value={topCategory && topCategory.total > 0 ? topCategory.category : "—"}
        icon={Trophy}
        accent={topCategory && topCategory.total > 0 ? CATEGORY_MAP[topCategory.category].light : "#64748b"}
      />
    </div>
  );
}
