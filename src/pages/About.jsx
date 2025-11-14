import React from "react";
import { TopBar } from "../components/Header/topBar";
import { topBarData } from "../data/siteData";
import { NavBar } from "../components/Header/navBar";
import { HeroHeader } from "../components/aboutcompo/HeroHeader";
import { PortfolioSection } from "../components/PortfolioSection";
import { ProjectTimeline } from "../components/aboutcompo/ProjectTimeline";
import { TeamExperts } from "../components/aboutcompo/TeamExperts";
import { Footer } from "../components/Footer/Footer";

export const About = () => {
  return (
    <>
      <TopBar {...topBarData} />
      <NavBar />
      <HeroHeader />
      <PortfolioSection />
      <ProjectTimeline />
      <TeamExperts />
      <Footer />
    </>
  );
};
