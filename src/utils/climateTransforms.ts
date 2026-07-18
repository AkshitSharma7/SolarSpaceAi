import { type RawNasaPowerResponse } from '../services/nasaPower';
import { type ClimateSummary, type DailyClimateRecord, type MonthlyAverage } from '../types/climate';
import { type LocationData } from '../types/location';

export const transformClimateData = (raw: RawNasaPowerResponse, location: LocationData): ClimateSummary => {
  const { ALLSKY_SFC_SW_DWN, T2M, WS2M, RH2M } = raw.properties.parameter;
  
  const daily: DailyClimateRecord[] = [];
  
  // The API keys are formatted as YYYYMMDD
  // We'll iterate through one of the parameters to get all dates
  for (const dateKey of Object.keys(ALLSKY_SFC_SW_DWN)) {
    const irradiance = ALLSKY_SFC_SW_DWN[dateKey];
    const temperature = T2M[dateKey];
    const windSpeed = WS2M[dateKey];
    const humidity = RH2M[dateKey];

    // Filter out -999 sentinel values
    if (
      irradiance === -999 || 
      temperature === -999 || 
      windSpeed === -999 || 
      humidity === -999
    ) {
      continue;
    }

    // Convert YYYYMMDD to YYYY-MM-DD
    const dateStr = `${dateKey.substring(0, 4)}-${dateKey.substring(4, 6)}-${dateKey.substring(6, 8)}`;

    daily.push({
      date: dateStr,
      irradiance,
      temperature,
      windSpeed,
      humidity
    });
  }

  // Aggregate monthly averages
  const monthlyAverages: Record<string, MonthlyAverage> = {};
  
  // Group by month
  const monthlyGroups: Record<string, DailyClimateRecord[]> = {};
  for (const record of daily) {
    // extract YYYY-MM
    const month = record.date.substring(0, 7); 
    if (!monthlyGroups[month]) {
      monthlyGroups[month] = [];
    }
    monthlyGroups[month].push(record);
  }

  // Calculate means
  for (const month of Object.keys(monthlyGroups)) {
    const group = monthlyGroups[month];
    const sum = group.reduce(
      (acc, curr) => ({
        irradiance: acc.irradiance + curr.irradiance,
        temperature: acc.temperature + curr.temperature,
        windSpeed: acc.windSpeed + curr.windSpeed,
        humidity: acc.humidity + curr.humidity,
      }),
      { irradiance: 0, temperature: 0, windSpeed: 0, humidity: 0 }
    );

    monthlyAverages[month] = {
      irradiance: sum.irradiance / group.length,
      temperature: sum.temperature / group.length,
      windSpeed: sum.windSpeed / group.length,
      humidity: sum.humidity / group.length,
    };
  }

  // Annual Average Irradiance
  const annualAverageIrradiance = daily.reduce((sum, curr) => sum + curr.irradiance, 0) / daily.length;
  
  // Peak Sun Hours is approximately equal to annual average irradiance
  const peakSunHours = annualAverageIrradiance;

  // Calculate overall annual averages for suitability score
  const annualTemp = daily.reduce((sum, curr) => sum + curr.temperature, 0) / daily.length;
  const annualHumidity = daily.reduce((sum, curr) => sum + curr.humidity, 0) / daily.length;

  // Suitability Score Formula
  // score = clamp( (irradiance/6.5)*70 + (1 - abs(temp-25)/40)*20 + (1 - humidity/100)*10, 0, 100 )
  const rawScore = 
    (annualAverageIrradiance / 6.5) * 70 +
    (1 - Math.abs(annualTemp - 25) / 40) * 20 +
    (1 - annualHumidity / 100) * 10;
    
  const solarSuitabilityScore = Math.min(Math.max(rawScore, 0), 100);

  return {
    location,
    daily,
    monthlyAverages,
    annualAverageIrradiance,
    peakSunHours,
    solarSuitabilityScore
  };
};
