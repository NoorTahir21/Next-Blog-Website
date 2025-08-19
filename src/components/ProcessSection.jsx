export default function ProcessSection() {
  const processSteps = [
    {
      title: "Planning",
      description: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr.",
    },
    {
      title: "Conception",
      description: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr.",
    },
    {
      title: "Design",
      description: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr.",
    },
    {
      title: "Development",
      description: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr.",
    },
  ];

  return (
    <section className="bg-gray-50 py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 font-[inherit]">
      <div className="max-w-6xl mx-auto">
        {/* Main Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[48px] font-semibold leading-tight lg:leading-[64px] text-gray-900 text-center mb-12 sm:mb-16 lg:mb-20">
          The process we follow
        </h2>

        {/* Process Steps */}
        <div className="relative">
          {/* Dotted Line - spans across all steps on desktop */}
          <div className="hidden lg:block absolute top-2 left-0 right-0 h-0.5">
            <div className="flex justify-between items-center h-full mx-8">
              <div className="flex-1 border-t-2 border-dotted border-[#2405F2] mx-4"></div>
              <div className="flex-1 border-t-2 border-dotted border-[#2405F2] mx-4"></div>
              <div className="flex-1 border-t-2 border-dotted border-[#2405F2] mx-4"></div>
            </div>
          </div>

          {/* Mobile/Tablet: Vertical dotted lines */}
          <div className="lg:hidden">
            {processSteps.map((step, index) => (
              <div key={index} className="relative mb-12 last:mb-0">
                <div className="flex items-start gap-6">
                  {/* Blue Dot with vertical line */}
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 bg-[#2405F2] rounded-full flex-shrink-0"></div>
                    {index < processSteps.length - 1 && (
                      <div className="w-0.5 h-16 border-l-2 border-dotted border-[#2405F2] mt-4"></div>
                    )}
                  </div>

                  {/* Step Content */}
                  <div className="flex-1 pt-0">
                    <h3 className="text-lg sm:text-xl md:text-[24px] leading-tight md:leading-[36px] font-medium text-[#282938] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed md:leading-[28px] font-normal">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: Horizontal layout */}
          <div className="hidden lg:grid lg:grid-cols-4 gap-8 xl:gap-12">
            {processSteps.map((step, index) => (
              <div key={index} className="text-left relative">
                {/* Blue Dot */}
                <div className="mb-8">
                  <div className="w-4 h-4 bg-[#2405F2] rounded-full"></div>
                </div>

                {/* Step Content */}
                <div>
                  <h3 className="text-[24px] leading-[36px] font-medium text-[#282938] mb-4">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-base leading-[28px] font-normal max-w-xs">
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
