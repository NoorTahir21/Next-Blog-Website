"use client";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#1C1E53] text-white">
      {/* Main Top Section */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 pt-20 grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Left Column */}
        <div className="flex flex-col justify-between">
          <div>
            <h2 className="text-[38px] font-bold mb-6 leading-tight">
              {"{Finsweet"}
            </h2>
            <p className="text-[#FFFFFF] opacity-70 text-[16px] leading-[28px] max-w-[413px]">
              We are always open to discuss your project and improve your online
              presence.
            </p>
          </div>

          {/* Contact Box */}
          <div className="bg-[#FCD980] text-[#1C1E53] w-full max-w-[548px] mt-16">
            <div className="flex flex-col sm:flex-row">
              <div className="flex-1 px-6 py-6 sm:border-r border-[#1C1E53]/10">
                <p className="font-medium text-[16px] mb-2">Email me at</p>
                <p className="text-[16px]">contact@website.com</p>
              </div>
              <div className="flex-1 px-6 py-6">
                <p className="font-medium text-[16px] mb-2">Call us</p>
                <p className="text-[16px]">0927 6277 28525</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col justify-around mt-10 md:mt-0 mb-6">
          <div>
            <h2 className="text-[38px] font-bold mb-6 leading-tight">
              Let's Talk!
            </h2>
            <p className="text-[#FFFFFF] opacity-70 text-[16px] leading-[28px] max-w-[458px]">
              We are always open to discuss your project, improve your online
              presence and help with your UX/UI design challenges.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 mt-6">
            <FaFacebookF
              size={18}
              className="hover:text-[#FCD980] cursor-pointer"
            />
            <FaTwitter
              size={18}
              className="hover:text-[#FCD980] cursor-pointer"
            />
            <FaInstagram
              size={18}
              className="hover:text-[#FCD980] cursor-pointer"
            />
            <FaLinkedinIn
              size={18}
              className="hover:text-[#FCD980] cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-white text-[#1C1E53] py-8 px-4 sm:px-6">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-base font-medium leading-[28px] text-center md:text-sm">
            Copyright 2022, Finsweet.com
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-base justify-center md:justify-end gap-x-6 text-sm font-medium leading-[28px] text-center">
            {["Home", "About us", "Features", "Pricing", "FAQ", "Blog"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="hover:text-black transition-colors px-2"
                >
                  {item}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
