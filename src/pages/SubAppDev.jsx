import React from "react";
import { TopBar } from "../components/Header/topBar";
import { topBarData } from "../data/siteData";
import { NavBar } from "../components/Header/navBar";
import { AppDevSection } from "../components/submenu/appdevcompo/AppDevSection";
import { AppPort } from "../components/submenu/appdevcompo/AppPort";
import { GetQuote } from "../components/submenu/webdevcompo/GetQuote";
import { Footer } from "../components/Footer/Footer";

export const SubAppDev = () => {
  return (
    <>
      <TopBar {...topBarData} />
      <NavBar />
      <AppDevSection />
      <AppPort />
      <GetQuote />
      <Footer />
    </>
  );
};
