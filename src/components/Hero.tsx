import { MapPin, Linkedin, Github } from "lucide-react";
import portrait from "@/assets/thumbs/faiaz-portrait-1024.webp";
import smallPortrait from "@/assets/thumbs/faiaz-portrait-512.webp";
import "./portrait.css";

export default function Hero() {
  return <section id="home" className="intro wrap">
    <div className="identity">
      <h1>Kh Faiaz<br/>Hasan</h1>
      <p>Flutter AI Engineer</p>
      <div className="location"><MapPin size={20}/> Dhaka, Bangladesh</div>
      <div className="actions">
        <a className="primary-link" href="#portfolio">View projects ↗</a>
        <a href="https://github.com/faiaz5415" aria-label="GitHub"><Github/></a>
        <a href="https://www.linkedin.com/in/faiazhasan5/" aria-label="LinkedIn"><Linkedin/></a>
      </div>
    </div>
    <div className="art">
      <img className="portrait" src={portrait}
        srcSet={smallPortrait + " 512w, " + portrait + " 1024w"}
        sizes="(max-width: 700px) 57vw, (max-width: 1304px) 34vw, 436px"
        fetchPriority="high" alt="Kh Faiaz Hasan" width="1024" height="1536"/>
    </div>
  </section>;
}

