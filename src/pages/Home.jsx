import React from "react";
import { TopBar } from "../components/Header/topBar";
import { topBarData } from "../data/siteData";
import { NavBar } from "../components/Header/navBar";
import { HeroSection } from "../components/Hero/HeroSection";
import { heroData } from "../data/siteData";
import { ServicesSection } from "../components/Services/ServicesSection";
import { AboutUsSection } from "../components/AboutUs/AboutUsSection";
import { StatsSection } from "../components/StatsSection";
import { PortfolioSection } from "../components/PortfolioSection";
import { ClientsSection } from "../components/ClientsSection";
import { BlogPostsGrid } from "../components/BlogPostsGrid";
import { TestimonialSlider } from "../components/TestimonialSlider";
import { Footer } from "../components/Footer/Footer";

export const Home = () => {
  return (
    <>
      <TopBar {...topBarData} />
      <NavBar />
      <HeroSection {...heroData} />
      <ServicesSection />
      <AboutUsSection />
      <StatsSection />
      <PortfolioSection />
      <ClientsSection />
      <BlogPostsGrid />
      <TestimonialSlider />
      <Footer />
    </>
  );
};
