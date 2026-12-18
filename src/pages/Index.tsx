import { useEffect } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import "./home.css";

export default function Index() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("art-ready");
          observer.unobserve(entry.target);
        }
      }
    }, {rootMargin:"500px"});
    document.querySelectorAll(".featured-work, .bio-panel").forEach(el=>observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return <div className="folio">
    <a className="skip" href="#main">Skip to content</a>
    <Navigation />
    <main id="main"><Hero /><Skills /><Portfolio /><About /></main>
    <Contact />
  </div>;
}

import "../components/gallery.css";
import "./preview.css";
