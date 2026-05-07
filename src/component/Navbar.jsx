import React from "react";
import { IoMdSearch } from "react-icons/io";
import { FaCaretDown, FaCartShopping } from "react-icons/fa6";
import Darkmode from "./Darkmode";
const MenuLinks = [
  {
    id: 1,
    name: "Home",
    link: "/#",
  },
  {
    id: 2,
    name: "Shop",
    link: "/#",
  },
  {
    id: 3,
    name: "About",
    link: "/#",
  },
  {
    id: 4,
    name: "Blogs",
    link: "/#",
  },
];
const DropdownLink = [
  {
    id:1,
    name:"Trending Products",
    link:"/#",
  },
  {
    id:2,
    name:"Best Selling",
    link:"/#",
  },
  {
    id:3,
    name:"Top Rated",
    link:"/#",
  },
];
const Navbar = ({handleOrderPopup}) => {
  return (
    <div className="z-40 relative px-16 sm:px-0">
      <div className="py-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center">
            <div className="text-primary font-semibold tracking-widest text-2xl uppercase sm:text-3xl">
              <a href="#">Eshop</a>
            </div>
            <div className="hidden lg:block">
              <ul className="flex items-center gap-4">
                {MenuLinks.map((data, index) => (
                  <li key={index}>
                    <a
                      href={data.link}
                      className="inline-block px-4 font-semibold text-gray-500 hover:text-black hover:dark:text-white duration-200"
                    >
                      {data.name}
                    </a>
                  </li>
                ))}
                <li className="relative cursor-pointer group">
                  <a href="#" className="flex gap-2.5 items-center gap-[2px] font-semibold text-gray-500 dark:text-white">
                    Quick Links
                    <span>
                      <FaCaretDown className="group-hover:rotate-180 duration-300"/>
                    </span>
                  </a>
                  <div className="absolute hidden z-[999] group-hover:block w-[200px] bg-white shadow-md rounded-md dark:bg-gray-900 p-2 dark:text-white">
                    <ul className="space-y-2">
                      {
                        DropdownLink.map((data,index) =>(
                          <li key={index}>
                            <a href={data.link} className="text-gray-500 inline-block p-2 rounded-sm w-full hover:bg-primary/20 hover:text-black dark:hover:text-white duration-300 font-semibold">{data.name}</a>
                          </li>
                        ))
                      }
                    </ul>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex justify-between items-center gap-4">
            <div className="relative group hidden sm:block">
              <input type="text" placeholder="Search" className="w-0 group-hover:w-[300px] transition-all duration-300 rounded-full group-hover:border group-hover:border-gray-500 px-3 py-1 focus:outline-none dark:border-gray-800 dark:bg-gray-900 group-hover:dark:bg-gray-800 text-gray-600 dark:text-gray-400 
              absolute top-1/2 -translate-y-1/2 -right-3 z-0" />
              <IoMdSearch className="text-xl text-gray-600 dark:text-gray-400 relative  z-10" />
            </div> 
            <button className="relative p-3" onClick={handleOrderPopup}>
              <FaCartShopping className="text-xl text-gray-600 dark:text-gray-400"/>
              <div className="w-4 h-4 bg-red-500 rounded-full text-white flex items-center justify-center absolute right-1 top-1">9</div>
            </button>
            <div>
              <Darkmode />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
