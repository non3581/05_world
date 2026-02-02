import React from 'react';
import { type Country } from '../types/country';
import { Link } from 'react-router-dom';

interface Props {
  country: Country;
}

const CountryCard: React.FC<Props> = ({ country }) => {
  return (
    // ใช้ Link เพื่อเตรียมสำหรับ Routing ใน Part 2
    <Link to={`/country/${country.cca3}`} className="bg-card-bg text-text-main rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer h-full flex flex-col">
      <img 
        src={country.flags.svg} 
        alt={country.flags.alt || `Flag of ${country.name.common}`} 
        className="w-full h-60 object-cover"
      />
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="font-bold text-lg mb-4">{country.name.common}</h3>
        <div className="text-sm space-y-1">
          <p><span className="font-semibold">Population:</span> {country.population.toLocaleString()}</p>
          <p><span className="font-semibold">Region:</span> {country.region}</p>
          <p><span className="font-semibold">Capital:</span> {country.capital ? country.capital[0] : 'N/A'}</p>
        </div>
      </div>
    </Link>
  );
};

export default CountryCard;