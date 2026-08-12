"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatCurrency } from "@/lib/utils";
import type { MonthlyTotal } from "@/lib/analytics";

const BLUE = "#2a78d6";

interface TrendChartProps {
  data: MonthlyTotal[];
}

function ChartTooltip({ active, payload }: { active?: boolean; payload?: Array<{ payload: MonthlyTotal }> }) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-md">
      <p className="font-medium text-slate-900">{item.label}</p>
      <p className="text-slate-500">{formatCurrency(item.total)}</p>
    </div>
  );
}

export function TrendChart({ data }: TrendChartProps) {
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
      <LineChart data={data} margin={{ top: 12, right: 12, bottom: 4, left: 4 }}>
        <CartesianGrid vertical={false} stroke="#e1e0d9" strokeDasharray="0" />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={{ stroke: "#c3c2b7" }}
          tick={{ fill: "#898781", fontSize: 12 }}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fill: "#898781", fontSize: 12 }}
          tickFormatter={(v) => formatCurrency(v).replace(".00", "")}
          width={64}
        />
        <Tooltip cursor={{ stroke: "#c3c2b7", strokeWidth: 1 }} content={<ChartTooltip />} />
        <Line
          type="monotone"
          dataKey="total"
          stroke={BLUE}
          strokeWidth={2}
          dot={{ r: 4, fill: BLUE, strokeWidth: 2, stroke: "#fcfcfb" }}
          activeDot={{ r: 5, fill: BLUE, strokeWidth: 2, stroke: "#fcfcfb" }}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
