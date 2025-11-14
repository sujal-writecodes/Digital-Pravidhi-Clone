import React from "react";
import { TopBar } from "../components/Header/topBar";
import { topBarData } from "../data/siteData";
import { NavBar } from "../components/Header/navBar";
import { BlogPostsFinal } from "../components/BlogPostsFinal";
import { Footer } from "../components/Footer/Footer";

export const Blogs = () => {
  return (
    <>
      <TopBar {...topBarData} />
      <NavBar />
      <BlogPostsFinal />
      <Footer />
    </>
  );
};
