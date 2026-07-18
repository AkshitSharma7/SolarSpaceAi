import { useMemo } from 'react';
import { useSettingsState } from './useSettings';
import { type ClimateSummary } from '../types/climate';

export interface SolarCalculations {
  systemSizeKw: number;
  monthlyGeneration: Record<string, number>; // Month (YYYY-MM) -> kWh
  yearlyGeneration: number;
  yearlySavings: number;
  paybackPeriodYears: number;
  co2ReductionKg: number;
}

export const useSolarCalculations = (climateData: ClimateSummary | undefined): SolarCalculations | null => {
  const { settings } = useSettingsState();

  return useMemo(() => {
    if (!climateData) return null;

    // 1. Calculate System Size
    // System Size (kW) = (Monthly Bill / Rate) / (30 * Peak Sun Hours)
    const dailyEnergyNeeded = settings.monthlyBill / settings.electricityRate / 30;
    const systemSizeKw = dailyEnergyNeeded / climateData.peakSunHours;

    // 2. Calculate Generation
    const efficiency = settings.systemEfficiency / 100;
    const pr = settings.performanceRatio / 100;
    
    let yearlyGeneration = 0;
    const monthlyGeneration: Record<string, number> = {};

    // Calculate daily and aggregate to monthly/yearly
    climateData.daily.forEach(dayRecord => {
      // Daily Generation (kWh) = System Size * Irradiance * Efficiency * Performance Ratio
      const dailyGen = systemSizeKw * dayRecord.irradiance * efficiency * pr;
      
      const month = dayRecord.date.substring(0, 7);
      if (!monthlyGeneration[month]) {
        monthlyGeneration[month] = 0;
      }
      monthlyGeneration[month] += dailyGen;
      yearlyGeneration += dailyGen;
    });

    // 3. Economics
    const yearlySavings = yearlyGeneration * settings.electricityRate;
    
    // Payback Period (years) = (System Size * 3000) / Yearly Savings
    // assuming $3000/kW install cost
    const installCost = systemSizeKw * 3000;
    const paybackPeriodYears = installCost / yearlySavings;

    // 4. Environmental Impact
    // CO2 Reduction (kg) = Yearly Generation * 0.4
    const co2ReductionKg = yearlyGeneration * 0.4;

    return {
      systemSizeKw,
      monthlyGeneration,
      yearlyGeneration,
      yearlySavings,
      paybackPeriodYears,
      co2ReductionKg
    };
  }, [climateData, settings]);
};
