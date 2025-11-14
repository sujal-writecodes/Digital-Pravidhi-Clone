import React from "react";
import { TopBar } from "../components/Header/topBar";
import { topBarData } from "../data/siteData";
import { NavBar } from "../components/Header/navBar";
import { CartPageContent } from "../components/CartPageContent";
import { Footer } from "../components/Footer/Footer";

export const Cart = () => {
  return (
    <>
      <TopBar {...topBarData} />
      <NavBar />
      <CartPageContent />
      <Footer />
    </>
  );
};
