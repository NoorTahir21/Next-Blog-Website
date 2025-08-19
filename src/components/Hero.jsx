"use client";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";

/**
 * Predefined variants for the hero section
 *
 * Available variants:
 * - primary: Dark gradient background with white text and buttons (default)
 * - light: White background with dark text, no buttons
 * - secondary: Light blue background with dark text, no buttons
 *
 * Container width options:
 * - "full": Full width (w-full)
 * - "boxed": Standard boxed layout (max-w-[1280px])
 * - "narrow": Narrow container (max-w-4xl)
 * - "wide": Wide container (max-w-7xl)
 * - Custom: Any Tailwind max-width class (e.g., "max-w-[1200px]")
 *
 * Layout options:
 * - "default": Content left, image right (default)
 * - "reverse": Image left, content right
 *
 * Size options:
 * - compact: false (default) - Full screen height with more padding
 * - compact: true - Reduced height and padding for stacked sections
 */
const heroVariants = {
  primary: {
    bgClass: "bg-gradient-to-br from-[#1C1E53] via-[#2B2D63] to-[#1C1E53]",
    topHeadingColor: "text-white",
    titleColor: "text-white",
    subtitleColor: "text-white",
    showButtons: true,
  },
  light: {
    bgClass: "bg-white",
    topHeadingColor: "text-black",
    titleColor: "text-black",
    subtitleColor: "text-gray-700",
    showButtons: false,
  },
  secondary: {
    bgClass: "bg-[#EEF4FA]",
    topHeadingColor: "text-black",
    titleColor: "text-black",
    subtitleColor: "text-gray-600",
    showButtons: false,
  },
};

export default function HeroSection({
  title,
  subtitle,
  topHeading,
  variant = "primary",
  containerWidth = "boxed",
  layout = "default",
  compact = false,
  imageSrc = "/assets/images/hero.png",
  imageAlt = "Hero image",
  imageClass = "w-full max-w-md sm:max-w-lg lg:max-w-full h-auto",
  // Allow overriding specific properties if needed
  showButtons,
  bgClass,
  topHeadingColor,
  titleColor,
  subtitleColor,
}) {
  // Get variant styles
  const variantStyles = heroVariants[variant] || heroVariants.primary;

  // Container width mapping
  const getContainerWidth = (width) => {
    const widthMap = {
      full: "w-full",
      boxed: "max-w-[1280px] mx-auto",
      narrow: "max-w-4xl mx-auto",
      wide: "max-w-7xl mx-auto",
    };

    // If it's a predefined width, use the mapping
    if (widthMap[width]) {
      return widthMap[width];
    }

    // If it's a custom width (starts with max-w), add mx-auto
    if (width.startsWith("max-w")) {
      return `${width} mx-auto`;
    }

    // Otherwise, return as is
    return width;
  };

  // Layout configuration
  const getLayoutClasses = (layoutType) => {
    return {
      gridClass:
        layoutType === "reverse"
          ? "flex flex-col lg:grid lg:grid-cols-2 gap-16 items-center min-h-[600px]"
          : "flex flex-col-reverse lg:grid lg:grid-cols-2 gap-16 items-center min-h-[600px]",
      contentOrder: layoutType === "reverse" ? "lg:order-2" : "",
      imageOrder: layoutType === "reverse" ? "lg:order-1" : "",
      imageJustify:
        layoutType === "reverse"
          ? "justify-center lg:justify-start"
          : "justify-center lg:justify-end",
    };
  };

  // Size configuration
  const getSizeClasses = (isCompact) => {
    return {
      sectionHeight: isCompact ? "" : "min-h-screen",
      containerPadding: isCompact
        ? "py-12 md:py-16"
        : "py-20 md:py-24 lg:py-32",
      gridMinHeight: isCompact ? "min-h-[400px]" : "min-h-[600px]",
    };
  };

  // Use variant styles as defaults, but allow props to override
  const finalStyles = {
    bgClass: bgClass || variantStyles.bgClass,
    topHeadingColor: topHeadingColor || variantStyles.topHeadingColor,
    titleColor: titleColor || variantStyles.titleColor,
    subtitleColor: subtitleColor || variantStyles.subtitleColor,
    showButtons:
      showButtons !== undefined ? showButtons : variantStyles.showButtons,
    containerWidth: getContainerWidth(containerWidth),
    layout: getLayoutClasses(layout),
    size: getSizeClasses(compact),
  };
  return (
    <section
      className={`relative ${finalStyles.bgClass} ${finalStyles.size.sectionHeight} overflow-hidden`}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-y-12" />
      </div>

      {/* Main Container */}
      <div
        className={`relative ${finalStyles.containerWidth} px-6 ${finalStyles.size.containerPadding}`}
      >
        <div
          className={`${finalStyles.layout.gridClass.replace(
            "min-h-[600px]",
            finalStyles.size.gridMinHeight
          )}`}
        >
          {/* Text Content */}
          <div
            className={`z-10 text-center lg:text-left ${finalStyles.layout.contentOrder}`}
          >
            {topHeading && (
              <p
                className={`text-sm md:text-base font-medium mb-3 uppercase tracking-wide ${finalStyles.topHeadingColor}`}
              >
                {topHeading}
              </p>
            )}
            <h1
              className={`text-[36px] md:text-[48px] lg:text-[64px] font-semibold leading-tight md:leading-[1.2] mb-6 max-w-xl mx-auto lg:mx-0 ${finalStyles.titleColor}`}
            >
              {title}
            </h1>
            <p
              className={`opacity-70 text-[16px] md:text-[18px] leading-[28px] mb-10 max-w-md mx-auto lg:mx-0 ${finalStyles.subtitleColor}`}
            >
              {subtitle}
            </p>

            {/* Buttons */}
            {finalStyles.showButtons && (
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center lg:justify-start">
                <button className="bg-[#FCD980] text-[#1C1E53] px-10 py-3 sm:px-12 sm:py-4 rounded-full text-base sm:text-[18px] font-medium hover:bg-[#f5d563] transition">
                  View our work
                </button>
                <button className="text-white flex items-center gap-2 sm:gap-3 px-10 py-3 sm:px-12 sm:py-4 text-base sm:text-[16px] font-medium hover:text-[#FCD980] transition group">
                  View Pricing
                  <FaArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  />
                </button>
              </div>
            )}
          </div>

          {/* Image */}
          <div
            className={`relative z-10 flex ${finalStyles.layout.imageJustify} mb-10 lg:mb-0 ${finalStyles.layout.imageOrder}`}
          >
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={600}
              height={400}
              className={imageClass}
              priority
            />
          </div>
        </div>
      </div>

      {/* Background Animated Dots */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-white/20 rounded-full animate-pulse"></div>
      <div className="absolute top-40 right-20 w-1 h-1 bg-white/30 rounded-full animate-ping"></div>
      <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-white/25 rounded-full animate-pulse"></div>
    </section>
  );
}
