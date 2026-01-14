import React, { useEffect, useState } from "react";
import propertiesData from "../../data/propertiesData";
import PropertyList from "../listings/PropertyList";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import PropertyFilter from "../listings/PropertyFilter";
import SortDropDown from "../listings/SortDropdown";
import SectionHeading from "../common/SectionHeading";

const ListingPage = () => {
  const [selectedCity, setSelectedCity] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortType, setSortType] = useState("");
  const [loading, setLoading] = useState(false);

  const applyFilter = () => {
    let data = [...propertiesData];

    // city filter
    if (selectedCity !== "All") {
      data = data.filter(
        (p) => p.city.toLowerCase() === selectedCity.toLowerCase()
      );
    }

    // search filter
    if (searchTerm) {
      data = data.filter((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // sorting
    if (sortType === "priceLow") {
      data.sort((a, b) => a.price - b.price);
    }

    if (sortType === "priceHigh") {
      data.sort((a, b) => b.price - a.price);
    }

    return data;
  };

  const filteredProperties = applyFilter();

  // spinner on filter change
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [selectedCity, searchTerm, sortType]);

  return (
    <div className="px-4 mt-20 ">
      {/* FILTER BAR */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-center mb-8 ">
        <PropertyFilter
          selectedCity={selectedCity}
          onCityChange={setSelectedCity}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        <SortDropDown sortType={sortType} onSortChange={setSortType} />
      </div>
      <SectionHeading title="Browse All Properties" showunderline />

      {/* DATA */}
      {loading ? (
        <LoadingSpinner />
      ) : filteredProperties.length > 0 ? (
        <PropertyList properties={filteredProperties} />
      ) : (
        <p className="text-center text-gray-500">No properties found 😢</p>
      )}
    </div>
  );
};

export default ListingPage;
