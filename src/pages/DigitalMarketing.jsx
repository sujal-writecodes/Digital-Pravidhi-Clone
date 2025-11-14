import React from "react";
import { TopBar } from "../components/Header/topBar";
import { topBarData } from "../data/siteData";
import { NavBar } from "../components/Header/navBar";
import { DigiSection } from "../components/submenu/digitalmarketing/DigiSection";
import { DigiFinal } from "../components/submenu/digitalmarketing/DigiFinal";
import { PricingTiers } from "../components/submenu/digitalmarketing/PricingTiers";
import { GetQuote } from "../components/submenu/webdevcompo/GetQuote";
import { Footer } from "../components/Footer/Footer";

export const DigitalMarketing = () => {
  return (
    <>
      <TopBar {...topBarData} />
      <NavBar />
      <DigiSection />
      <DigiFinal />
      <PricingTiers />
      <GetQuote />
      <Footer />
    </>
  );
};
