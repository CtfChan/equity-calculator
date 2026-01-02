export interface EquityGrant {
  shares: number;
  strikePrice: number;
  vestingYears: number;
  cliffMonths: number;
  vestingFrequency: 'monthly' | 'quarterly' | 'yearly';
}

export interface CompanyInfo {
  valuation: number;
  totalShares: number;
}

export interface FutureScenario {
  exitValuation: number;
  dilutionPercent: number;
}

export interface Calculations {
  ownershipPercent: number;
  currentSharePrice: number;
  currentPaperValue: number;
  exerciseCost: number;
  currentNetValue: number;
  futureOwnership: number;
  grossValueAtExit: number;
  netValueAtExit: number;
  annualEquityComp: number;
}

export interface VestingPeriod {
  month: number;
  year: number;
  isCliff: boolean;
  sharesVested: number;
  cumulativeShares: number;
  value: number;
  cumulativeValue: number;
  percentVested: number;
}
