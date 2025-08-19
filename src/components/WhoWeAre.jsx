export default function WhoWeAreSection() {
  return (
    <section className="bg-white py-16 px-6 sm:px-8 lg:px-10">
      <div className="max-w-7xl mx-auto bg-gray-50 rounded-lg p-8">
        {/* Header */}
        <div className="mb-12">
          <p className="text-[#282938] font-medium text-base mb-2">
            Who we are
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Goal Focused */}
          <div>
            <h2 className="text-[32px] leading-[42px] sm:text-[38px] sm:leading-[56px] lg:text-5xl font-semibold text-[#282938] mb-6">
              Goal focussed
            </h2>
            <p className="text-base leading-[28px] text-gray-600 font-normal">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>

          {/* Continuous Improvement */}
          <div>
            <h2 className="text-[32px] leading-[42px] sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Continuous improvement
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
        </div>

        {/* Image Section */}
        <div className="relative">
          <div className="w-full h-64 sm:h-80 lg:h-96 overflow-hidden">
            <img
              src="/assets/images/who-we-are.jpg"
              alt="Office workspace with person presenting"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
