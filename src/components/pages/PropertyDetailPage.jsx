import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import propertiesData from "../../data/propertiesData";
import { motion } from "framer-motion";

const PropertyDetailsPage = () => {
  const { id } = useParams(); // URL se id nikal raha
  const navigate = useNavigate();

  // string id ko number me convert karke property find kar rahe
  const property = propertiesData.find((item) => item.id === Number(id));

  if (!property) {
    return <div className="text-center mt-20">Property not found</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="px-4 md:px-10 py-10 space-y-20"
    >
      {/* ================= HERO SECTION ================= */}
      <section className="grid md:grid-cols-2 gap-10">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-[400px] object-cover rounded-xl"
        />

        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{property.title}</h1>
          <p className="text-gray-500">📍 {property.location}</p>

          <p className="text-2xl font-semibold text-green-600">
            {property.price}
          </p>

          <div className="flex gap-6 text-gray-600">
            <p>🛏 {property.beds} Beds</p>
            <p>🚿 {property.baths} Baths</p>
            <p>📐 {property.size}</p>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="mt-6 px-6 py-3 bg-gray-800 text-white rounded hover:bg-black"
          >
            ← Back to Listings
          </button>
        </div>
      </section>

      {/* ================= DESCRIPTION SECTION ================= */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Property Description</h2>

        <p className="text-gray-600 leading-relaxed max-w-4xl">
          This premium property offers a perfect blend of luxury, comfort, and
          modern architecture. Designed for urban living, it provides spacious
          interiors, natural lighting, and breathtaking views. Ideal for
          families and investors seeking long-term value.
        </p>
      </section>

      {/* ================= AMENITIES SECTION ================= */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Amenities & Features</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            "🏊 Swimming Pool",
            "🏋️ Gym",
            "🚗 Parking",
            "🛡 24/7 Security",
            "🌳 Garden Area",
            "🛗 Elevator",
            "📶 High Speed Internet",
            "🐾 Pet Friendly",
          ].map((item, index) => (
            <div
              key={index}
              className="bg-gray-100 p-4 rounded text-center font-medium"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* ================= LOCATION INFO ================= */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Location Highlights</h2>

        <ul className="list-disc pl-6 text-gray-600 space-y-2">
          <li>5 minutes from Metro Station</li>
          <li>Near Dubai Mall & Business Hub</li>
          <li>Easy access to highways</li>
          <li>Top schools and hospitals nearby</li>
        </ul>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="bg-green-600 text-white p-10 rounded-xl text-center space-y-6">
        <h2 className="text-3xl font-bold">Interested in this property?</h2>

        <p>Contact our agent today to schedule a visit or get more details.</p>

        <button className="px-8 py-3 bg-white text-green-600 font-semibold rounded hover:bg-gray-100">
          Enquire Now
        </button>
      </section>
    </motion.div>
  );
};

export default PropertyDetailsPage;
