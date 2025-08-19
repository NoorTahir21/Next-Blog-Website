import BlogSection from "@/components/BlogSection";
import TestimonialSlider from "@/components/ClientsTestimonials";
import ContactSection from "@/components/ContactSection";
import FAQSection from "@/components/FAQsection";
import Featuredcards from "@/components/Featuredcards";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroSection from "@/components/Hero";
import ProjectsSection from "@/components/Projects";
import HowWeWorkSection from "@/components/Work";
import React from "react";
const Index = () => {
  const homeFeatures = [
    {
      title: "Uses Client First",
      description: "Euismod faucibus turpis eu gravida mi...",
      icon: "/assets/images/icon-1.png",
    },
    {
      title: "Two Free Revision Round",
      description: "Euismod faucibus turpis eu gravida mi...",
      icon: "/assets/images/icon-2.png",
    },
    {
      title: "Template Customization",
      description: "Euismod faucibus turpis eu gravida mi...",
      icon: "/assets/images/icon-3.png",
    },
    {
      title: "24/7 Support",
      description: "Euismod faucibus turpis eu gravida mi...",
      icon: "/assets/images/icon-4.png",
    },
    {
      title: "Quick Delivery",
      description: "Euismod faucibus turpis eu gravida mi...",
      icon: "/assets/images/icon-5.png",
    },
    {
      title: "Hands-on approach",
      description: "Euismod faucibus turpis eu gravida mi...",
      icon: "/assets/images/icon-6.png",
    },
  ];

  return (
    <>
      <Header />
      <HeroSection
        variant="primary"
        containerWidth="boxed"
        title="Building stellar websites for early startups"
        subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt."
        imageSrc="/assets/images/hero.png"
      />

      <HowWeWorkSection />
      <ProjectsSection />
      <Featuredcards />
      <TestimonialSlider />
      <FAQSection />
      <ContactSection />
      <BlogSection />
      <Footer />
    </>
  );
};

export default Index;
