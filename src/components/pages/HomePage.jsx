import React, { useEffect } from "react";
import bld1 from "../../assets/building1.jpg";
import bld2 from "../../assets/building2.jpg";
import bld3 from "../../assets/building3.jpg";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { pageAnimation } from "../../animations/Pageanimation";
import propertiesData from "../../data/propertiesData";
import PropertySlider from "../listings/PropertySlider";
import SectionHeading from "../common/SectionHeading";
import Whychooseus from "../Home/Whychooseus";
import StatsSection from "../Home/StatsSection";
import Contact from "../Home/Contact";
import Trust from "../Home/Trust";
import Finalsection from "../Home/Finalsection";
import Footer from "../common/Footer";

const HomePage = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrolltocontact) {
      setTimeout(() => {
        document
          .getElementById("contact")
          .scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [location]);

  return (
    <motion.div
      variants={pageAnimation}
      initial="hidden"
      animate="show"
      exit="exit"
    >
      {/* HERO */}
      <div className="relative w-full h-[60vh] lg:h-[70vh] overflow-hidden z-0 mt-4 ">
        {/* Image 1 */}
        <img
          src={bld1}
          className="absolute inset-0 w-full h-full object-cover animate-slide-1"
          alt="Dubai Property"
        />

        {/* Image 2 */}
        <img
          src={bld2}
          className="absolute inset-0 w-full h-full object-cover animate-slide-2"
          alt="Dubai Property"
        />

        {/* Image 3 */}
        <img
          src={bld3}
          className="absolute inset-0 w-full h-full object-cover animate-slide-3"
          alt="Dubai Property"
        />

        <div className="absolute inset-0 bg-black/40"></div>

        {/* Text */}

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Find Your Dream Property in Dubai
            </h1>
            <p className="text-lg md:text-xl">
              Luxury apartments, villas & studios
            </p>
            <div>
              <Link to="/listings">
                <button className="mt-6 bg-green-600 hover:bg-green-700 transition px-6 py-3 rounded font-semibold">
                  Browse Properties
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div>
        <SectionHeading
          title="Featured properties"
          tagline="Luxury Apartments • Premium Villas • Trusted Listings •  "
        />
        <PropertySlider properties={propertiesData.slice(0, 4)} />
        <Whychooseus />
        <StatsSection />
        <Trust />
        <Contact />
        <Finalsection />
        <Footer />
      </div>
    </motion.div>
  );
};

export default HomePage;
