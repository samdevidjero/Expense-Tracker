"use client";

import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CATEGORY_MAP } from "@/lib/constants";
import { formatCurrency } from "@/lib/utils";
import type { CategoryTotal } from "@/lib/analytics";

interface CategoryBarChartProps {
  data: CategoryTotal[];
}

function ChartTooltip({ active, payload }: { active?: boolean; payload?: Array<{ payload: CategoryTotal }> }) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-md">
      <p className="font-medium text-slate-900">{item.category}</p>
      <p className="text-slate-500">
        {formatCurrency(item.total)} · {item.percent.toFixed(0)}% of total
      </p>
    </div>
  );
}

export function CategoryBarChart({ data }: CategoryBarChartProps) {
  const hasData = data.some((d) => d.total > 0);

  if (!hasData) {
    return (
      <div className="flex h-64 items-center justify-center text-sm text-slate-400">
        No spending data yet
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 32, bottom: 4, left: 4 }} barCategoryGap={14}>
        <XAxis type="number" hide />
        <YAxis
          type="category"
          dataKey="category"
          width={110}
          tickLine={false}
          axisLine={false}
          tick={{ fill: "#52514e", fontSize: 13 }}
        />
        <Tooltip cursor={{ fill: "#f1f5f9" }} content={<ChartTooltip />} />
        <Bar dataKey="total" radius={[0, 4, 4, 0]} maxBarSize={22} isAnimationActive={false}>
          {data.map((entry) => (
            <Cell key={entry.category} fill={CATEGORY_MAP[entry.category].light} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
