"use client";
import { ArrowRight } from "lucide-react";

export default function ProjectsSection() {
  return (
    <section className="bg-white py-20 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-16">
          <h2 className="text-[48px] font-semibold text-[#282938] leading-[1.2] mb-6 lg:mb-0">
            View our projects
          </h2>
          <button className="text-[#282938] flex items-center gap-3 text-[16px] font-medium hover:gap-4 transition-all duration-300 group">
            View More
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-auto lg:h-[600px]">
          <div className="lg:col-span-8 bg-gradient-to-br from-[#1C1E53] to-[#2B2D63] rounded-lg overflow-hidden relative group cursor-pointer">
            <div className="absolute inset-0 lg:flex items-center justify-center">
              <img
                src="assets/images/project-1.png"
                alt="Workhub office Webflow project"
                className="w-full h-full object-cover object-center rounded-lg"
              />
            </div>

            <div className="absolute inset-0 p-8 lg:p-12 text-white bg-gradient-to-r from-[#1C1E53]/90 via-[#1C1E53]/70 to-transparent transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out flex flex-col justify-center">
              <h3 className="text-[32px] font-bold mb-2 leading-tight">
                Workhub office Webflow
              </h3>
              <p className="text-[20px] mb-4 opacity-90">Webflow Design</p>
              <p className="text-white/80 text-[16px] mb-6 max-w-[350px] leading-[24px]">
                Euismod faucibus turpis eu gravida mi. Pellentesque et velit
                aliquam .
              </p>
              <button className="text-[#FCD980] flex items-center gap-3 text-[16px] font-medium hover:gap-4 transition-all duration-300">
                View project
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300"
                />
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-8">
            {/* Top Right Card */}
            <div className="bg-gradient-to-br from-[#5B3E96] to-[#4A2C7A] rounded-lg overflow-hidden relative group cursor-pointer flex-1">
              <div className="absolute inset-0">
                <img
                  src="assets/images/project-2.png"
                  alt="Unisaas Website Design"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>

              {/* Project Info - Slide from Left */}
              <div className="absolute inset-0 p-6 text-white bg-gradient-to-r from-[#5B3E96]/90 via-[#5B3E96]/70 to-transparent transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out flex flex-col justify-center">
                <h3 className="text-[24px] font-bold mb-4 leading-tight">
                  Unisaas Website Design
                </h3>
                <button className="text-[#FCD980] flex items-center gap-2 text-[14px] font-medium hover:gap-3 transition-all duration-300">
                  View portfolio
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-300"
                  />
                </button>
              </div>
            </div>

            {/* Bottom Right Card */}
            <div className="bg-gradient-to-br from-[#2D2D2D] to-[#1A1A1A] rounded-lg overflow-hidden relative group cursor-pointer flex-1">
              {/* Project Image Placeholder */}
              <div className="absolute inset-0">
                <img
                  src="assets/images/project-3.png"
                  alt="Church Website Design"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>

              {/* Project Info - Slide from Left */}
              <div className="absolute inset-0 p-6 text-white bg-gradient-to-r from-[#2D2D2D]/90 via-[#2D2D2D]/70 to-transparent transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out flex flex-col justify-center">
                <h3 className="text-[20px] font-bold mb-4 leading-tight">
                  Church Website Design
                </h3>
                <button className="text-[#FCD980] flex items-center gap-2 text-[14px] font-medium hover:gap-3 transition-all duration-300">
                  View project
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-300"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
