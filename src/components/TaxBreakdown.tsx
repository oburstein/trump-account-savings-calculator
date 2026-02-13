"use client";

import { TaxBreakdown as TaxBreakdownType } from "@/lib/types";
import { formatCurrency } from "@/lib/formatters";

interface TaxBreakdownProps {
  taxBreakdown: TaxBreakdownType;
  withdrawalAge: number;
}

export default function TaxBreakdown({ taxBreakdown, withdrawalAge }: TaxBreakdownProps) {
  const hasEarlyPenalty = withdrawalAge < 60;

  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-700 mb-3">
        Estimated Tax Impact at Withdrawal
      </h3>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Taxable amount (seed + employer + earnings)</span>
          <span className="font-medium text-gray-900">
            {formatCurrency(taxBreakdown.preTaxAmount)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Tax-free amount (your contributions)</span>
          <span className="font-medium text-green-700">
            {formatCurrency(taxBreakdown.afterTaxAmount)}
          </span>
        </div>
        <hr className="border-gray-200" />
        <div className="flex justify-between">
          <span className="text-gray-600">Estimated income tax (22% bracket)</span>
          <span className="font-medium text-red-600">
            -{formatCurrency(taxBreakdown.estimatedTaxAt22Pct)}
          </span>
        </div>
        {hasEarlyPenalty && taxBreakdown.earlyWithdrawalPenalty > 0 && (
          <div className="flex justify-between">
            <span className="text-amber-700">Early withdrawal penalty (10%)</span>
            <span className="font-medium text-amber-700">
              -{formatCurrency(taxBreakdown.earlyWithdrawalPenalty)}
            </span>
          </div>
        )}
      </div>
      <p className="mt-3 text-xs text-gray-400">
        Tax estimates are simplified. Your actual tax rate may differ. Consult a tax professional.
      </p>
    </div>
  );
}
