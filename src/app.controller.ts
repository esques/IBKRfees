import { FeeCalculatorService, FeeCalculation } from './fee-calculator.service';

export interface AppScope extends ng.IScope {
  orderValue: number;
  monthlyVolume: number;
  calculation: FeeCalculation | null;
  overviewTable: FeeCalculation[];
  breakEvenPoint: number;
  
  calculateFees(): void;
  formatCurrency(value: number): string;
  formatPercentage(value: number): string;
}

export class AppController {
  constructor(private $scope: AppScope) {
    this.initializeScope();
  }

  private initializeScope(): void {
    const feeCalculator = new FeeCalculatorService();
    
    // Initialize scope variables
    this.$scope.orderValue = 1000;
    this.$scope.monthlyVolume = 0;
    this.$scope.calculation = null;
    this.$scope.overviewTable = feeCalculator.getOverviewTable();
    this.$scope.breakEvenPoint = feeCalculator.calculateBreakEvenPoint();

    // Scope methods
    this.$scope.calculateFees = () => {
      if (this.$scope.orderValue && this.$scope.orderValue > 0) {
        this.$scope.calculation = feeCalculator.calculateFees(
          this.$scope.orderValue,
          this.$scope.monthlyVolume || 0
        );
      }
    };

    this.$scope.formatCurrency = (value: number): string => {
      return new Intl.NumberFormat('de-DE', {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(value);
    };

    this.$scope.formatPercentage = (value: number): string => {
      const percentage = (value / this.$scope.orderValue) * 100;
      return percentage.toFixed(3) + '%';
    };

    // Calculate initial fees
    this.$scope.calculateFees();

    // Watch for changes in order value
    this.$scope.$watch('orderValue', () => {
      if (this.$scope.orderValue) {
        this.$scope.calculateFees();
      }
    });

    this.$scope.$watch('monthlyVolume', () => {
      if (this.$scope.orderValue) {
        this.$scope.calculateFees();
      }
    });
  }
}

AppController.$inject = ['$scope'];
