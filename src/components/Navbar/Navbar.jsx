import React, { useEffect, useState } from "react";
import { GoHeartFill } from "react-icons/go";
import { HiShoppingBag } from "react-icons/hi2";
import { IoSearch } from "react-icons/io5";
import { TbMenu2, TbMenu3 } from "react-icons/tb";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  useEffect(() => {
    const handlescroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handlescroll);
    return () => window.removeEventListener("scroll", handlescroll);
  }, []);

  return (
    <header
      className={`bg-white fixed top-0  right-0 left-0 z-50 ${
        isScrolled ? "drop-shadow-[0_4px_25px_rgba(0,0,0,0.9)] " : ""
      }`}
    >
      <nav className=" max-w-[1400px] mx-auto px-10 md:h-[14vh] h-[12vh] flex justify-between items-center ">
        {/* logo */}
        <Link to="/" className="text-3xl font-bold">
          Gr<span className="text-orange-500">O</span>cify
        </Link>

        {/* desktop menu */}
        <ul className="md:flex items-center gap-x-15 hidden">
          <li>
            <a
              href="#"
              className="font-semibold  tracking-widest  text-orange-500"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold tracking-widest text-zinc-800  hover:text-orange-500"
            >
              About us
            </a>
          </li>

          <li>
            <a
              href="#"
              className="font-semibold tracking-widest text-zinc-800  hover:text-orange-500"
            >
              Process
            </a>
          </li>

          <li>
            <a
              href="#"
              className="font-semibold tracking-widest text-zinc-800  hover:text-orange-500"
            >
              Contact us
            </a>
          </li>
        </ul>

        {/* nav action */}
        <div className="flex item-center gap-x-5 ">
          {/* input field */}
          <div className="md:flex pt-1 border-2 border-orange-500 rounded-full hidden">
            <input
              type="text"
              name=""
              id="text"
              placeholder="search..."
              autoComplete="off"
              className="flex-1 h-[5vh] px-3   focus:outline-none "
            />
            <button className="bg-gradient-to-b from-orange-400 to-orange-500 text-white flex w-10 h-9 justify-center items-center rounded-full text-xl ">
              <IoSearch />
            </button>
          </div>

          <div className="flex mx-auto items-center gap-x-5 ">
            <a href="#" className="text-zinc-800 text-3xl ">
              <GoHeartFill />
            </a>

            <a href="#" className="text-zinc-800 text-3xl ">
              <HiShoppingBag />
            </a>
            {/* Hamburger */}
            <a href="#" className="text-zinc-800 text-3xl" onClick={toggleMenu}>
              {showMenu ? <TbMenu3 /> : <TbMenu2 />}
            </a>
          </div>
        </div>

        {/* mobile menu */}
        <ul
          className={`flex flex-col gap-y-12 bg-orange-500/35 backdrop-blur-xl shadow-xl rounded-xl items-center gap-x-15 md:hidden absolute top-30 -left-full transform -translate-x-1/2  transition-all duration-500 ${
            showMenu ? "left-1/2" : ""
          }`}
        >
          <li className="pt-4">
            <a
              href="#"
              className="font-semibold  tracking-widest  text-orange-500"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold tracking-widest text-zinc-800   hover:text-orange-500"
            >
              About us
            </a>
          </li>

          <li>
            <a
              href="#"
              className="font-semibold tracking-widest text-zinc-800  hover:text-orange-500"
            >
              Process
            </a>
          </li>

          <li>
            <a
              href="#"
              className="font-semibold tracking-widest text-zinc-800  hover:text-orange-500"
            >
              Contact us
            </a>
          </li>

          <li className="flex pt-1 border-2 border-orange-500 rounded-full md:hidden mb-6">
            <input
              type="text"
              name=""
              id="text"
              placeholder="search..."
              autoComplete="off"
              className="flex-1 h-[5vh] px-3 focus:outline-none "
            />

            <button className="bg-gradient-to-b from-orange-400 to bg-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl">
              <IoSearch />
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
