// Ordre des feuilles : Bootstrap (thème) d'abord, puis nos styles qui le complètent.
import "./bootstrap";
import "./styles/navbar-footer.scss";
import "./App.css";
import ScrollToTop from "./components/ScollTopTop.jsx";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.js";
import Footer from "./components/Footer.jsx";
import Home from "./Pages/Home.jsx";
import Services from "./Pages/Services.jsx";
import Portfolio from "./Pages/Portfolio.jsx";
import Contact from "./Pages/Contact.jsx";
import Mentions from "./Pages/Mentions.jsx";
import SAV from "./Pages/SAV.jsx";
import PowerBi from "./Pages/PowerBI.jsx";
import Holding from "./Pages/Holding.jsx";
import Foot from "./Pages/Foot.jsx";
import Tva from "./Pages/Tva.jsx";
import Adresses from "./Pages/adresses.jsx";
import { identite } from "./data/identite";

function App() {
  return (
    <BrowserRouter>
      <Navbar {...identite} />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home {...identite} />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio {...identite} />} />
        <Route path="/contact" element={<Contact {...identite} />} />
        <Route path="/mentions" element={<Mentions {...identite} />} />
        <Route path="/sav" element={<SAV />} />
        <Route path="/powerbi" element={<PowerBi />} />
        <Route path="/holding" element={<Holding />} />
        <Route path="/foot" element={<Foot />} />
        <Route path="/tva" element={<Tva />} />
        <Route path="/adresses" element={<Adresses />} />
      </Routes>
      <Footer {...identite} />
    </BrowserRouter>
  );
}

export default App;
