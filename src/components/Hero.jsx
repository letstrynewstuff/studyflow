import heroImage from "../assets/hero.png";
import { FaPlay } from "react-icons/fa";
import { motion } from "framer-motion";
import { SlideRight } from "../Utility/animation";

const Hero = () => {
  return (
    <>
      <div className="container grid grid-cols-1 md:grid-cols-2 min-h-[650px] relative">
        {/*--------------------------------Brand Info---------------------------- */}
        <div className=" flex flex-col justify-center py-14 md:pr-16 xl:pr-40 md:py-0">
          <div className="text-center md:text-left space-y-6">
            <motion.p
              variants={SlideRight(0.4)}
              initial="hidden"
              animate="visible"
              className="text-blue-600 uppercase font-semibold"
            >
              100% Satisfaction Guarantee
            </motion.p>
            <motion.h1
              variants={SlideRight(0.6)}
              initial="hidden"
              animate="visible"
              className="text-5xl font-semibold lg:text-6xl !leading-tight"
            >
              Find Your Perfect <span className="text-blue-600 ">Tutor</span>
            </motion.h1>
            <motion.p
              variants={SlideRight(0.8)}
              initial="hidden"
              animate="visible"
            >
              We help you find perfect tutor for 1-on-1 lessons. It is
              completely free and private
            </motion.p>
            {/* ---------------------------------------------  Button section ----------------------------------*/}

            <motion.div
              variants={SlideRight(1.0)}
              initial="hidden"
              animate="visible"
              className="flex gap-8 justify-center md:justify-start"
            >
              <button
                className="primary-btn px-6 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700"
                aria-label="Get Started"
              >
                Get Started
              </button>
              <button
                className="flex justify-end items-center gap-2 font-semibold"
                aria-label="See how it works"
              >
                <span className="w-10 h-10 bg-gray-900 rounded-full flex justify-center items-center shadow-md">
                  <FaPlay className="text-blue-600" />
                </span>
                See how it works
              </button>
            </motion.div>
          </div>
        </div>
        {/*-------------------------------- Hero Image---------------------------- */}
        <div className="flex justify-center items-center">
          <motion.img
            initial={{ opacity: 0, x: 200 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
            src={heroImage}
            alt="A tutor helping a student"
            className="w-[250px] md:w-[400px] xl:w-[500px]"
          />
        </div>
      </div>
    </>
  );
};

export default Hero;
