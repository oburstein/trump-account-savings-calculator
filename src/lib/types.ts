export interface CalculatorInputs {
  birthYear: number;
  annualPersonal: number;
  annualEmployer: number;
  returnRate: number; // e.g. 0.10 for 10%
  withdrawalAge: number;
}

export interface YearlySnapshot {
  age: number;
  year: number;
  contributionThisYear: number;
  totalContributions: number;
  totalEarnings: number;
  accountValue: number;
  preTaxBasis: number;
  afterTaxBasis: number;
}

export interface TaxBreakdown {
  preTaxAmount: number;
  afterTaxAmount: number;
  earlyWithdrawalPenalty: number;
  estimatedTaxAt22Pct: number;
}

export interface CalculatorResults {
  yearlyData: YearlySnapshot[];
  milestones: Record<number, YearlySnapshot | undefined>;
  totalContributions: number;
  totalEarnings: number;
  finalValue: number;
  taxBreakdown: TaxBreakdown;
}
