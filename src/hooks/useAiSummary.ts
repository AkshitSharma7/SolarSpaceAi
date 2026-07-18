import { useQuery } from '@tanstack/react-query';
import { generateAiSummary } from '../services/groq';
import { type LocationData } from '../types/location';
import { type SolarCalculations } from '../hooks/useSolarCalculations';

export const useAiSummary = (
  location: LocationData | null,
  calculations: SolarCalculations | null
) => {
  return useQuery<string, Error>({
    // Cache key includes system size and location so if they change, we refetch
    queryKey: ['aiSummary', location?.lat, location?.lon, calculations?.systemSizeKw],
    queryFn: () => {
      if (!location || !calculations) {
        return Promise.reject(new Error('Missing required data for AI Summary'));
      }
      return generateAiSummary(location, calculations);
    },
    // Only run the query when we have both location and calculations
    enabled: !!location && !!calculations,
    staleTime: Infinity, // The math is deterministic, so the AI summary doesn't need to refresh unless inputs change
    retry: 1, // Don't retry infinitely on API key failures
    refetchOnWindowFocus: false,
  });
};
