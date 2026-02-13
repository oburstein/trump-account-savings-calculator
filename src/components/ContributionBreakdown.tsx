"use client";

import { formatCurrency } from "@/lib/formatters";

interface ContributionBreakdownProps {
  seedAmount: number;
  personalContributions: number;
  employerContributions: number;
  totalEarnings: number;
}

export default function ContributionBreakdown({
  seedAmount,
  personalContributions,
  employerContributions,
  totalEarnings,
}: ContributionBreakdownProps) {
  const total = seedAmount + personalContributions + employerContributions + totalEarnings;
  if (total <= 0) return null;

  const segments = [
    { label: "Treasury Seed", value: seedAmount, color: "bg-blue-800" },
    { label: "Your Contributions", value: personalContributions, color: "bg-red-500" },
    { label: "Employer Match", value: employerContributions, color: "bg-amber-500" },
    { label: "Investment Earnings", value: totalEarnings, color: "bg-green-500" },
  ].filter((s) => s.value > 0);

  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Account Breakdown</h3>
      {/* Stacked bar */}
      <div className="flex h-6 rounded-full overflow-hidden">
        {segments.map((seg) => (
          <div
            key={seg.label}
            className={`${seg.color} transition-all duration-300`}
            style={{ width: `${(seg.value / total) * 100}%` }}
          />
        ))}
      </div>
      {/* Legend */}
      <div className="grid grid-cols-2 gap-2 mt-3">
        {segments.map((seg) => (
          <div key={seg.label} className="flex items-center gap-2 text-sm">
            <div className={`w-3 h-3 rounded-full ${seg.color} shrink-0`} />
            <span className="text-gray-600">{seg.label}</span>
            <span className="font-medium text-gray-900 ml-auto">
              {formatCurrency(seg.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
