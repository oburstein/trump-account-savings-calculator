"use client";

import { YearlySnapshot } from "@/lib/types";
import { formatCurrency } from "@/lib/formatters";

interface MilestoneCardsProps {
  milestones: Record<number, YearlySnapshot | undefined>;
  withdrawalAge: number;
}

export default function MilestoneCards({ milestones, withdrawalAge }: MilestoneCardsProps) {
  const ages = Object.keys(milestones)
    .map(Number)
    .filter((a) => milestones[a])
    .sort((a, b) => a - b);

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {ages.map((age) => {
        const data = milestones[age]!;
        const isWithdrawal = age === withdrawalAge;
        return (
          <div
            key={age}
            className={`rounded-xl p-4 text-center ${
              isWithdrawal
                ? "bg-blue-900 text-white ring-2 ring-blue-400"
                : "bg-white border border-gray-200 text-gray-900"
            }`}
          >
            <p
              className={`text-xs font-medium uppercase tracking-wide ${
                isWithdrawal ? "text-blue-200" : "text-gray-500"
              }`}
            >
              Age {age}
            </p>
            <p className="text-xl sm:text-2xl font-bold mt-1">
              {formatCurrency(data.accountValue)}
            </p>
            <p
              className={`text-xs mt-1 ${
                isWithdrawal ? "text-blue-200" : "text-gray-500"
              }`}
            >
              {formatCurrency(data.totalEarnings)} earnings
            </p>
          </div>
        );
      })}
    </div>
  );
}
