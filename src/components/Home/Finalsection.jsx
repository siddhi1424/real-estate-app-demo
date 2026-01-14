import React, { useEffect, useState } from "react";
import img1 from "../../assets/review1.jpg";
import img2 from "../../assets/review2.jpg";
import img3 from "../../assets/review3.jpg";
import img4 from "../../assets/review4.jpg";
import { motion } from "framer-motion";
import Footer from "../common/Footer";

//animation of automatic card change

const slides = [
  {
    img: img1,
    heading: "Would Strongly Recommended",
    review:
      "From the first consultation to the final handover, the entire experience was absolutely seamless. The team was extremely professional, transparent, and responsive at every stage. ",
  },
  {
    img: img2,
    heading: "Excellent Experience",
    review:
      "I was genuinely impressed by the level of dedication and attention to detail shown by the team. Every question was answered patiently, and all my concerns were handled with care. ",
  },
  {
    img: img3,
    heading: "Highly Trusted",
    review:
      "Finding the right property felt overwhelming at first, but this team made everything clear and manageable.Managable things and great mentors for guidnace. ",
  },
  {
    img: img4,
    heading: "Outstanding Support & Guidance",
    review:
      "The level of support provided was outstanding. From understanding my requirements to finalizing the deal, everything was handled smoothly and efficiently. ",
  },
];

const Finalsection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);
  return (
    <div>
      <div className=" bg-gray-100 text-center">
        <h1 className=" text-3xl font-bold p-2 ">Customer review</h1>
      </div>

      <div className="flex justify-center py-20 px-4 bg-gray-100 bg-[#11221d]">
        <div className="  lg:max-w-full max-w-xl h-[400px] overflow-x-scroll rounded shadow-2xl snap-x">
          {/*cards image */}
          <div
            className="flex h-full w-full transition-transform duration-1000 ease-in-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {slides.map((item, i) => (
              <div
                key={i}
                className="relative flex w-full h-full shrink-0 snap-start snap-mandatory "
              >
                <img
                  src={item.img}
                  className="w-full h-[380px] object-cover flex-shrink-0"
                ></img>
                {/**backgorund black  */}
                <div className="absolute inset-0 bg-black/50"></div>

                <motion.div className="absolute bottom-10 left-10 right-10 top-10 p-6 text-white">
                  <h1 className="font-bold text-4xl text-gray-200">
                    {item.heading}
                  </h1>
                  <p className="font-semibold text-gray-300 mt-3">
                    " {item.review} "
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Finalsection;
