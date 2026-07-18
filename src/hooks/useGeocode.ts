import { useQuery } from '@tanstack/react-query';
import { geocodeLocation, reverseGeocode, type GeocodeResult } from '../services/geocoding';

export const useGeocodeSearch = (debouncedQuery: string) => {
  return useQuery<GeocodeResult[], Error>({
    queryKey: ['geocode', debouncedQuery],
    queryFn: () => geocodeLocation(debouncedQuery),
    enabled: debouncedQuery.length > 2,
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
    retry: 1, // Only retry once if rate limited or network error
  });
};

export const useReverseGeocode = (lat: number | null, lon: number | null) => {
  return useQuery<GeocodeResult | null, Error>({
    queryKey: ['reverseGeocode', lat, lon],
    queryFn: () => {
      if (lat === null || lon === null) return Promise.resolve(null);
      return reverseGeocode(lat, lon);
    },
    enabled: lat !== null && lon !== null,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};
