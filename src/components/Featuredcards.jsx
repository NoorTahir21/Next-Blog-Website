export default function Featuredcards({
  heading = "Design that solves problems, one product at a time.",
  sectionBg = "bg-[#F4F6FC]",
  cardBg = "bg-white",
  features = [
    {
      title: "Uses Client First",
      description:
        "Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed mi.",
      icon: "/assets/images/icon-1.png",
    },
    {
      title: "Two Free Revision Round",
      description:
        "Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed mi.",
      icon: "/assets/images/icon-2.png",
    },
    {
      title: "Template Customization",
      description:
        "Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed mi.",
      icon: "/assets/images/icon-3.png",
    },
    {
      title: "24/7 Support",
      description:
        "Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed mi.",
      icon: "/assets/images/icon-4.png",
    },
    {
      title: "Quick Delivery",
      description:
        "Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed mi.",
      icon: "/assets/images/icon-5.png",
    },
    {
      title: "Hands-on approach",
      description:
        "Euismod faucibus turpis eu gravida mi. Pellentesque et velit aliquam sed mi.",
      icon: "/assets/images/icon-6.png",
    },
  ],
}) {
  return (
    <section className={`${sectionBg} py-16 px-4 sm:px-6 lg:px-8`}>
      <div className="max-w-[1100px] mx-auto text-center">
        <h2 className="text-[28px] sm:text-[36px] md:text-[42px] lg:text-[48px] leading-tight font-semibold text-[#282938] max-w-[600px] mx-auto">
          {heading}
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-[1100px] mx-auto">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`${cardBg} px-6 py-10 sm:px-8 sm:py-12 rounded-[8px] shadow-sm hover:shadow-md transition-shadow duration-300`}
          >
            <img
              src={feature.icon}
              alt={feature.title}
              className="w-[32px] h-[32px] mb-6 object-contain"
            />
            <h3 className="text-[18px] sm:text-[20px] md:text-[22px] font-semibold text-[#282938] mb-3">
              {feature.title}
            </h3>
            <p className="text-[15px] sm:text-[16px] text-[#282938] opacity-70 leading-[26px] sm:leading-[28px]">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
