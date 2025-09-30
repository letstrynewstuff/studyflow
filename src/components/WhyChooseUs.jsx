import { GrYoga } from "react-icons/gr";
import { FaDumbbell } from "react-icons/fa6";
import { GiGymBag } from "react-icons/gi";
import { motion } from "framer-motion";
import { SlideLeft } from "../Utility/animation";

const WhyChooseData = [
  {
    id: 1,
    title: "One-on-one Teaching",
    desc: "All of our special education experts have a degree in special education.",
    icon: <GrYoga />,
    bgColor: "#0063ff",
    delay: 0.3,
  },
  {
    id: 2,
    title: "24/7 Tutor Availability",
    desc: "Our tutors are always available to respond as quickly as possible for you.",
    icon: <FaDumbbell />,
    bgColor: "#73bc00",
    delay: 0.6,
  },
  {
    id: 3,
    title: "Interactive Whiteboard",
    desc: "Our digital whiteboard is equipped with audio and video chat features.",
    icon: <GiGymBag />,
    bgColor: "#fa6400",
    delay: 0.9,
  },
  {
    id: 4,
    title: "Affordable Prices",
    desc: "Choose an expert tutor based on your budget and per hour.",
    icon: <GiGymBag />,
    bgColor: "#fe6baa",
    delay: 1.2,
  },
];

const WhyChooseUs = () => {
  return (
    <div className="bg-[#f9fafc]">
      <div className="container py-24">
        {/* ---------------------------------------------- Header Section ---------------------------------- */}
        <div className="space-y-4 text-center max-w-[500px] mx-auto mb-10">
          <h1 className="uppercase font-semibold text-blue-600">
            Why Choose Us
          </h1>
          <p className="font-semibold text-3xl">
            Benefits of online tutoring services with us
          </p>
        </div>

        {/* ----------------------------------------------- Cards Section ------------------------------------- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {WhyChooseData.map((item) => (
            <motion.div
              key={item.id} // Unique key for each card
              variants={SlideLeft(item.delay)}
              initial="hidden"
              whileInView="visible"
              className="space-y-4 p-6 rounded-xl shadow-lg bg-white"
            >
              {/* ------------------------------- Icon Section ---------------------------------- */}
              <div
                style={{ backgroundColor: item.bgColor }}
                className="w-12 h-12 rounded-lg flex justify-center items-center text-white"
              >
                <div className="text-2xl">{item.icon}</div>
              </div>

              {/* Title and Description */}
              <p className="font-semibold text-lg">{item.title}</p>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
