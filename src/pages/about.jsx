import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/Hero";
import WhoWeAre from "@/components/WhoWeAre";
import ProcessSection from "@/components/ProcessSection";
import Featuredcards from "@/components/Featuredcards";
import Logos from "@/components/Logos";
import MeetOurTeam from "@/components/MeetOurTeam";

const About = () => {
  return (
    <div>
      <Header />
      <HeroSection
        variant="light"
        containerWidth="boxed"
        topHeading="About Us"
        title="Our designs solve problems"
        subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
        imageSrc="/assets/images/about-hero.png"
        imageAlt="About page hero"
      />
      <WhoWeAre />
      <ProcessSection />
      <HeroSection
        variant="secondary"
        containerWidth="max-w-[1280px]"
        compact={true}
        imageSrc="/assets/images/mission.jpg"
        imageClass="w-[500px] h-[350px] object-cover"
        topHeading="Our Mission"
        title="Inspire, Innovate, Share"
        subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
      />
      <HeroSection
        variant="secondary"
        layout="reverse"
        containerWidth="boxed"
        compact={true}
        imageSrc="/assets/images/vision.png"
        imageClass="w-[500px] h-[350px] object-cover"
        topHeading="Our Vision"
        title="Laser focus"
        subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
      />
      <Featuredcards
        heading="The benefits of working with us"
        sectionBg="bg-white"
        cardBg="bg-[#F4F6FC]"
        features={[
          {
            title: "Customize with Ease",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim.",
            icon: "/assets/images/icon-1.png",
          },
          {
            title: "Perfectly Responsive",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim.",
            icon: "/assets/images/icon-2.png",
          },
          {
            title: "Friendly Support",
            description:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim.",
            icon: "/assets/images/icon-3.png",
          },
        ]}
      />

      <Logos
        heading="100.000+"
        subheading="Finsweet Users"
        logos={[
          "/assets/images/Logo 1.png",
          "/assets/images/Logo 2.png",
          "/assets/images/Logo 3.png",
          "/assets/images/Logo 4.png",
        ]}
      />
      <MeetOurTeam/>

      <Footer />
    </div>
  );
};

export default About;
