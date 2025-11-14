import React from "react";
import { TopBar } from "../components/Header/topBar";
import { topBarData } from "../data/siteData";
import { NavBar } from "../components/Header/navBar";
import { ContactBanner } from "../components/contactcompo/ContactBanner";
import { ContactWays } from "../components/contactcompo/ContactWays";
import { ContactMaps } from "../components/contactcompo/ContactMaps";

import { Footer } from "../components/Footer/Footer";

export const Contact = () => {
  return (
    <>
      <TopBar {...topBarData} />
      <NavBar />
      <ContactBanner />
      <ContactWays />
      <ContactMaps />
      <Footer />
    </>
  );
};
