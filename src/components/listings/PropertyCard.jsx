import { useNavigate } from "react-router-dom";
import bld1 from "../../assets/building1.jpg";

const PropertyCard = ({ item }) => {
  const navigate = useNavigate();

  if (!item) return null; // ✅ prevents the undefined error

  return (
    <div //snap-start - clean alignment group-scalable UI and for hover effects
      className="relative 
      group
      snap-start 
      lg:min-w-[30%]
      sm:min-w-[45%]
      min-w-[92%]
      h-[420px]
   "
    >
      <img
        src={item.image || bld1}
        alt={item.title}
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/50"></div>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
        <h1 className="text-xl font-bold">{item.title}</h1>
        <p>{item.city}</p>
        <p>₹ {item.price}</p>

        <button
          onClick={() => navigate(`/property/${item.id}`)}
          className="mt-4 bg-green-600 px-4 py-2 rounded"
        >
          More Details
        </button>
      </div>
    </div>
  );
};

export default PropertyCard;
