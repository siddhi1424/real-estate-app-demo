import React from "react";
import propertiesData from "../../data/propertiesData";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { Bar } from "react-chartjs-2";
import { motion } from "framer-motion";

ChartJS.register(
  ArcElement,
  Tooltip,
  CategoryScale,
  LinearScale,
  Legend,
  BarElement
);

//get the location count means konsa location pe kitne property hai
const locationCount = {};
propertiesData.forEach((item) => {
  locationCount[item.location] = (locationCount[item.location] || 0) + 1;
});

const doughnutdata = {
  labels: Object.keys(locationCount),
  datasets: [
    {
      data: Object.values(locationCount),
      backgroundColor: ["#16a34a", "#22c55e", "#4ade80", "#86efac"],
    },
  ],
};

const bardata = {
  labels: Object.keys(locationCount),
  datasets: [
    {
      label: "Properties",
      data: Object.values(locationCount),
      backgroundColor: "#16a34a",
      borderRadius: 8,
    },
  ],
};
const barOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
  },
  scales: {
    x: { grid: { display: false } },
    y: {
      ticks: { stepSize: 1 },
      grid: { color: "#e5e7eb" },
    },
  },
};

//animation
const blurFade = {
  hidden: {
    opacity: 0,
    filter: "blur(12px)",
    y: 30,
  },
  show: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: {
      duration: 1.2,
      ease: "easeInOut",
    },
  },
};

const StatsSection = () => {
  return (
    <div className="py-20 bg-gray-50 mt-10">
      <h2 className="text-2xl font-bold text-center mb-4">
        Properties by location
      </h2>
      <div className="max-w-6xl mx-auto grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 px-6">
        <motion.div
          variants={blurFade}
          initial="hidden"
          onViewportLeave={() => "hidden"}
          whileInView="show"
          viewport={{ once: false, amount: 0.3 }}
          className="bg-white rounded-xl shadow p-6"
        >
          <h3 className="font-semibold text-lg mb-4 text-center">
            Property Share by Location
          </h3>
          <Doughnut data={doughnutdata} />
        </motion.div>
        <motion.div
          variants={blurFade}
          initial="hidden"
          whileInView="show"
          onViewportLeave={() => "hidden"}
          viewport={{ once: false, amount: 0.3 }}
          className="bg-white rounded-xl shadow p-6"
        >
          <h3 className="font-semibold text-lg mb-4 text-center">
            Properties Count by Area
          </h3>
          <div className="h-[260px] md:h-[280px]">
            <Bar data={bardata} options={barOptions} />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default StatsSection;
