"use client";

import { useState } from "react";

export default function FAQSection() {
  const faqs = [
    {
      id: "01",
      question: "How much time does it take?",
      answer:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      id: "02",
      question: "What is your class naming convention?",
      answer:
        "We follow a BEM-inspired convention for clarity and scalability.",
    },
    {
      id: "03",
      question: "How do you communicate?",
      answer: "We use Slack and weekly video calls to stay connected.",
    },
    {
      id: "04",
      question: "I have a bigger project. Can you handle it?",
      answer: "Absolutely. We scale our team according to project needs.",
    },
    {
      id: "05",
      question: "What is your class naming convention?",
      answer: "We stick to consistent, semantic class naming patterns.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        {/* Left Column */}
        <div>
          <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-semibold text-gray-900 leading-snug">
            Frequently asked questions
          </h2>
          <a
            href="#"
            className="text-base sm:text-lg text-indigo-600 leading-[28px] hover:underline mt-3 sm:mt-4 inline-block"
          >
            Contact us for more info
          </a>
        </div>

        {/* Right Column */}
        <div className="md:col-span-2">
          <div className="divide-y divide-gray-200">
            {faqs.map((faq, index) => (
              <div key={faq.id} className="py-4 sm:py-6">
                <div
                  onClick={() => toggleFAQ(index)}
                  className="flex flex-nowrap sm:flex-wrap md:flex-nowrap items-start justify-between cursor-pointer gap-4"
                >
                  <div className="flex space-x-4 sm:space-x-6">
                    <span className="text-indigo-600 text-xl sm:text-2xl lg:text-[24px] font-semibold">
                      {faq.id}
                    </span>
                    <span className="text-gray-900 text-lg sm:text-xl lg:text-[24px] font-medium">
                      {faq.question}
                    </span>
                  </div>
                  <span className="text-gray-900 font-medium text-lg sm:text-xl">
                    {openIndex === index ? "−" : "+"}
                  </span>
                </div>
                {openIndex === index && (
                  <p className="mt-3 sm:mt-4 text-gray-600 text-sm sm:text-base ml-8 sm:ml-10">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
