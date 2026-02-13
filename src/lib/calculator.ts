import {
  CalculatorInputs,
  CalculatorResults,
  YearlySnapshot,
  TaxBreakdown,
} from "./types";
import {
  SEED_AMOUNT,
  SEED_ELIGIBLE_START,
  SEED_ELIGIBLE_END,
  ACCOUNT_LAUNCH_YEAR,
  CONTRIBUTION_MAX_AGE,
  EARLY_WITHDRAWAL_AGE,
  EARLY_WITHDRAWAL_PENALTY_RATE,
  DEFAULT_TAX_RATE,
  MILESTONE_AGES,
} from "./constants";

export function calculateGrowth(inputs: CalculatorInputs): CalculatorResults {
  const { birthYear, annualPersonal, annualEmployer, returnRate, withdrawalAge } = inputs;

  const isSeedEligible = birthYear >= SEED_ELIGIBLE_START && birthYear <= SEED_ELIGIBLE_END;
  const startAge = Math.max(0, ACCOUNT_LAUNCH_YEAR - birthYear);

  let accountValue = 0;
  let totalPersonalContributions = 0;
  let totalEmployerContributions = 0;
  let seedAmount = 0;
  const yearlyData: YearlySnapshot[] = [];

  for (let age = startAge; age <= withdrawalAge; age++) {
    let contributionThisYear = 0;

    // Seed: applied once at account opening
    if (age === startAge && isSeedEligible) {
      seedAmount = SEED_AMOUNT;
      contributionThisYear += SEED_AMOUNT;
    }

    // Annual contributions only while under 18
    if (age < CONTRIBUTION_MAX_AGE && age > startAge) {
      contributionThisYear += annualPersonal + annualEmployer;
      totalPersonalContributions += annualPersonal;
      totalEmployerContributions += annualEmployer;
    }
    // Also add contributions in the opening year (if child is under 18)
    if (age === startAge && age < CONTRIBUTION_MAX_AGE) {
      contributionThisYear += annualPersonal + annualEmployer;
      totalPersonalContributions += annualPersonal;
      totalEmployerContributions += annualEmployer;
    }

    accountValue += contributionThisYear;

    // Apply annual return
    const earningsThisYear = accountValue * returnRate;
    accountValue += earningsThisYear;

    const totalContribs = seedAmount + totalPersonalContributions + totalEmployerContributions;

    yearlyData.push({
      age,
      year: birthYear + age,
      contributionThisYear,
      totalContributions: totalContribs,
      totalEarnings: accountValue - totalContribs,
      accountValue: Math.round(accountValue * 100) / 100,
      preTaxBasis: seedAmount + totalEmployerContributions,
      afterTaxBasis: totalPersonalContributions,
    });
  }

  const totalContributions = seedAmount + totalPersonalContributions + totalEmployerContributions;
  const totalEarnings = accountValue - totalContributions;

  // Tax breakdown at withdrawal
  const preTaxAmount = seedAmount + totalEmployerContributions + totalEarnings;
  const afterTaxAmount = totalPersonalContributions;
  const earlyPenalty =
    withdrawalAge < EARLY_WITHDRAWAL_AGE ? preTaxAmount * EARLY_WITHDRAWAL_PENALTY_RATE : 0;

  const taxBreakdown: TaxBreakdown = {
    preTaxAmount,
    afterTaxAmount,
    earlyWithdrawalPenalty: earlyPenalty,
    estimatedTaxAt22Pct: preTaxAmount * DEFAULT_TAX_RATE,
  };

  // Extract milestones
  const allMilestoneAges = [...new Set([...MILESTONE_AGES, withdrawalAge])];
  const milestones: Record<number, YearlySnapshot | undefined> = {};
  for (const ma of allMilestoneAges) {
    milestones[ma] = yearlyData.find((d) => d.age === ma);
  }

  return {
    yearlyData,
    milestones,
    totalContributions,
    totalEarnings,
    finalValue: Math.round(accountValue * 100) / 100,
    taxBreakdown,
  };
}
