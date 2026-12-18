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
import { personalProjects } from "./personalProjects";

const work = [
  ["Proppin", proppin, proppinPreview, "Property and tenant management"],
  ["Ojais Food Scanner", ojais, ojaisPreview, "Food recognition and nutrition analysis"],
  ["Voyage AI", voyage, voyagePreview, "Itineraries, maps and live travel chat"],
  ["STEMRN", stemrn, stemrnPreview, "Learning tools for nursing professionals"],
  ["Jaysea AI", jaysea, jayseaPreview, "Chat with custom identities and boundaries"],
  ["Kind Pack", kindpack, kindpackPreview, "Enterprise operations · In development"],
];

export default function Portfolio() {
  return <section className="wrap section" id="portfolio">
    <h2>Selected work</h2>
    <div className="gallery">
      {work.map(([name, image, preview, summary]) => (
        <article key={name}>
          <a className="screen" href={image} aria-label={`Open full screenshot of ${name}`}>
            <img src={preview} loading="lazy" decoding="async" alt={name} />
          </a>
          <div className="caption">
            <h3>{name}</h3>
            <p>{summary}</p>
            {name === "Proppin" && <div className="links">
              <a href="https://play.google.com/store/apps/details?id=com.proppin.app">Google Play ↗</a>
              <a href="https://apps.apple.com/us/app/proppin/id6801822650">App Store ↗</a>
            </div>}
            {name === "Voyage AI" && <div className="links">
              <a href="/projects/voyage-ai">Read case study →</a>
              <a href="https://play.google.com/store/apps/details?id=com.voyageApp&hl=en">Google Play ↗</a>
            </div>}
          </div>
        </article>
      ))}
    </div>
    <h2>Personal projects</h2>
    <article className="personal">
      <h3>Bangla Carambola Companion</h3>
      <p>A bilingual crop disease tool with visual heatmaps that explain the diagnosis.</p>
      <div className="links"><a href="https://kamrangabondhu.app">Live demo ↗</a><a href="https://github.com/faiaz5415/bangla-carambola-companion">Source code ↗</a></div>
    </article>
    <ul className="project-list">
      {personalProjects.map(([name,url]) => <li key={name}>{url ? <a href={url}>{name} ↗</a> : name + " (in progress)"}</li>)}
    </ul>
  </section>;
}

