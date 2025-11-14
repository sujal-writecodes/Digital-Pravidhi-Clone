import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Blogs } from "./pages/Blogs";
import { Contact } from "./pages/Contact";
import { Services } from "./pages/Services";
import { Cart } from "./pages/Cart";

import { SubWebApp } from "./pages/SubWebApp";
import { SubAppDev } from "./pages/SubAppDev";
import { GraphicDesign } from "./pages/GraphicDesign";
import { DigitalMarketing } from "./pages/DigitalMarketing";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/contacts" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/cart" element={<Cart />} />

        <Route path="/services/web" element={<SubWebApp />} />
        <Route path="/services/app" element={<SubAppDev />} />
        <Route
          path="/services/digital&content"
          element={<DigitalMarketing />}
        />
        <Route path="/services/graphicdesign" element={<GraphicDesign />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
