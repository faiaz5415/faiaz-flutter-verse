import {More} from "./Plus";
import {paths} from "./ProjectDialog";
import Experience from "./Experience";
import { useState } from "react";
import { Apple, Play } from "lucide-react";
import ProjectDialog from "./ProjectDialog";
import kindpackPreview from "@/assets/thumbs/kindpack-480.webp";
import voyagePreview from "@/assets/thumbs/voyage-480.webp";
import jayseaPreview from "@/assets/thumbs/jaysea-480.webp";
import stemrnPreview from "@/assets/thumbs/stemrn-480.webp";
import proppinPreview from "@/assets/thumbs/proppin-480.webp";
import ojaisPreview from "@/assets/thumbs/ojais-480.webp";
import "./work.css";
import proppin from "@/assets/projects/proppin.jpg";
import ojais from "@/assets/projects/ojais.png";
import voyage from "@/assets/projects/voyage.png";
import stemrn from "@/assets/projects/stemrn.jpg";
import jaysea from "@/assets/projects/jaysea.png";
import kindpack from "@/assets/projects/kindpack.png";
import PersonalWork from "./PersonalWork";

export const work = [
  ["Proppin", proppin, proppinPreview, "Property and tenant management"],
  ["Ojais Food Scanner", ojais, ojaisPreview, "Food recognition and nutrition analysis"],
  ["Voyage AI", voyage, voyagePreview, "Itineraries, maps and live travel chat"],
  ["STEMRN", stemrn, stemrnPreview, "Learning tools for nursing professionals"],
  ["Jaysea AI", jaysea, jayseaPreview, "Chat with custom identities and boundaries"],
  ["Kind Pack", kindpack, kindpackPreview, "Enterprise operations · In development"],
];

export default function Portfolio() {
  const [active,setActive] = useState<number | null>(null);
  return <section className="wrap section" id="portfolio">
    <h2>Selected work</h2>
    <div className="gallery">
      {work.map(([name, , preview, summary], index) => (
        <article key={name}>
          <button className="screen" onClick={()=>setActive(index)} aria-label={`Open full screenshot of ${name}`}>
            <img src={preview} loading="lazy" decoding="async" alt={name} />
          </button>
          <div className="caption">
            <h3>{name}</h3>
            <p>{summary}</p>
            <button className="details-link" onClick={()=>setActive(index)}>Quick view ↗</button> <a className="read" href={paths[index]}>Case study →</a>
            {name === "Proppin" && <div className="links">
              <a href="https://play.google.com/store/apps/details?id=com.proppin.app"><Play size={16}/> Google Play</a>
              <a href="https://apps.apple.com/us/app/proppin/id6801822650"><Apple size={16}/> App Store</a>
            </div>}
            {name === "Voyage AI" && <div className="links">
              
              <a href="https://play.google.com/store/apps/details?id=com.voyageApp&hl=en"><Play size={16}/> Google Play</a>
            </div>}
          </div>
        </article>
      ))}
    </div>
    {active !== null && <ProjectDialog work={work} initial={active} close={()=>setActive(null)} />}
    <Experience projects={work} open={setActive} />
    <More/><PersonalWork />
  </section>;
}
