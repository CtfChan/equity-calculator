import { useMemo } from 'react';
import type { VestingPeriod } from '../types';

interface UseVestingScheduleParams {
  shares: number;
  vestingYears: number;
  cliffMonths: number;
  vestingFrequency: 'monthly' | 'quarterly' | 'yearly';
  companyValuation: number;
  totalShares: number;
}

export function useVestingSchedule({
  shares,
  vestingYears,
  cliffMonths,
  vestingFrequency,
  companyValuation,
  totalShares,
}: UseVestingScheduleParams): VestingPeriod[] {
  return useMemo(() => {
    const schedule: VestingPeriod[] = [];
    const totalMonths = vestingYears * 12;

    let frequencyMonths: number;
    switch (vestingFrequency) {
      case 'quarterly':
        frequencyMonths = 3;
        break;
      case 'yearly':
        frequencyMonths = 12;
        break;
      default:
        frequencyMonths = 1;
    }

    const currentSharePrice = companyValuation / totalShares;
    let cumulativeShares = 0;

    for (let month = 1; month <= totalMonths; month++) {
      const isCliff = month === cliffMonths;
      const isVestingPeriod = month > cliffMonths && (month - cliffMonths) % frequencyMonths === 0;

      if (isCliff || isVestingPeriod) {
        let sharesVested: number;
        if (isCliff) {
          sharesVested = Math.floor(shares * (cliffMonths / totalMonths));
        } else {
          sharesVested = Math.floor(shares * (frequencyMonths / totalMonths));
        }

        cumulativeShares += sharesVested;

        if (cumulativeShares > shares) {
          sharesVested -= cumulativeShares - shares;
          cumulativeShares = shares;
        }

        const value = sharesVested * currentSharePrice;
        const cumulativeValue = cumulativeShares * currentSharePrice;

        schedule.push({
          month,
          year: Math.ceil(month / 12),
          isCliff,
          sharesVested,
          cumulativeShares,
          value,
          cumulativeValue,
          percentVested: (cumulativeShares / shares) * 100,
        });
      }
    }

    return schedule;
  }, [shares, vestingYears, cliffMonths, vestingFrequency, companyValuation, totalShares]);
}
