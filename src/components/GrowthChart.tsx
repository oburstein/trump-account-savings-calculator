"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { YearlySnapshot } from "@/lib/types";
import { formatCurrency, formatCompact } from "@/lib/formatters";
import { MILESTONE_AGES } from "@/lib/constants";

interface GrowthChartProps {
  data: YearlySnapshot[];
  withdrawalAge: number;
}

export default function GrowthChart({ data, withdrawalAge }: GrowthChartProps) {
  const chartData = data.map((d) => ({
    age: d.age,
    accountValue: Math.round(d.accountValue),
    contributions: Math.round(d.totalContributions),
  }));

  const milestoneAges = MILESTONE_AGES.filter(
    (a) => a <= withdrawalAge && a !== withdrawalAge
  );

  return (
    <div className="w-full h-[350px] sm:h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1e40af" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#1e40af" stopOpacity={0.05} />
            </linearGradient>
            <linearGradient id="colorContrib" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#dc2626" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#dc2626" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="age"
            tick={{ fontSize: 12, fill: "#6b7280" }}
            label={{ value: "Age", position: "insideBottom", offset: -5, fontSize: 12, fill: "#6b7280" }}
          />
          <YAxis
            tickFormatter={(v) => formatCompact(v)}
            tick={{ fontSize: 12, fill: "#6b7280" }}
            width={65}
          />
          <Tooltip
            formatter={(value, name) => [
              formatCurrency(Number(value)),
              name === "accountValue" ? "Account Value" : "Total Contributions",
            ]}
            labelFormatter={(label) => `Age ${label}`}
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              fontSize: "13px",
            }}
          />
          {milestoneAges.map((age) => (
            <ReferenceLine
              key={age}
              x={age}
              stroke="#9ca3af"
              strokeDasharray="4 4"
              label={{ value: `${age}`, position: "top", fontSize: 11, fill: "#9ca3af" }}
            />
          ))}
          <Area
            type="monotone"
            dataKey="accountValue"
            stroke="#1e40af"
            strokeWidth={2}
            fill="url(#colorValue)"
            name="accountValue"
          />
          <Area
            type="monotone"
            dataKey="contributions"
            stroke="#dc2626"
            strokeWidth={1.5}
            fill="url(#colorContrib)"
            name="contributions"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
