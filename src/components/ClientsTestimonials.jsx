"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const testimonials = [
  {
    quote:
      "The best agency we’ve worked with so far. They understand our product and are able to add new features with a great focus.",
    name: "Jenny Wilson",
    title: "Vice President",
    image: "assets/images/client-1.png",
  },
  {
    quote:
      "The best agency we’ve worked with so far. They understand our product and are able to add new features with a great focus.",
    name: "Jenny Wilson",
    title: "Vice President",
    image: "assets/images/client-2.png",
  },
  {
    quote:
      "The best agency we’ve worked with so far. They understand our product and are able to add new features with a great focus.",
    name: "Jenny Wilson",
    title: "Vice President",
    image: "assets/images/client-3.png",
  },
];

export default function TestimonialSlider() {
  return (
    <section className="bg-[#F9FAFB] py-16 md:py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center px-5 sm:px-8">
        {/* Left Side */}
        <div className="px-2 sm:px-10 text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl md:text-[38px] font-semibold leading-snug md:leading-[56px] text-gray-900 mb-4">
            What our clients say about us
          </h2>
          <p className="text-gray-500 text-sm sm:text-base">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.
          </p>
        </div>

        {/* Right Side */}
        <div>
          <Swiper
            modules={[Navigation]}
            navigation={{
              prevEl: ".testimonial-prev",
              nextEl: ".testimonial-next",
            }}
            spaceBetween={20}
            slidesPerView={1}
          >
            {testimonials.map((t, index) => (
              <SwiperSlide key={index}>
                <blockquote className="text-lg sm:text-xl md:text-[32px] font-medium text-gray-900 mb-6 sm:mb-8 leading-relaxed">
                  "{t.quote}"
                </blockquote>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6">
                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
                    />
                    <div>
                      <strong className="block text-gray-900 text-sm sm:text-base">
                        {t.name}
                      </strong>
                      <span className="text-xs sm:text-sm text-gray-500">
                        {t.title}
                      </span>
                    </div>
                  </div>

                  {/* Navigation Buttons */}
                  <div className="flex items-center gap-3 justify-center sm:justify-start">
                    <button className="testimonial-prev w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center bg-gray-100 hover:bg-gray-200 transition">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15.75 19.5L8.25 12l7.5-7.5"
                        />
                      </svg>
                    </button>

                    <button className="testimonial-next w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 transition">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="white"
                        className="w-4 h-4 sm:w-5 sm:h-5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M8.25 4.5l7.5 7.5-7.5 7.5"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
