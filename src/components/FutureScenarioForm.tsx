import { formatNumber, parseInputValue } from '../utils';

interface FutureScenarioFormProps {
  exitValuation: number;
  setExitValuation: (value: number) => void;
  dilutionPercent: number;
  setDilutionPercent: (value: number) => void;
}

export function FutureScenarioForm({
  exitValuation,
  setExitValuation,
  dilutionPercent,
  setDilutionPercent,
}: FutureScenarioFormProps) {
  return (
    <div className="card full-width">
      <h2 className="card-title">
        <span className="icon">🚀</span>
        Future Scenarios
      </h2>

      <div className="input-row">
        <div className="form-group">
          <label>Exit Valuation (IPO/Acquisition)</label>
          <input
            type="text"
            value={formatNumber(exitValuation)}
            onChange={(e) => setExitValuation(parseInputValue(e.target.value))}
            placeholder="500,000,000"
          />
        </div>

        <div className="form-group">
          <label>Expected Dilution from Future Rounds (%)</label>
          <input
            type="number"
            step="1"
            min="0"
            max="100"
            value={dilutionPercent}
            onChange={(e) => setDilutionPercent(parseFloat(e.target.value) || 0)}
            placeholder="20"
          />
        </div>
      </div>
    </div>
  );
}
