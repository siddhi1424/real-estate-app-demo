import PropertyCard from "./PropertyCard";

const PropertyList = ({ properties }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
      {properties.map((item) => (
        <PropertyCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default PropertyList;
