"use client";
import { ArrowRight } from "lucide-react";

export default function HowWeWorkSection() {
  const workSteps = [
    {
      image: "/assets/images/1.png",
      title: "Strategy",
      description:
        "Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam.",
    },
    {
      image: "/assets/images/2.png",
      title: "Wireframing",
      description:
        "Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam.",
    },
    {
      image: "/assets/images/3.png",
      title: "Design",
      description:
        "Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam.",
    },
    {
      image: "/assets/images/4.png",
      title: "Development",
      description:
        "Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam.",
    },
  ];

  return (
    <section className="bg-[#F4F6FC] py-20 lg:py-32">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Content */}
          <div className="lg:max-w-[413px]">
            <h2 className="text-[28px] sm:text-[32px] md:text-[40px] lg:text-[48px] font-semibold text-[#282938] leading-[1.2] mb-6">
              How we work
            </h2>

            <p className="text-[#282938] text-base opacity-70 text-[16px] leading-[28px] mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor.
            </p>

            <button className="text-[#2405F2] flex items-center gap-3 text-[18px] leading-[32px] font-medium hover:gap-4 transition-all duration-300 group">
              Get in touch with us
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </button>
          </div>

          {/*  Process Steps */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10 lg:gap-12">
            {workSteps.map((step, index) => (
              <div key={index} className="relative">
                {/* Image Icon */}
                <div className="mb-4 sm:mb-6">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain"
                  />
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-[22px] sm:text-[24px] md:text-[28px] lg:text-[32px] font-medium text-[#282938] mb-2 sm:mb-3 md:mb-4 leading-snug sm:leading-normal lg:leading-[48px]">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#282938] opacity-70 leading-[24px] sm:leading-[26px] md:leading-[28px]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
