import React from "react";
import { TopBar } from "../components/Header/topBar";
import { topBarData } from "../data/siteData";
import { NavBar } from "../components/Header/navBar";
import { GraphicDesignnn } from "../components/submenu/graphicdesigning/GraphicDesignnn";
import { GraphicPort } from "../components/submenu/graphicdesigning/GraphicPort";
import { GetQuote } from "../components/submenu/webdevcompo/GetQuote";
import { Footer } from "../components/Footer/Footer";

export const GraphicDesign = () => {
  return (
    <>
      <TopBar {...topBarData} />
      <NavBar />
      <GraphicDesignnn />
      <GraphicPort />
      <GetQuote />
      <Footer />
    </>
  );
};
