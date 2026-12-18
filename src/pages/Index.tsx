import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="folio min-h-screen">
      <Navigation />
      <Hero />
      <Portfolio />
      <About />
      <Services />
      <Skills />

      <Contact />

    </div>
  );
};

export default Index;


