import React, { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import Filter from "../components/Filter";
import Countries from "../components/Countries";
import { fetchAllCountries } from "../api";

const HomePage = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");

  useEffect(() => {
    fetchAllCountries()
      .then((data) => {
        const sorted = data.sort((a, b) =>
          a.name.common.localeCompare(b.name.common)
        );
        setCountries(sorted);
        setFilteredCountries(sorted);

        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching countries:", error);
        setLoading(false);
      });
  }, []);

  const handleSearchChange = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchTerm(value);
    filterCountries(value, selectedRegion);
  };

  const handleRegionChange = (region) => {
    setSelectedRegion(region);
    filterCountries(searchTerm, region);
  };

  const filterCountries = (search, region) => {
    let filtered = countries;

    if (region) {
      filtered = filtered.filter(
        (country) => country.region.toLowerCase() === region.toLowerCase()
      );
    }

    if (search) {
      filtered = filtered.filter((country) =>
        country.name.common.toLowerCase().includes(search)
      );
    }

    setFilteredCountries(filtered);
  };

  if (loading) return <p>Loading...</p>;
  return (
    <div className="md:px-20 px-6 pt-13">
      <div className="flex md:flex-row flex-col gap-10 md:justify-between md:items-center">
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
        />
        <Filter
          selectedRegion={selectedRegion}
          onRegionChange={handleRegionChange}
        />
      </div>
      <Countries countries={filteredCountries} />
    </div>
  );
};

export default HomePage;
