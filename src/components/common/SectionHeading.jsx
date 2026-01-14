import React from "react";
import { easeInOut, motion } from "framer-motion";

const SectionHeading = ({ title, tagline, showunderline = false }) => {
  return (
    <div className="text-center  text-green-600  mt-3 overflow-hidden">
      <h2 className="text-3xl md:text-4xl font-bold ">{title}</h2>

      {tagline && (
        <div>
          <motion.div
            className="whitespace-nowrap  text-black font-medium"
            animate={{ x: ["100%", "-100%"] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          >
            {tagline} {tagline} {tagline} {tagline} {tagline}
          </motion.div>
        </div>
      )}

      {showunderline && (
        <div className="relative w-40 h-[3px] mx-auto bg-green-600 overflow-hidden rounded"></div>
      )}
    </div>
  );
};

export default SectionHeading;
