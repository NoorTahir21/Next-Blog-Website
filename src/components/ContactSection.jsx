"use client";

import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    figmaUrl: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    console.log("Form submitted:", formData);
  };

  return (
    <div className="bg-white py-16">
      <section className="container mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 shadow-lg rounded-lg overflow-hidden">
        {/* Left Column with background image */}
        <div
          className="relative flex items-center justify-center bg-cover bg-center"
          style={{ backgroundImage: "url('assets/images/contact-img.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/50"></div>

          <div className="relative z-10 px-8 lg:px-16 py-16">
            <div className="text-white max-w-lg">
              <h1 className="text-[34px] sm:text-[42px] lg:text-6xl font-semibold leading-tight lg:leading-[74px] mb-6">
                Building stellar websites for early startups
              </h1>
              <p className="text-base text-white leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua ut
                enim.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column - Form */}
        <div className="bg-[#1C1E53] flex items-center justify-center px-8 lg:px-16 py-16">
          <div className="w-full max-w-md">
            <h2 className="text-[28px] sm:text-[32px] font-normal leading-[42px] sm:leading-[48px] text-white mb-4">
              Send inquiry
            </h2>
            <p className="text-[#F4F6FC] font-normal text-base mb-8 leading-[28px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore.
            </p>

            <div className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-0 py-6 bg-transparent border-0 border-b border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-colors text-sm"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-0 py-6 bg-transparent border-0 border-b border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-colors text-sm"
              />
              <input
                type="url"
                name="figmaUrl"
                placeholder="Paste your Figma design URL"
                value={formData.figmaUrl}
                onChange={handleInputChange}
                className="w-full px-0 py-6 bg-transparent border-0 border-b border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-gray-400 transition-colors text-sm"
              />

              <button
                onClick={handleSubmit}
                className="w-full text-[18px] bg-[#FCD980] font-normal hover:bg-yellow-400 text-black py-4 px-6 rounded-full transition-colors duration-200 mt-8"
              >
                Send an Inquiry
              </button>
            </div>

            <div className="mt-8 text-center">
              <a
                href="#"
                className="text-white text-[18px] hover:text-gray-300 transition-colors inline-flex items-center gap-2 text-sm"
              >
                Get in touch with us
                <span className="text-lg">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
