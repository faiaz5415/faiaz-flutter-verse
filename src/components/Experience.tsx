import {Current} from "./Plus";
import { ArrowUpRight, ChevronLeft, ChevronRight, CornerDownRight } from "lucide-react";
import { useState } from "react";
import "./experience.css";

type Props = { projects: string[][]; open: (index:number) => void };

export default function Experience({projects, open}: Props) {
  const [current,setCurrent]=useState(true);
  const [index, setIndex] = useState(projects.findIndex(([name]) => name === "STEMRN"));
  const [name,,preview,summary] = projects[index];
  function change(step:number) {
    setIndex((index + step + projects.length) % projects.length);
  }

  return (
    <section id="experience" className="employment">
      <h2>Where I’ve worked<span>.</span></h2>
      <div className="switch"><button aria-pressed={current} onClick={()=>setCurrent(true)}>SetuOps · Current</button><button aria-pressed={!current} onClick={()=>setCurrent(false)}>Softvence Agency</button></div>{current?<Current/>:<div className="job">
        <div className="employer">
          <a href="https://softvence.agency/" target="_blank" rel="noreferrer">
            <CornerDownRight/> Softvence Agency <ArrowUpRight/>
          </a>
          <strong>Feb – Sep 2026 · 8 months</strong>
          <p>Bir Uttam AK Khandakar Road,<br/> Mohakhali, Dhaka</p>
        </div>
        <div className="position">
          <h3>Executive Mobile Application</h3>
          <div className="job-meta">Mid-level　·　Full-time　·　On-site</div>
          <p>I built Flutter apps with designers and backend engineers, connecting mobile interfaces to REST APIs and Firebase. On Voyage AI, I built the streaming chat and plotted multi-stop routes on Google Maps.</p>
          <img className="workspace" src="/softvence-stemrn.webp" alt="STEMRN running on a phone beside the development monitor at Softvence Agency" width="1440" height="480" loading="lazy"/>
          <div className="related">
            <button aria-label="Previous Softvence project" onClick={()=>change(-1)}><ChevronLeft/></button>
            <button className="related-link" key={name} onClick={()=>open(index)}>
              <img src={preview} alt="" loading="lazy"/>
              <span aria-live="polite"><b>{name} <ArrowUpRight size={17}/></b>{summary}</span>
            </button>
            <button aria-label="Next Softvence project" onClick={()=>change(1)}><ChevronRight/></button>
          </div>
        </div>
      </div>}</section>
  );
}
