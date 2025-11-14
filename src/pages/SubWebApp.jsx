import React from "react";
import { TopBar } from "../components/Header/topBar";
import { topBarData } from "../data/siteData";
import { NavBar } from "../components/Header/navBar";
import { WebDevSection } from "../components/submenu/webdevcompo/WebDevSection";
import { HowWeBuild } from "../components/submenu/webdevcompo/HowWeBuild";
import { WebPort } from "../components/submenu/webdevcompo/WebPort";
import { GetQuote } from "../components/submenu/webdevcompo/GetQuote";
import { Footer } from "../components/Footer/Footer";

export const SubWebApp = () => {
  return (
    <>
      <TopBar {...topBarData} />
      <NavBar />
      <WebDevSection />
      <HowWeBuild />
      <WebPort />
      <GetQuote />
      <Footer />
    </>
  );
};
