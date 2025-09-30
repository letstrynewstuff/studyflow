import React from "react";
import { NavbarMenu } from "../MockData/data.js";
import { MdComputer, MdMenu } from "react-icons/md";
import { motion } from "framer-motion";
import ResponsiveMenu from "./ResponsiveMenu.jsx";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <>
      <nav>
        <motion.div className="container mx-auto flex justify-between items-center py-6">
          {/* -------------------------       Logo section ------------------------*/}
          <div className=" flex items-center gap-2 text-2xl font-bold">
            <MdComputer className="text-3xl text-blue-400" />
            <span className="text-blue-600">StudyFlow</span>
          </div>
          {/* -------------------------       Menu section ------------------------*/}

          <div className="hidden lg:block">
            <ul className="flex items-center gap-6">
              {NavbarMenu.map((items) => {
                return (
                  <li key={items.id}>
                    <a
                      href={items.link}
                      className=" inline-block text-gray-500 text-sm xl:text-base py-2 px-2 xl:px-3 hover:text-blue-400 transition-all duration-300 font-semibold"
                    >
                      {items.title}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          {/* -------------------------       CTA Button section ------------------------*/}
          <div className="hidden lg:block space-x-6">
            <Link to="/signin">
              <button className="font-semibold hover:text-blue-500 transition-all duration-300">
                Sign in
              </button>
            </Link>
            <Link to="/register">
              <button className="text-white bg-blue-400 font-semibold rounded-full px-6 py-2 hover:bg-blue-500 transition-all duration-300">
                Register
              </button>
            </Link>
          </div>
          {/* -------------------------       Mobile Handbuger menu section ------------------------*/}
          <div className="lg:hidden" onClick={() => setIsOpen(!isOpen)}>
            <MdMenu className="text-4xl" />
          </div>
        </motion.div>
      </nav>
      {/* --------------------------------------------- Mobile Side-Bar menu -------------------------------- */}
      <ResponsiveMenu isOpen={isOpen} />
    </>
  );
};

export default Navbar;
