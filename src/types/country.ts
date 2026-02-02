// src/types/country.ts
export interface Country {
  cca3: string; // รหัสประเทศ (ใช้เป็น ID)
  name: {
    common: string;
    nativeName?: {
      [key: string]: { common: string };
    };
  };
  flags: {
    svg: string;
    alt: string;
  };
  population: number;
  region: string;
  capital?: string[];
  subregion?: string;
  tld?: string[];
  currencies?: {
    [key: string]: { name: string; symbol: string };
  };
  languages?: {
    [key: string]: string;
  };
  borders?: string[];
  latlng: [number, number]; // สำหรับแผนที่
}