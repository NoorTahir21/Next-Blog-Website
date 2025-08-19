import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BlogGridSection from "@/components/BlogGridSection";
import BlogHeroSection from "@/components/BlogHeroSection";
const Index = () => {
  return (
    <div>
      <Header />
      <BlogHeroSection />
      <BlogGridSection />
      <Footer />
    </div>
  );
};

export default Index;
