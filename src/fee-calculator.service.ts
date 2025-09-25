export interface FeeCalculation {
  orderValue: number;
  fixedFee: number;
  tieredFee: number;
  fixedBreakdown: FeeBreakdown;
  tieredBreakdown: FeeBreakdown;
  recommendedPricing: 'fixed' | 'tiered';
  savings: number;
}

export interface FeeBreakdown {
  ibkrCommission: number;
  xetraFee: number;
  clearingFee: number;
  total: number;
}

export class FeeCalculatorService {
  // IBKR Fixed Pricing for Germany/Europe
  private readonly FIXED_COMMISSION_RATE = 0.001; // 0.1%
  private readonly FIXED_MIN_COMMISSION = 4.00; // 4 EUR minimum
  // Note: No maximum commission found in IBKR documentation for Europe fixed pricing

  // IBKR Tiered Pricing for Germany/Europe (monthly volume based)
  private readonly TIERED_RATES = [
    { threshold: 0, rate: 0.0005 }, // 0.05% for Monthly Trade Value <= 50,000,000
    { threshold: 50000000, rate: 0.0003 }, // 0.03% for Monthly Trade Value 50,000,000.01 - 100,000,000
    { threshold: 100000000, rate: 0.0002 }, // 0.02% for Monthly Trade Value 100,000,000.01 - 500,000,000
    { threshold: 500000000, rate: 0.00015 }, // 0.015% for Monthly Trade Value > 500,000,000
  ];
  private readonly TIERED_MIN_COMMISSION = 1.25; // 1.25 EUR minimum PER ORDER
  private readonly TIERED_MAX_COMMISSION = 29.00; // 29 EUR maximum PER ORDER

  // Xetra Exchange Fees (ETFs)
  private readonly XETRA_RATE = 0.000036; // 0.0036% of trade value for ETFs (standard orders)
  private readonly XETRA_MIN_FEE = 0.90; // 0.90 EUR minimum for standard orders
  private readonly XETRA_MAX_FEE = 72.00; // 72 EUR maximum for standard orders

  // Clearing Fees
  private readonly CLEARING_FIXED_FEE = 0.02; // EUR 0.02 fixed
  private readonly CLEARING_VARIABLE_RATE = 0.000008; // 0.0008% of trade value
  private readonly CLEARING_MAX_FEE = 4.00; // EUR 4.00 maximum per trade


  calculateFixedFee(orderValue: number): FeeBreakdown {
    const ibkrCommission = Math.max(orderValue * this.FIXED_COMMISSION_RATE, this.FIXED_MIN_COMMISSION);
    

    return {
      ibkrCommission: Math.round(ibkrCommission * 100) / 100,
      xetraFee: 0,
      clearingFee: 0,
      total: Math.round(ibkrCommission * 100) / 100
    };
  }

  calculateTieredFee(orderValue: number, monthlyVolume: number = 0): FeeBreakdown {
    // Find the appropriate tier rate based on monthly volume
    let rate = this.TIERED_RATES[0].rate;
    for (const tier of this.TIERED_RATES) {
      if (monthlyVolume >= tier.threshold) {
        rate = tier.rate;
      }
    }

    const ibkrCommission = Math.min(
      Math.max(orderValue * rate, this.TIERED_MIN_COMMISSION),
      this.TIERED_MAX_COMMISSION
    );
    
    const xetraFee = Math.min(
      Math.max(orderValue * this.XETRA_RATE, this.XETRA_MIN_FEE),
      this.XETRA_MAX_FEE
    );

    const clearingFee = Math.min(
      this.CLEARING_FIXED_FEE + (orderValue * this.CLEARING_VARIABLE_RATE),
      this.CLEARING_MAX_FEE
    );

    return {
      ibkrCommission: Math.round(ibkrCommission * 100) / 100,
      xetraFee: Math.round(xetraFee * 100) / 100,
      clearingFee: Math.round(clearingFee * 100) / 100,
      total: Math.round((ibkrCommission + xetraFee + clearingFee) * 100) / 100
    };
  }

  calculateFees(orderValue: number, monthlyVolume: number = 0): FeeCalculation {
    const fixedFees = this.calculateFixedFee(orderValue);
    const tieredFees = this.calculateTieredFee(orderValue, monthlyVolume);

    const recommendedPricing = fixedFees.total <= tieredFees.total ? 'fixed' : 'tiered';
    const savings = Math.abs(fixedFees.total - tieredFees.total);

    return {
      orderValue,
      fixedFee: fixedFees.total,
      tieredFee: tieredFees.total,
      fixedBreakdown: fixedFees,
      tieredBreakdown: tieredFees,
      recommendedPricing,
      savings: Math.round(savings * 100) / 100
    };
  }

  calculateBreakEvenPoint(): number {
    // Calculate the break-even point between fixed and tiered pricing
    // This is an approximation where fixed and tiered fees are equal
    let low = 100;
    let high = 1000000;
    let breakEven = 0;

    while (high - low > 1) {
      const mid = Math.floor((low + high) / 2);
      const calculation = this.calculateFees(mid);
      
      if (Math.abs(calculation.fixedFee - calculation.tieredFee) < 0.01) {
        breakEven = mid;
        break;
      } else if (calculation.fixedFee > calculation.tieredFee) {
        high = mid;
      } else {
        low = mid;
      }
    }

    return breakEven || Math.floor((low + high) / 2);
  }

  getOverviewTable(): FeeCalculation[] {
    const orderSizes = [10, 100, 1000, 10000, 100000, 1000000, 10000000];
    return orderSizes.map(size => this.calculateFees(size));
  }
}
