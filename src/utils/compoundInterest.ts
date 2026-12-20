export type DurationUnit = 'weeks' | 'months' | 'years';
export type RatePeriod = 'monthly' | 'annual';

export interface SimulationInput {
  initialAmount: number;
  monthlyContribution: number;
  ratePercent: number;
  ratePeriod: RatePeriod;
  durationValue: number;
  durationUnit: DurationUnit;
}

export interface TimelinePoint {
  step: number;
  total: number;
  invested: number;
  interest: number;
  unitType: 'week' | 'month';
}

export interface SimulationResult {
  finalTotal: number;
  totalInvested: number;
  totalInterest: number;
  yieldPercent: number;
  monthlyApplicationsCount: number;
  equivalentMonths: number;
  effectiveMonthlyRatePercent: number;
  effectiveAnnualRatePercent: number;
  points: TimelinePoint[];
}

export function calculateCompoundInterest(input: SimulationInput): SimulationResult {
  const initial = Math.max(0, Number.isFinite(input.initialAmount) ? input.initialAmount : 0);
  const monthly = Math.max(0, Number.isFinite(input.monthlyContribution) ? input.monthlyContribution : 0);
  const ratePct = Math.max(0, Number.isFinite(input.ratePercent) ? input.ratePercent : 0);
  const duration = Math.max(1, Math.round(Number.isFinite(input.durationValue) ? input.durationValue : 1));

  const monthlyRate =
    input.ratePeriod === 'monthly'
      ? ratePct / 100
      : Math.pow(1 + ratePct / 100, 1 / 12) - 1;

  const annualRate = Math.pow(1 + monthlyRate, 12) - 1;
  const weeklyRate = Math.pow(1 + monthlyRate, 12 / 52) - 1;

  const points: TimelinePoint[] = [];

  if (input.durationUnit === 'weeks') {
    let balance = initial;
    let invested = initial;
    let appliedMonths = 0;

    points.push({
      step: 0,
      total: balance,
      invested,
      interest: 0,
      unitType: 'week',
    });

    for (let w = 1; w <= duration; w++) {
      balance = balance * (1 + weeklyRate);

      // Monthly application cadence aligned so 4w = 1 app, 13w = 3, 26w = 6, 52w = 12
      const targetMonthsByNow = Math.floor(((w + 0.35) * 12) / 52);
      while (appliedMonths < targetMonthsByNow) {
        balance += monthly;
        invested += monthly;
        appliedMonths += 1;
      }

      points.push({
        step: w,
        total: balance,
        invested,
        interest: Math.max(0, balance - invested),
        unitType: 'week',
      });
    }

    const totalInterest = Math.max(0, balance - invested);
    const yieldPercent = invested > 0 ? (totalInterest / invested) * 100 : 0;

    return {
      finalTotal: balance,
      totalInvested: invested,
      totalInterest,
      yieldPercent,
      monthlyApplicationsCount: appliedMonths,
      equivalentMonths: (duration * 12) / 52,
      effectiveMonthlyRatePercent: monthlyRate * 100,
      effectiveAnnualRatePercent: annualRate * 100,
      points,
    };
  }

  // Months or Years -> integer monthly compounding
  const totalMonths = input.durationUnit === 'years' ? duration * 12 : duration;
  let balance = initial;
  let invested = initial;

  points.push({
    step: 0,
    total: balance,
    invested,
    interest: 0,
    unitType: 'month',
  });

  for (let m = 1; m <= totalMonths; m++) {
    balance = balance * (1 + monthlyRate) + monthly;
    invested += monthly;

    points.push({
      step: m,
      total: balance,
      invested,
      interest: Math.max(0, balance - invested),
      unitType: 'month',
    });
  }

  const totalInterest = Math.max(0, balance - invested);
  const yieldPercent = invested > 0 ? (totalInterest / invested) * 100 : 0;

  return {
    finalTotal: balance,
    totalInvested: invested,
    totalInterest,
    yieldPercent,
    monthlyApplicationsCount: totalMonths,
    equivalentMonths: totalMonths,
    effectiveMonthlyRatePercent: monthlyRate * 100,
    effectiveAnnualRatePercent: annualRate * 100,
    points,
  };
}
