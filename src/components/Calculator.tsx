"use client";

import { useState } from "react";
import { CalculatorInputs } from "@/lib/types";
import { DEFAULT_INPUTS, SEED_AMOUNT, SEED_ELIGIBLE_START, SEED_ELIGIBLE_END } from "@/lib/constants";
import { useCalculator } from "@/hooks/useCalculator";
import { formatCurrency } from "@/lib/formatters";
import InputPanel from "./InputPanel";
import GrowthChart from "./GrowthChart";
import MilestoneCards from "./MilestoneCards";
import ContributionBreakdown from "./ContributionBreakdown";
import TaxBreakdown from "./TaxBreakdown";

export default function Calculator() {
  const [inputs, setInputs] = useState<CalculatorInputs>(DEFAULT_INPUTS);
  const results = useCalculator(inputs);

  const isSeedEligible =
    inputs.birthYear >= SEED_ELIGIBLE_START && inputs.birthYear <= SEED_ELIGIBLE_END;
  const seedAmount = isSeedEligible ? SEED_AMOUNT : 0;
  const personalTotal = results.totalContributions - seedAmount - (results.totalContributions - results.totalEarnings - seedAmount > 0 ? 0 : 0);

  // Derive personal vs employer from inputs and contribution years
  const contributionYears = Math.max(0, Math.min(18, 18 - Math.max(0, 2026 - inputs.birthYear)));
  const totalPersonal = inputs.annualPersonal * (contributionYears > 0 ? contributionYears : 0);
  const totalEmployer = inputs.annualEmployer * (contributionYears > 0 ? contributionYears : 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8">
      {/* Input Panel */}
      <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 h-fit">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Your Inputs</h2>
        <InputPanel inputs={inputs} onChange={setInputs} />
      </div>

      {/* Results Panel */}
      <div className="space-y-6">
        {/* Projected Value Header */}
        <div className="text-center lg:text-left">
          <p className="text-sm text-gray-500 uppercase tracking-wide font-medium">
            Projected Account Value at Age {inputs.withdrawalAge}
          </p>
          <p className="text-4xl sm:text-5xl font-bold text-blue-900 mt-1">
            {formatCurrency(results.finalValue)}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            from {formatCurrency(results.totalContributions)} in total contributions
          </p>
        </div>

        {/* Growth Chart */}
        <div className="bg-white rounded-2xl p-4 border border-gray-200">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Growth Over Time</h3>
          <GrowthChart data={results.yearlyData} withdrawalAge={inputs.withdrawalAge} />
          <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <span className="w-3 h-0.5 bg-blue-800 inline-block" /> Account Value
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-0.5 bg-red-500 inline-block" /> Total Contributions
            </span>
          </div>
        </div>

        {/* Milestone Cards */}
        <MilestoneCards milestones={results.milestones} withdrawalAge={inputs.withdrawalAge} />

        {/* Breakdowns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-5 border border-gray-200">
            <ContributionBreakdown
              seedAmount={seedAmount}
              personalContributions={totalPersonal}
              employerContributions={totalEmployer}
              totalEarnings={results.totalEarnings}
            />
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-200">
            <TaxBreakdown
              taxBreakdown={results.taxBreakdown}
              withdrawalAge={inputs.withdrawalAge}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
