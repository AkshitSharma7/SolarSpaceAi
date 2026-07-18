import axios from 'axios';

// Nominatim API requires a custom User-Agent to comply with usage policy
const apiClient = axios.create({
  baseURL: 'https://nominatim.openstreetmap.org',
  headers: {
    'User-Agent': 'SolarSpaceAI/1.0 (contact: support@solarspaceai.app)'
  }
});

export interface GeocodeResult {
  place_id: number;
  lat: string;
  lon: string;
  display_name: string;
  boundingbox: string[];
}

export const geocodeLocation = async (query: string): Promise<GeocodeResult[]> => {
  if (!query.trim()) return [];
  
  const response = await apiClient.get<GeocodeResult[]>('/search', {
    params: {
      q: query,
      format: 'json',
      addressdetails: 1,
      limit: 5,
    }
  });
  return response.data;
};

export const reverseGeocode = async (lat: number, lon: number): Promise<GeocodeResult | null> => {
  const response = await apiClient.get<GeocodeResult>('/reverse', {
    params: {
      lat,
      lon,
      format: 'json',
    }
  });
  return response.data || null;
};
