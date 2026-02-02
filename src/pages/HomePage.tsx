import React, { useEffect, useState } from "react";
import { type Country } from "../types/country";
import { countryService } from "../services/api";
import CountryCard from "../components/CountryCard";
import SkeletonCard from "../components/SkeletonCard";

const HomePage: React.FC = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedRegion, setSelectedRegion] = useState<string>("All");
  const itemsPerPage = 12;
  const filteredCountries = countries.filter((country) => {
    const matchesSearch = country.name.common
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesRegion =
      selectedRegion === "All" || country.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  const currentItems = filteredCountries.slice(
    indexOfFirstItem,
    indexOfLastItem,
  );

  const totalPages = Math.ceil(filteredCountries.length / itemsPerPage);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await countryService.getAllCountries();
        setCountries(data);
      } catch (error) {
        console.error("Error fetching countries:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {[...Array(8)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex justify-between items-center ">
        <input
          type="text"
          placeholder="🔍 Search for a country..."
          className="w-full md:w-1/3 p-4 rounded-lg shadow-sm border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
        className="p-4 rounded-lg bg-card-bg shadow-sm border border-gray-200 dark:border-gray-700 focus:outline-none"
        value={selectedRegion}
        onChange={(e) => setSelectedRegion(e.target.value)}
      >
        <option value="All">Filter by Region</option>
        <option value="Africa">Africa</option>
        <option value="Americas">Americas</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Oceania">Oceania</option>
      </select>
      </div>
      
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-12 mb-8">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-button-hover-bg hover:text-button-hover-text transition-colors"
          >
            Previous
          </button>

          <div className="flex gap-1 overflow-x-auto max-w-[200px] md:max-w-none">
            <span className="px-4 py-2 font-medium">
              Page {currentPage} of {totalPages}
            </span>
          </div>

          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-button-hover-bg hover:text-button-hover-text transition-colors"
          >
            Next
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {currentItems.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-12 mb-8">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-button-hover-bg hover:text-button-hover-text transition-colors"
          >
            Previous
          </button>

          <div className="flex gap-1 overflow-x-auto max-w-[200px] md:max-w-none">
            <span className="px-4 py-2 font-medium">
              Page {currentPage} of {totalPages}
            </span>
          </div>

          <button
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded-lg border border-gray-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-button-hover-bg hover:text-button-hover-text transition-colors"
          >
            Next
          </button>
        </div>
      )}
      {filteredCountries.length === 0 && (
        <p className="text-center text-gray-500">
          No countries found matching your search.
        </p>
      )}
    </div>
  );
};

export default HomePage;
