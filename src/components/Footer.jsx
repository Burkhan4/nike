import React from "react";
import Twitter from "../assets/svg/Twitter.svg?react";
import Facebook from "../assets/svg/Facebook.svg?react";
import Youtube from "../assets/svg/YouTube.svg?react";
import Instagram from "../assets/svg/Instagram.svg?react";

const Footer = () => {
  return (
    <footer className="bg-[#111111] text-[#7E7E7E] py-10 font-sans">
      <div className="container px-10">
        <div className="flex justify-between items-start mb-10">
          <div className="flex gap-20">
            <div className="flex flex-col gap-3">
              <a
                href="#"
                className="text-white font-bold text-[12px] uppercase hover:text-gray-400"
              >
                Find a Store
              </a>
              <a
                href="#"
                className="text-white font-bold text-[12px] uppercase hover:text-gray-400"
              >
                Become a Member
              </a>
              <a
                href="#"
                className="text-white font-bold text-[12px] uppercase hover:text-gray-400"
              >
                Sign Up for Email
              </a>
              <a
                href="#"
                className="text-white font-bold text-[12px] uppercase hover:text-gray-400"
              >
                Send Us Feedback
              </a>
              <a
                href="#"
                className="text-white font-bold text-[12px] uppercase hover:text-gray-400"
              >
                Student Discounts
              </a>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="text-white font-bold text-[12px] uppercase mb-1">
                Get Help
              </h4>
              <a href="#" className="text-[12px] hover:text-white">
                Order Status
              </a>
              <a href="#" className="text-[12px] hover:text-white">
                Delivery
              </a>
              <a href="#" className="text-[12px] hover:text-white">
                Returns
              </a>
              <a href="#" className="text-[12px] hover:text-white">
                Payment Options
              </a>
              <a href="#" className="text-[12px] hover:text-white">
                Contact Us On Nike.com Inquiries
              </a>
              <a href="#" className="text-[12px] hover:text-white">
                Contact Us On All Other Inquiries
              </a>
            </div>
            <div className="flex flex-col gap-3">
              <h4 className="text-white font-bold text-[12px] uppercase mb-1">
                About Nike
              </h4>
              <a href="#" className="text-[12px] hover:text-white">
                News
              </a>
              <a href="#" className="text-[12px] hover:text-white">
                Careers
              </a>
              <a href="#" className="text-[12px] hover:text-white">
                Investors
              </a>
              <a href="#" className="text-[12px] hover:text-white">
                Sustainability
              </a>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white cursor-pointer transition-colors">
              <Twitter className="w-7.5 h-7.5 text-black hover:text-white transition-colors" />
            </div>
            <div className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white cursor-pointer transition-colors">
              <Facebook className="w-7.5 h-7.5 text-black hover:text-white transition-colors" />
            </div>
            <div className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white cursor-pointer transition-colors">
              <Youtube className="w-7.5 h-7.5 text-black hover:text-white transition-colors" />
            </div>
            <div className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white cursor-pointer transition-colors">
              <Instagram className="w-7.5 h-7.5 text-black hover:text-white transition-colors" />
            </div>
          </div>
        </div>
        <div className="flex justify-between items-center pt-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-4 clip-path-pin">
                <img src="/svg/location.svg" alt="" />
              </div>
              <span className="text-white text-[12px] font-medium">India</span>
            </div>
            <p className="text-[11px]">© 2023 Nike, Inc. All Rights Reserved</p>
          </div>
          <div className="flex gap-6 text-[11px]">
            <a href="#" className="hover:text-white">
              Guides
            </a>
            <a href="#" className="hover:text-white">
              Terms of Sale
            </a>
            <a href="#" className="hover:text-white">
              Terms of Use
            </a>
            <a href="#" className="hover:text-white">
              Nike Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
