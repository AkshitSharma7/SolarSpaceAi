import axios from 'axios';

const NASA_POWER_BASE_URL = 'https://power.larc.nasa.gov/api/temporal/daily/point';

export interface RawNasaPowerResponse {
  properties: {
    parameter: {
      ALLSKY_SFC_SW_DWN: Record<string, number>;
      T2M: Record<string, number>;
      WS2M: Record<string, number>;
      RH2M: Record<string, number>;
    };
  };
  messages: string[];
}

export const fetchNasaPowerData = async (
  lat: number,
  lon: number,
  startYear: string,
  endYear: string
): Promise<RawNasaPowerResponse> => {
  const response = await axios.get<RawNasaPowerResponse>(NASA_POWER_BASE_URL, {
    params: {
      parameters: 'ALLSKY_SFC_SW_DWN,T2M,WS2M,RH2M',
      community: 'RE',
      longitude: lon,
      latitude: lat,
      start: `${startYear}0101`,
      end: `${endYear}1231`,
      format: 'JSON',
    },
  });

  return response.data;
};
