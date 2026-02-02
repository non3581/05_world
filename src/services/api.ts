import axios from 'axios';
import { type Country } from '../types/country';

const BASE_URL = 'https://restcountries.com/v3.1';

export const countryService = {
  getAllCountries: async (): Promise<Country[]> => {
    const fields = 'name,flags,population,region,capital,cca3';
    const response = await axios.get(`${BASE_URL}/all?fields=${fields}`);
    return response.data;
  },

  getCountryByCode: async (code: string): Promise<Country> => {
    // API นี้ return เป็น array แม้จะหาตัวเดียว เราเลยต้องเอา [0]
    const response = await axios.get(`${BASE_URL}/alpha/${code}`);
    return response.data[0];
  },
  getWikiSummary: async (countryName: string): Promise<string> => {
    try {
      const response = await fetch(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(countryName)}`
      );
      const data = await response.json();
      return data.extract || "No summary available.";
    } catch {
      return "Could not load summary.";
    }
  }
};