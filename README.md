# IBKRfees - Xetra Edition

⚠️ **EXPERIMENTAL PROJECT - NOT FOR INVESTMENT DECISIONS** ⚠️

**IMPORTANT DISCLAIMER**: This is an experimental fee calculator for educational purposes only. DO NOT use this for actual investment decisions. The calculations may be completely wrong, inaccurate, or outdated. Always do your own research and consult Interactive Brokers' official documentation before making any trading decisions. No warranties are given regarding the accuracy of any calculations.

A experimental fee calculator for Interactive Brokers (IBKR) ETF trading on the Xetra market in Germany. This application attempts to compare fixed vs. tiered pricing structures.

## 🌐 Live Demo

**Try the calculator**: [https://esques.github.io/IBKRfees/](https://esques.github.io/IBKRfees/)

⚠️ **Remember**: This is experimental software - do not use for actual investment decisions!

## Features

- **Real-time Fee Calculation**: Enter any order size in EUR and get instant fee estimates
- **Fixed vs. Tiered Comparison**: See both pricing models side-by-side with recommendations
- **Detailed Fee Breakdown**: View IBKR commission, Xetra fees, and clearing fees separately
- **Break-even Analysis**: Discover the optimal order size where pricing models intersect
- **Overview Table**: Compare fees across different order sizes (€10 to €10M)
- **Monthly Volume Consideration**: Factor in your trading volume for accurate tiered pricing
- **Germany-Specific**: Focused exclusively on IBKR fees for German/Xetra market

## Technology Stack

- **Frontend**: AngularJS 1.8 + TypeScript
- **Build Tool**: Vite 4.5
- **Styling**: Tailwind CSS 3.3
- **Package Manager**: npm

## Accurate Fee Structure

### Fixed Pricing (IBKR Commission Only)
- **Rate**: 0.1% of trade value
- **Minimum**: €4.00 per trade
- **Maximum**: No upper limit documented
- **Important**: Fixed pricing excludes exchange and clearing fees

### Tiered Pricing (All-Inclusive)
**IBKR Commission Rates (Monthly Trading Volume Based):**
- **0.05%** for Monthly Trade Value ≤ €50,000,000
- **0.03%** for Monthly Trade Value €50,000,000.01 - €100,000,000
- **0.02%** for Monthly Trade Value €100,000,000.01 - €500,000,000
- **0.015%** for Monthly Trade Value > €500,000,000

**IBKR Commission Limits:**
- **Minimum**: €1.25 per trade
- **Maximum**: €29.00 per trade

**Additional Fees (Tiered Only):**

#### Xetra Exchange Fees (ETFs)
- **Rate**: 0.0036% of trade value
- **Minimum**: €0.90 per trade (standard orders)
- **Maximum**: €72.00 per trade (standard orders)

#### Clearing Fees
- **Structure**: €0.02 fixed + 0.0008% of trade value
- **Maximum**: €4.00 per trade

## Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd IBKRfees
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

## Usage

1. **Enter Order Value**: Input your desired trade amount in EUR
2. **Optional Monthly Volume**: Add your monthly trading volume for accurate tiered pricing
3. **View Results**: Compare fixed vs. tiered fees with recommendations
4. **Detailed Breakdown**: See exact IBKR commission, Xetra fees, and clearing fees
5. **Analyze Break-even**: Check the optimal order size for each pricing model
6. **Review Overview**: Compare fees across various order sizes in the table

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run serve` - Serve production build on port 3000

## Project Structure

```
IBKRfees/
├── src/
│   ├── app.ts                    # Main AngularJS application
│   ├── app.controller.ts         # Application controller
│   ├── fee-calculator.service.ts # Fee calculation logic
│   └── style.css                # Tailwind CSS styles
├── index.html                   # Main HTML template
├── vite.config.ts              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Project dependencies
```

## Fee Calculation Logic

The calculator implements IBKR's official fee structure with research-verified accuracy:

### Fixed Pricing Formula
```typescript
// Only IBKR commission (no exchange or clearing fees)
fee = Math.max(orderValue * 0.001, 4.00)
```

### Tiered Pricing Formula
```typescript
// IBKR Commission (rate varies by monthly volume):
// ≤ €50M: 0.05%
// €50M-€100M: 0.03%
// €100M-€500M: 0.02%
// > €500M: 0.015%
ibkrFee = Math.min(Math.max(orderValue * rate, 1.25), 29.00)

// Plus Xetra Exchange Fee:
xetraFee = Math.min(Math.max(orderValue * 0.000036, 0.90), 72.00)

// Plus Clearing Fee:
clearingFee = Math.min(0.02 + (orderValue * 0.000008), 4.00)

// Total Tiered Fee:
totalFee = ibkrFee + xetraFee + clearingFee
```

## Key Differences Between Pricing Models

| Aspect | Fixed Pricing | Tiered Pricing |
|--------|---------------|----------------|
| **IBKR Commission** | 0.1% (min €4.00) | 0.015%-0.05% (min €1.25, max €29.00) |
| **Xetra Exchange Fee** | €0.00 | 0.0036% (min €0.90, max €72.00) |
| **Clearing Fee** | €0.00 | €0.02 + 0.0008% (max €4.00) |
| **Best For** | Small orders | Large orders & high-volume traders |

## Data Sources

- [IBKR Europe Stock Commissions](https://www.interactivebrokers.ie/de/pricing/commissions-stocks-europe.php?re=europe)
- [Xetra (IBIS) Fees](https://www.interactivebrokers.ie/en/accounts/fees/IBIS-StkFees.php?nhf=T)

## ⚠️ CRITICAL DISCLAIMER ⚠️

**THIS IS AN EXPERIMENTAL PROJECT FOR EDUCATIONAL PURPOSES ONLY**

🚨 **DO NOT USE FOR INVESTMENT DECISIONS** 🚨

**NO WARRANTIES OR GUARANTEES:**
- This calculator may contain **COMPLETELY INCORRECT** calculations
- Fee structures may be **OUTDATED, WRONG, OR MISUNDERSTOOD**
- The code may have **BUGS OR ERRORS** that produce false results
- IBKR's actual fee structure may be **DIFFERENT** from what's implemented here
- **DO YOUR OWN RESEARCH** before making any trading decisions
- **CONSULT IBKR'S OFFICIAL DOCUMENTATION** for accurate fee information
- The author provides **NO WARRANTIES** of any kind regarding accuracy

**POTENTIAL RISKS:**
- Using incorrect fee calculations could lead to **FINANCIAL LOSSES**
- This tool should **NEVER** be used for actual trading decisions
- Always verify fees directly with Interactive Brokers before trading

**Legal Notice:**
This software is provided "AS IS" without warranty of any kind. The author disclaims all warranties and shall not be liable for any damages arising from the use of this software.

**Research Notes:**
- This calculator attempts to implement IBKR's published rates for Germany/Xetra ETF trading
- Fixed pricing excludes exchange and clearing fees (based on research)
- Tiered pricing includes all applicable fees (based on research)
- All calculations should be **INDEPENDENTLY VERIFIED** before use

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

Roland

## Acknowledgments

- Interactive Brokers for providing transparent fee structures
- Deutsche Börse (Xetra) for exchange fee information
- The research effort to ensure accurate fee calculations
- The open-source community for the excellent tools and libraries used
