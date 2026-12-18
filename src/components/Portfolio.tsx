import "./work.css";
import proppin from "@/assets/projects/proppin.jpg";
import ojais from "@/assets/projects/ojais.png";
import voyage from "@/assets/projects/voyage.png";
import { personalProjects } from "./personalProjects";

export default function Portfolio() {
  return (
    <section className="wrap section" id="portfolio">
      <h2>Selected work</h2>
      <article className="feature">
        <div className="preview"><img src={proppin} alt="Proppin mobile interface" loading="lazy" /></div>
        <div className="project-copy">
          <p className="role">Client project · iOS &amp; Android</p>
          <h3>Proppin</h3>
          <p>A Flutter app for managing properties and tenants. It brings day-to-day real estate operations into one place.</p>
          <div className="links"><a href="https://play.google.com/store/apps/details?id=com.proppin.app">Google Play ↗</a><a href="https://apps.apple.com/us/app/proppin/id6801822650">App Store ↗</a></div>
        </div>
      </article>
      <div className="work-pair">
        <article><div className="preview"><img src={ojais} alt="Ojais identifies a meal and displays its food score" loading="lazy" /></div><h3>Ojais Food Scanner</h3><p>A food photo becomes a list of ingredients, a score and a nutritional breakdown.</p></article>
        <article><div className="preview"><img src={voyage} alt="Voyage AI travel app screen" loading="lazy" /></div><h3>Voyage AI</h3><p>I built the streaming chat and integrated trip routes with Google Maps so travellers can ask questions as they plan.</p><div className="links"><a href="/projects/voyage-ai">Read case study →</a><a href="https://play.google.com/store/apps/details?id=com.voyageApp&hl=en">Google Play ↗</a></div></article>
      </div>
      <article className="personal"><p className="role">Personal project</p><h3>Bangla Carambola Companion</h3><p>A bilingual crop disease tool. Its heatmaps show which parts of a plant image influenced the diagnosis.</p><div className="links"><a href="https://kamrangabondhu.app">Live demo ↗</a><a href="https://github.com/faiaz5415/bangla-carambola-companion">Source code ↗</a></div></article>
      <details className="archive"><summary>More projects</summary><ul>
        {["STEMRN — nursing education", "Jaysea AI — identity-based chat", "Kind Pack — enterprise management (in development)"].map(name => <li key={name}>{name}</li>)}
        {personalProjects.map(([name,url]) => <li key={name}>{url ? <a href={url}>{name} ↗</a> : name + " (in progress)"}</li>)}
      </ul></details>
    </section>
  );
}
