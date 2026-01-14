import React from "react";

const PropertyFilter = ({
  selectedCity,
  onCityChange,
  searchTerm,
  onSearchChange,
}) => {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:gap-6 w-full">
      {/*title filter */}
      <input
        type="text"
        placeholder="Search Property.."
        className="w-full md:w-72 border px-4 py-2 rounded"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      {/*loaction filter */}
      <select
        className="w-full md:w-64 border px-4 py-2 rounded"
        value={selectedCity}
        onChange={(e) => onCityChange(e.target.value)}
      >
        <option value="All">All Locations</option>
        <option value="Dubai Creek">Dubai Creek</option>
        <option value="Palm Jumeirah">Palm Jumeirah</option>
        <option value="Burj Khalifa">Burj Khalifa</option>
        <option value="Dubai Marina">Dubai Marina</option>
        <option value="Business Bay">Business Bay</option>
        <option value="Jumeirah Beach">Jumeirah Beach</option>
        <option value="Mall of the Emirates">Mall of the Emirates</option>
      </select>
    </div>
  );
};

export default PropertyFilter;
