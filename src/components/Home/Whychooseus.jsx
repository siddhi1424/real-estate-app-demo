import React from "react";
import { IoIosTime } from "react-icons/io";
import { FaMapLocationDot } from "react-icons/fa6";
import { IoBed } from "react-icons/io5";
import { FaMoneyBillTrendUp } from "react-icons/fa6";
import { MdOutlineVerifiedUser } from "react-icons/md";
import { easeInOut, motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeInOut" },
};

const Whychooseus = () => {
  return (
    <div className="mt-5 shadow-black py-20 bg-gray-100">
      <section>
        <h1 className="text-3xl font-bold text-center">Why Choose Us ?</h1>
        <p className="text-center text-gray-500 mt-2">
          Trusted Real estate experts in Dubai
        </p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="grid md:grid-cols-3 lg:grid-cols-4 mx-auto grid-cols-2 gap-6 mt-8 px-10 "
        >
          <motion.div
            variants={item}
            className="p-6 bg-white shadow rounded text-center  "
          >
            <MdOutlineVerifiedUser className="mx-auto text-3xl font-bold mb-3" />
            Verified Listing
          </motion.div>
          <motion.div variants={item} className="p-6 bg-white shadow rounded">
            <FaMoneyBillTrendUp className="mx-auto text-3xl" />
            High Return on investement
          </motion.div>
          <motion.div
            variants={item}
            className="p-6 bg-white shadow rounded text-center"
          >
            <IoIosTime className="mx-auto text-3xl " />
            TIMELY DELIVERY
          </motion.div>
          <motion.div variants={item} className="p-6 bg-white shadow rounded">
            <FaMapLocationDot className="mx-auto text-3xl" />
            PRIME LOCATION
          </motion.div>
          <motion.div
            variants={item}
            className="p-6 bg-white shadow rounded px-4"
          >
            <IoBed className="mx-auto text-3xl" />
            LUXURY FURNISHING
          </motion.div>
          <motion.div
            variants={item}
            className="p-6 bg-white shadow rounded text-center "
          >
            <span className="text-3xl text-center font-bold">40+</span>
            <br />
            AMENITIES
          </motion.div>
          <motion.div
            variants={item}
            className="p-6 bg-white shadow rounded  text-center "
          >
            <span className="mx-auto text-3xl font-bold"> 24/7 </span>AVAILABLE
          </motion.div>
          <motion.div
            variants={item}
            className="p-6 bg-white shadow rounded text-center"
          >
            <span className="mx-auto text-3xl font-bold ">💰</span> <br />
            BEST PRICES
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};

export default Whychooseus;
