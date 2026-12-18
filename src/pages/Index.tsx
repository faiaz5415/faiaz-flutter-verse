import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import "./home.css";

export default function Index() {
  return <div className="folio">
    <a className="skip" href="#main">Skip to content</a>
    <Navigation />
    <main id="main"><Hero /><Skills /><Portfolio /><About /></main>
    <Contact />
  </div>;
}

import "../components/gallery.css";
