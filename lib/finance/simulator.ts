export type SimulatorInput = {
  currentRevenue: number;
  currentProfit: number;
  growthRate: number;
  additionalSalaries: number;
  additionalAdvertising: number;
  otherAdditionalCosts: number;
};

export type SimulatorResult = {
  revenueIncrease: number;
  additionalCosts: number;
  projectedProfit: number;
  difference: number;
};

/**
 * Existing operating costs stay constant. Revenue grows by the selected rate.
 * Additional costs are then deducted.
 *
 * Projected profit = current profit + (current revenue × growth rate)
 *   − additional salaries − additional advertising − other additional costs
 */
export function projectProfit(input: SimulatorInput): SimulatorResult {
  const revenueIncrease = input.currentRevenue * input.growthRate;
  const additionalCosts =
    input.additionalSalaries + input.additionalAdvertising + input.otherAdditionalCosts;
  const projectedProfit = input.currentProfit + revenueIncrease - additionalCosts;
  return {
    revenueIncrease,
    additionalCosts,
    projectedProfit,
    difference: projectedProfit - input.currentProfit,
  };
}

export const SAMPLE_SIMULATOR: SimulatorInput = {
  currentRevenue: 2_450_000,
  currentProfit: 770_000,
  growthRate: 0.1,
  additionalSalaries: 150_000,
  additionalAdvertising: 50_000,
  otherAdditionalCosts: 0,
};
