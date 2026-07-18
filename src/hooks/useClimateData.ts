import { useQuery } from '@tanstack/react-query';
import { fetchNasaPowerData } from '../services/nasaPower';
import { transformClimateData } from '../utils/climateTransforms';
import { type LocationData } from '../types/location';
import { type ClimateSummary } from '../types/climate';

// Get the most recently completed calendar year
const getLastFullYear = () => {
  const currentYear = new Date().getFullYear();
  return (currentYear - 1).toString();
};

export const useClimateData = (location: LocationData | null) => {
  const year = getLastFullYear();

  return useQuery<ClimateSummary, Error>({
    queryKey: ['climateData', location?.lat, location?.lon, year],
    queryFn: async () => {
      if (!location || location.lat === undefined || location.lon === undefined) {
        return Promise.reject(new Error('Location is required'));
      }
      const rawData = await fetchNasaPowerData(location.lat, location.lon, year, year);
      return transformClimateData(rawData, location);
    },
    enabled: !!location && location.lat !== undefined && location.lon !== undefined,
    staleTime: 1000 * 60 * 60 * 24, // Cache for 24 hours
    retry: 2,
    refetchOnWindowFocus: false, // Don't refetch on window focus since historical data doesn't change
  });
};
