import { useState } from 'react';
import { EquityGrantForm } from './components/EquityGrantForm';
import { CompanyInfoForm } from './components/CompanyInfoForm';
import { FutureScenarioForm } from './components/FutureScenarioForm';
import { ResultsSection } from './components/ResultsSection';
import { VestingTimeline } from './components/VestingTimeline';
import { useCalculations } from './hooks/useCalculations';
import { useVestingSchedule } from './hooks/useVestingSchedule';
import './App.css';

function App() {
  // Equity Grant State
  const [shares, setShares] = useState(10000);
  const [strikePrice, setStrikePrice] = useState(1.0);
  const [vestingYears, setVestingYears] = useState(4);
  const [cliffMonths, setCliffMonths] = useState(12);
  const [vestingFrequency, setVestingFrequency] = useState<'monthly' | 'quarterly' | 'yearly'>('monthly');

  // Company Info State
  const [companyValuation, setCompanyValuation] = useState(50000000);
  const [totalShares, setTotalShares] = useState(10000000);

  // Future Scenarios State
  const [exitValuation, setExitValuation] = useState(500000000);
  const [dilutionPercent, setDilutionPercent] = useState(20);

  const calculations = useCalculations({
    shares,
    strikePrice,
    vestingYears,
    companyValuation,
    totalShares,
    exitValuation,
    dilutionPercent,
  });

  const vestingSchedule = useVestingSchedule({
    shares,
    vestingYears,
    cliffMonths,
    vestingFrequency,
    companyValuation,
    totalShares,
  });

  return (
    <div className="container">
      <header>
        <h1>Startup Equity Calculator</h1>
        <p className="subtitle">Understand the true value of your equity compensation</p>
      </header>

      <div className="grid">
        <EquityGrantForm
          shares={shares}
          setShares={setShares}
          strikePrice={strikePrice}
          setStrikePrice={setStrikePrice}
          vestingYears={vestingYears}
          setVestingYears={setVestingYears}
          cliffMonths={cliffMonths}
          setCliffMonths={setCliffMonths}
          vestingFrequency={vestingFrequency}
          setVestingFrequency={setVestingFrequency}
        />

        <CompanyInfoForm
          companyValuation={companyValuation}
          setCompanyValuation={setCompanyValuation}
          totalShares={totalShares}
          setTotalShares={setTotalShares}
          currentSharePrice={calculations.currentSharePrice}
        />

        <FutureScenarioForm
          exitValuation={exitValuation}
          setExitValuation={setExitValuation}
          dilutionPercent={dilutionPercent}
          setDilutionPercent={setDilutionPercent}
        />
      </div>

      <ResultsSection
        calculations={calculations}
        shares={shares}
        totalShares={totalShares}
        strikePrice={strikePrice}
        dilutionPercent={dilutionPercent}
        exitValuation={exitValuation}
        vestingYears={vestingYears}
      />

      <VestingTimeline vestingSchedule={vestingSchedule} totalShares={shares} />

      <footer>
        <p>
          This calculator provides estimates for educational purposes only. Consult a financial advisor for
          personalized advice.
        </p>
      </footer>
    </div>
  );
}

export default App;
