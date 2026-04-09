import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="w-full font-sans">
      <div className="bg-[#F5F5F5] py-1.5 border-b border-gray-200">
        <div className="container flex justify-between items-center">
          <div className="flex items-center">
            <img src="/svg/Logo.svg" alt="" />
          </div>
          <button className="bg-white px-4 py-1 text-sm font-medium hover:bg-gray-100 transition-colors">
            Skip to main content
          </button>
          <div className="flex items-center space-x-3 text-[12px] font-medium text-[#111]">
            <a href="#" className="hover:opacity-60">
              Find a Store
            </a>
            <span className="text-gray-300">|</span>
            <a href="#" className="hover:opacity-60">
              Help
            </a>
            <span className="text-gray-300">|</span>
            <a href="#" className="hover:opacity-60">
              Join Us
            </a>
            <span className="text-gray-300">|</span>
            <Link to="/admin" className="hover:opacity-60">
              Sign In
            </Link>
          </div>
        </div>
      </div>
      <nav className="bg-white py-3">
        <div className="container flex justify-between items-center ">
          <div className="flex-shrink-0">
            <img src="/svg/logo1.svg" alt="" />
          </div>
          <ul className="flex items-center space-x-6 text-[16px] font-semibold text-[#111]">
            <li>
              <a href="#" className="hover:border-b-2 border-black pb-1">
                New & Featured
              </a>
            </li>
            <li>
              <a href="#" className="hover:border-b-2 border-black pb-1">
                Men
              </a>
            </li>
            <li>
              <a href="#" className="hover:border-b-2 border-black pb-1">
                Women
              </a>
            </li>
            <li>
              <a href="#" className="hover:border-b-2 border-black pb-1">
                Kids
              </a>
            </li>
            <li>
              <a href="#" className="hover:border-b-2 border-black pb-1">
                Sale
              </a>
            </li>
            <li>
              <a href="#" className="hover:border-b-2 border-black pb-1">
                SNKRS
              </a>
            </li>
          </ul>
          <div className="flex items-center space-x-4">
            <div className="relative group">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                <img src="/svg/search.svg" alt="" />
              </span>
              <input
                type="text"
                placeholder="Search"
                className="bg-[#F5F5F5] py-2 pl-10 pr-4 rounded-full focus:outline-none focus:ring-1 focus:ring-gray-400 w-40 hover:bg-[#E5E5E5] transition-all"
              />
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <img src="/svg/heard.svg" alt="" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <img src="/svg/bag.svg" alt="" />
            </button>
          </div>
        </div>
      </nav>
      <div className="bg-[#F5F5F5] h-14.5 flex flex-col justify-center items-center pt-2 w-full">
        <h2 className="text-[#111111] text-[16px] font-medium mb-1">
          Hello Nike App
        </h2>
        <p className="text-[#111111] text-[11px] font-medium">
          Download the app to access everything Nike. Get Your Great
        </p>
      </div>
    </header>
  );
};

export default Navbar;
