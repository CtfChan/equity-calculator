import type { Calculations } from '../types';
import { formatCurrency, formatPercent, formatNumber } from '../utils';
import { ResultCard } from './ResultCard';

interface ResultsSectionProps {
  calculations: Calculations;
  shares: number;
  totalShares: number;
  strikePrice: number;
  dilutionPercent: number;
  exitValuation: number;
  vestingYears: number;
}

export function ResultsSection({
  calculations,
  shares,
  totalShares,
  strikePrice,
  dilutionPercent,
  exitValuation,
  vestingYears,
}: ResultsSectionProps) {
  return (
    <section className="results-section">
      <div className="card">
        <h2 className="card-title">
          <span className="icon">📈</span>
          Current Value
        </h2>
        <div className="results-grid">
          <ResultCard
            label="Ownership Percentage"
            value={formatPercent(calculations.ownershipPercent)}
            note={`${formatNumber(shares)} of ${formatNumber(totalShares)} shares`}
          />
          <ResultCard
            label="Current Paper Value"
            value={formatCurrency(calculations.currentPaperValue)}
            note="Before exercise cost"
            variant="green"
          />
          <ResultCard
            label="Exercise Cost"
            value={formatCurrency(calculations.exerciseCost)}
            note={`${formatNumber(shares)} shares × ${formatCurrency(strikePrice)}`}
            variant="purple"
          />
          <ResultCard
            label="Current Net Value"
            value={formatCurrency(Math.max(0, calculations.currentNetValue))}
            note="Paper value minus exercise cost"
            variant="orange"
          />
        </div>
      </div>

      <div className="card" style={{ marginTop: '1.5rem' }}>
        <h2 className="card-title">
          <span className="icon">🎯</span>
          Future Projections
        </h2>
        <div className="results-grid">
          <ResultCard
            label="Post-Dilution Ownership"
            value={formatPercent(calculations.futureOwnership)}
            note={`After ${dilutionPercent}% dilution`}
          />
          <ResultCard
            label="Gross Value at Exit"
            value={formatCurrency(calculations.grossValueAtExit)}
            note={`At ${formatCurrency(exitValuation)} valuation`}
            variant="green"
          />
          <ResultCard
            label="Net Value at Exit"
            value={formatCurrency(Math.max(0, calculations.netValueAtExit))}
            note="After exercise cost"
            variant="purple"
          />
          <ResultCard
            label="Effective Annual Comp"
            value={formatCurrency(Math.max(0, calculations.annualEquityComp))}
            note={`Net value ÷ ${vestingYears} years`}
            variant="orange"
          />
        </div>
      </div>
    </section>
  );
}
