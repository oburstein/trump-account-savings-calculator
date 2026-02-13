import { useMemo } from "react";
import { CalculatorInputs, CalculatorResults } from "@/lib/types";
import { calculateGrowth } from "@/lib/calculator";

export function useCalculator(inputs: CalculatorInputs): CalculatorResults {
  return useMemo(() => calculateGrowth(inputs), [
    inputs.birthYear,
    inputs.annualPersonal,
    inputs.annualEmployer,
    inputs.returnRate,
    inputs.withdrawalAge,
  ]);
}
