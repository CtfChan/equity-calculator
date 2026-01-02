import { formatNumber, formatCurrency, parseInputValue } from '../utils';

interface CompanyInfoFormProps {
  companyValuation: number;
  setCompanyValuation: (value: number) => void;
  totalShares: number;
  setTotalShares: (value: number) => void;
  currentSharePrice: number;
}

export function CompanyInfoForm({
  companyValuation,
  setCompanyValuation,
  totalShares,
  setTotalShares,
  currentSharePrice,
}: CompanyInfoFormProps) {
  return (
    <div className="card">
      <h2 className="card-title">
        <span className="icon">🏢</span>
        Company Info
      </h2>

      <div className="form-group">
        <label>Current Company Valuation</label>
        <input
          type="text"
          value={formatNumber(companyValuation)}
          onChange={(e) => setCompanyValuation(parseInputValue(e.target.value))}
          placeholder="50,000,000"
        />
      </div>

      <div className="form-group">
        <label>Total Shares Outstanding (Fully Diluted)</label>
        <input
          type="text"
          value={formatNumber(totalShares)}
          onChange={(e) => setTotalShares(parseInputValue(e.target.value, 1))}
          placeholder="10,000,000"
        />
      </div>

      <div className="result-card" style={{ marginTop: '1rem' }}>
        <div className="result-label">Current Price Per Share</div>
        <div className="result-value small">{formatCurrency(currentSharePrice)}</div>
      </div>
    </div>
  );
}
