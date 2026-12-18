import { ArrowUp, Download } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navigation() {
  const [active, setActive] = useState("");
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = scrollY;
    const sections = ["portfolio", "about", "contact"].map(id => document.getElementById(id));
    function update() {
      if (Math.abs(scrollY - last) > 8) {
        setHidden(scrollY > last && scrollY > 200);
        last = scrollY;
      }
      const current = sections.filter(el => el.getBoundingClientRect().top < innerHeight * .35).pop();
      setActive(scrollY + innerHeight >= document.documentElement.scrollHeight - 5 ? "contact" : current?.id || "");
    }
    update();
    window.addEventListener("scroll", update, {passive:true});
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <>
    <header className={hidden ? "bar away" : "bar"}>
      <div className="mast wrap">
        <a href="#home" className="wordmark">Faiaz <span>•</span> is live</a>
        <nav aria-label="Main navigation">
          {["portfolio","about","contact"].map(id =>
            <a key={id} href={"#"+id} aria-current={active === id ? "location" : undefined}>
              {id === "portfolio" ? "Work" : id === "about" ? "About" : "Contact"}
            </a>)}
          <a href="/Faiaz_Hasan_Resume.pdf" aria-label="Download résumé" download><Download size={16}/> Résumé</a>
        </nav>
      </div>
    </header>
    {active && <a className="to-top" href="#home" aria-label="Back to top"><ArrowUp/></a>}
  </>;
}
