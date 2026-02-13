"use client";

import { CalculatorInputs } from "@/lib/types";
import {
  MAX_ANNUAL_CONTRIBUTION,
  MAX_EMPLOYER_CONTRIBUTION,
  SEED_ELIGIBLE_START,
  SEED_ELIGIBLE_END,
} from "@/lib/constants";
import { formatCurrency, formatPercent } from "@/lib/formatters";

interface InputPanelProps {
  inputs: CalculatorInputs;
  onChange: (inputs: CalculatorInputs) => void;
}

export default function InputPanel({ inputs, onChange }: InputPanelProps) {
  const isSeedEligible =
    inputs.birthYear >= SEED_ELIGIBLE_START && inputs.birthYear <= SEED_ELIGIBLE_END;
  const combinedContribution = inputs.annualPersonal + inputs.annualEmployer;
  const overLimit = combinedContribution > MAX_ANNUAL_CONTRIBUTION;

  function update(partial: Partial<CalculatorInputs>) {
    onChange({ ...inputs, ...partial });
  }

  return (
    <div className="space-y-6">
      {/* Birth Year */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Child&apos;s Birth Year
        </label>
        <select
          value={inputs.birthYear}
          onChange={(e) => update({ birthYear: Number(e.target.value) })}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          {Array.from({ length: 12 }, (_, i) => 2020 + i).map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
        {isSeedEligible ? (
          <p className="mt-1 text-sm text-green-600 font-medium">
            Eligible for $1,000 Treasury seed contribution
          </p>
        ) : (
          <p className="mt-1 text-sm text-gray-500">
            Not eligible for Treasury seed (born {SEED_ELIGIBLE_START}-{SEED_ELIGIBLE_END} only)
          </p>
        )}
      </div>

      {/* Annual Personal Contribution */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Annual Personal Contribution
        </label>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={MAX_ANNUAL_CONTRIBUTION}
            step={100}
            value={inputs.annualPersonal}
            onChange={(e) => update({ annualPersonal: Number(e.target.value) })}
            className="flex-1 accent-blue-600"
          />
          <span className="text-sm font-medium text-gray-900 w-16 text-right">
            {formatCurrency(inputs.annualPersonal)}
          </span>
        </div>
        <p className="mt-1 text-xs text-gray-500">After-tax contributions (up to $5,000/yr combined)</p>
      </div>

      {/* Annual Employer Contribution */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Annual Employer Match
        </label>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={MAX_EMPLOYER_CONTRIBUTION}
            step={100}
            value={inputs.annualEmployer}
            onChange={(e) => update({ annualEmployer: Number(e.target.value) })}
            className="flex-1 accent-blue-600"
          />
          <span className="text-sm font-medium text-gray-900 w-16 text-right">
            {formatCurrency(inputs.annualEmployer)}
          </span>
        </div>
        <p className="mt-1 text-xs text-gray-500">Pre-tax employer contributions (up to $2,500/yr)</p>
        {overLimit && (
          <p className="mt-1 text-sm text-red-600 font-medium">
            Combined {formatCurrency(combinedContribution)} exceeds $5,000 annual limit
          </p>
        )}
      </div>

      {/* Expected Return Rate */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Expected Annual Return
        </label>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={0.04}
            max={0.14}
            step={0.005}
            value={inputs.returnRate}
            onChange={(e) => update({ returnRate: Number(e.target.value) })}
            className="flex-1 accent-blue-600"
          />
          <span className="text-sm font-medium text-gray-900 w-16 text-right">
            {formatPercent(inputs.returnRate)}
          </span>
        </div>
        <p className="mt-1 text-xs text-gray-500">S&P 500 historical average: ~10%/yr</p>
      </div>

      {/* Withdrawal Age */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Withdrawal Age
        </label>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={18}
            max={70}
            step={1}
            value={inputs.withdrawalAge}
            onChange={(e) => update({ withdrawalAge: Number(e.target.value) })}
            className="flex-1 accent-blue-600"
          />
          <span className="text-sm font-medium text-gray-900 w-16 text-right">
            Age {inputs.withdrawalAge}
          </span>
        </div>
        {inputs.withdrawalAge < 60 && (
          <p className="mt-1 text-xs text-amber-600">
            Withdrawals before age 59.5 may incur a 10% early withdrawal penalty
          </p>
        )}
        {inputs.withdrawalAge >= 18 && (
          <div className="mt-2 text-xs text-gray-500 bg-gray-100 rounded-lg p-3">
            <p className="font-medium text-gray-700 mb-1">Penalty-free withdrawal exceptions after age 18:</p>
            <ul className="list-disc list-inside space-y-0.5">
              <li>Higher education expenses</li>
              <li>First-time home purchase (up to $10,000)</li>
              <li>Birth or adoption expenses (up to $5,000)</li>
              <li>Qualifying medical expenses</li>
              <li>Disability or terminal illness</li>
            </ul>
            <p className="mt-1 text-gray-400 italic">Note: earnings on withdrawals are still taxed as ordinary income.</p>
          </div>
        )}
      </div>
    </div>
  );
}
