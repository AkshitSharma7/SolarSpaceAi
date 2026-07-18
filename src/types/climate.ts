import { type LocationData } from './location';

export interface DailyClimateRecord {
  date: string;            // ISO yyyy-mm-dd
  irradiance: number;      // kWh/m²/day
  temperature: number;     // °C
  windSpeed: number;       // m/s
  humidity: number;        // %
}

export interface MonthlyAverage {
  irradiance: number; 
  temperature: number; 
  windSpeed: number; 
  humidity: number;
}

export interface ClimateSummary {
  location: LocationData;
  daily: DailyClimateRecord[];
  monthlyAverages: Record<string, MonthlyAverage>;
  annualAverageIrradiance: number;
  peakSunHours: number;      // ≈ annualAverageIrradiance, same units
  solarSuitabilityScore: number; // 0-100
}
