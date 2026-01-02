# Startup Equity Calculator

A React-based calculator to help you understand the true value of your startup equity compensation.

## Live Demo

Visit: `https://YOUR_USERNAME.github.io/equity-calculator/`

## Features

- Real-time calculations as you adjust inputs
- Visual vesting timeline
- Mobile responsive dark theme
- No backend required - runs entirely in browser

## Calculation Methods

### Current Value

**Ownership Percentage**
```
ownership = your_shares / total_shares_outstanding
```

**Current Share Price**
```
share_price = company_valuation / total_shares_outstanding
```

**Current Paper Value**
```
paper_value = your_shares × current_share_price
```

**Exercise Cost** (for stock options)
```
exercise_cost = your_shares × strike_price
```
For RSUs, strike price is $0, so exercise cost is $0.

**Current Net Value**
```
net_value = paper_value - exercise_cost
```

### Future Projections

**Post-Dilution Ownership**
```
future_ownership = current_ownership × (1 - dilution_percent / 100)
```
Dilution occurs when companies raise new funding rounds and issue additional shares, reducing existing shareholders' percentage ownership.

**Gross Value at Exit**
```
gross_exit_value = future_ownership × exit_valuation
```

**Net Value at Exit**
```
net_exit_value = gross_exit_value - exercise_cost
```

**Effective Annual Compensation**
```
annual_equity_comp = net_exit_value / vesting_years
```
This represents the annualized value of your equity if the company exits at the projected valuation.

### Vesting Schedule

Standard vesting schedules include:
- **Cliff**: Initial period (typically 12 months) before any shares vest
- **Vesting frequency**: How often shares vest after the cliff (monthly, quarterly, or yearly)

**Shares vested at cliff**
```
cliff_shares = total_shares × (cliff_months / total_vesting_months)
```

**Shares vested per period** (after cliff)
```
periodic_shares = total_shares × (period_months / total_vesting_months)
```

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

This project is configured for GitHub Pages deployment. Push to the `main` branch and GitHub Actions will automatically build and deploy.

To deploy manually:
1. Run `npm run build`
2. Deploy the `dist/` folder to any static hosting service

## Disclaimer

This calculator provides estimates for educational purposes only. Actual equity value depends on many factors not modeled here, including:
- Liquidation preferences
- Participating vs non-participating preferred stock
- Tax implications (AMT, capital gains, etc.)
- Vesting acceleration clauses
- Company-specific option exercise windows

Consult a financial advisor and tax professional for personalized advice.
