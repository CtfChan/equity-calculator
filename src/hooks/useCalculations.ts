import { useMemo } from 'react';
import type { Calculations } from '../types';

interface UseCalculationsParams {
  shares: number;
  strikePrice: number;
  vestingYears: number;
  companyValuation: number;
  totalShares: number;
  exitValuation: number;
  dilutionPercent: number;
}

export function useCalculations({
  shares,
  strikePrice,
  vestingYears,
  companyValuation,
  totalShares,
  exitValuation,
  dilutionPercent,
}: UseCalculationsParams): Calculations {
  return useMemo(() => {
    const ownershipPercent = shares / totalShares;
    const currentSharePrice = companyValuation / totalShares;
    const currentPaperValue = shares * currentSharePrice;
    const exerciseCost = shares * strikePrice;
    const currentNetValue = currentPaperValue - exerciseCost;

    const dilutionMultiplier = 1 - dilutionPercent / 100;
    const futureOwnership = ownershipPercent * dilutionMultiplier;
    const grossValueAtExit = futureOwnership * exitValuation;
    const netValueAtExit = grossValueAtExit - exerciseCost;
    const annualEquityComp = netValueAtExit / vestingYears;

    return {
      ownershipPercent,
      currentSharePrice,
      currentPaperValue,
      exerciseCost,
      currentNetValue,
      futureOwnership,
      grossValueAtExit,
      netValueAtExit,
      annualEquityComp,
    };
  }, [shares, strikePrice, vestingYears, companyValuation, totalShares, exitValuation, dilutionPercent]);
}
