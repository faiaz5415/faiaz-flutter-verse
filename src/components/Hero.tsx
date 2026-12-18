import {Hire, Proof} from "./Plus";
import { MapPin, Linkedin, Github } from "lucide-react";
const portrait = "/faiaz-portrait-1024.webp";
const smallPortrait = "/faiaz-portrait-512.webp";
import "./portrait.css";

export default function Hero() {
  return <><section onPointerMove={event => {
      const box = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty("--drift", (event.clientX - box.left - box.width / 2) / 55 + "px");
    }} id="home" className="intro wrap">
    <div className="identity">
      <div className="available">Available for freelance & new roles</div><h1>Kh Faiaz<br/>Hasan</h1>
      <p>Flutter AI Engineer</p>
      <div className="location"><MapPin size={20}/> Dhaka, Bangladesh</div>
      <div className="intro-line">I build mobile apps with Flutter, from live AI travel chat to food recognition. I also co-founded SetuOps.</div>
      <div className="actions">
        <Hire/><a className="view" href="#portfolio">View projects <span>↗</span></a>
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
  </section><Proof/></>;
}
