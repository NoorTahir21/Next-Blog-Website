// components/Logos.jsx
import React from "react";

const Logos = ({ heading, subheading, logos }) => {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1300px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-12">
          {/* Left text */}
          <div className="text-center lg:text-left flex-shrink-0 max-w-xl">
            <h2 className="text-[28px] sm:text-[36px] md:text-[44px] lg:text-[52px] font-semibold text-[#282938] leading-tight">
              {heading}
            </h2>
            <p className="text-gray-500 text-[14px] sm:text-[16px] md:text-[18px] mt-2">
              {subheading}
            </p>
          </div>

          {/* Logos */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:flex lg:flex-wrap items-center justify-center lg:justify-end gap-4 sm:gap-6 md:gap-8 lg:gap-10">
            {logos.map((logo, index) => (
              <div key={index} className="flex justify-center">
                <img
                  src={logo}
                  alt={`logo-${index}`}
                  className="h-6 sm:h-8 md:h-10 lg:h-12 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Logos;
