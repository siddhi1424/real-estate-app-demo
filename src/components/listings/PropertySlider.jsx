import React from "react";
import PropertyCard from "./PropertyCard";

const PropertySlider = ({ properties }) => {
  return (
    //snap-x -smooth UX
    <div className="flex mt-4  gap-4 overflow-x-auto snap-x ">
      {properties.map((item) => (
        <PropertyCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default PropertySlider;
