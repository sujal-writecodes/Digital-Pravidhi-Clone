import React from "react";
import { TopBar } from "../components/Header/topBar";
import { topBarData } from "../data/siteData";
import { NavBar } from "../components/Header/navBar";
import { ServicesHeroSec } from "../components/Services/ServicesHeroSec";
import { ServGrid } from "../components/Services/ServGrid";
import { StatsSection } from "../components/StatsSection";
import { ServFinal } from "../components/Services/ServFinal";
import { Footer } from "../components/Footer/Footer";

export const Services = () => {
  return (
    <>
      <TopBar {...topBarData} />
      <NavBar />
      <ServicesHeroSec />
      <ServGrid />
      <StatsSection />
      <ServFinal />
      <Footer />
    </>
  );
};
