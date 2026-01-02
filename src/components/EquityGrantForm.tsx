import { formatNumber, parseInputValue } from '../utils';

interface EquityGrantFormProps {
  shares: number;
  setShares: (value: number) => void;
  strikePrice: number;
  setStrikePrice: (value: number) => void;
  vestingYears: number;
  setVestingYears: (value: number) => void;
  cliffMonths: number;
  setCliffMonths: (value: number) => void;
  vestingFrequency: 'monthly' | 'quarterly' | 'yearly';
  setVestingFrequency: (value: 'monthly' | 'quarterly' | 'yearly') => void;
}

export function EquityGrantForm({
  shares,
  setShares,
  strikePrice,
  setStrikePrice,
  vestingYears,
  setVestingYears,
  cliffMonths,
  setCliffMonths,
  vestingFrequency,
  setVestingFrequency,
}: EquityGrantFormProps) {
  return (
    <div className="card">
      <h2 className="card-title">
        <span className="icon">📊</span>
        Your Equity Grant
      </h2>

      <div className="form-group">
        <label>Number of Shares/Options</label>
        <input
          type="text"
          value={formatNumber(shares)}
          onChange={(e) => setShares(parseInputValue(e.target.value))}
          placeholder="10,000"
        />
      </div>

      <div className="form-group">
        <label>Strike Price (per share, $0 for RSUs)</label>
        <input
          type="number"
          step="0.01"
          min="0"
          value={strikePrice}
          onChange={(e) => setStrikePrice(parseFloat(e.target.value) || 0)}
          placeholder="1.00"
        />
      </div>

      <div className="input-row">
        <div className="form-group">
          <label>Vesting Period (years)</label>
          <select value={vestingYears} onChange={(e) => setVestingYears(parseInt(e.target.value))}>
            <option value="1">1 year</option>
            <option value="2">2 years</option>
            <option value="3">3 years</option>
            <option value="4">4 years</option>
            <option value="5">5 years</option>
            <option value="6">6 years</option>
          </select>
        </div>

        <div className="form-group">
          <label>Cliff Period (months)</label>
          <select value={cliffMonths} onChange={(e) => setCliffMonths(parseInt(e.target.value))}>
            <option value="0">No cliff</option>
            <option value="6">6 months</option>
            <option value="12">12 months</option>
            <option value="18">18 months</option>
            <option value="24">24 months</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Vesting Frequency</label>
        <select
          value={vestingFrequency}
          onChange={(e) => setVestingFrequency(e.target.value as 'monthly' | 'quarterly' | 'yearly')}
        >
          <option value="monthly">Monthly</option>
          <option value="quarterly">Quarterly</option>
          <option value="yearly">Yearly</option>
        </select>
      </div>
    </div>
  );
}
