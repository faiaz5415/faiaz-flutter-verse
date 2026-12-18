import { useState } from "react";
import { Pause, Play } from "lucide-react";
import "./skills.css";

const skills = ["Flutter", "Dart", "Firebase", "GitHub", "Figma", "Android Studio", "Git", "TypeScript", "React", "SQLite"];

export default function Skills() {
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  return (
    <section id="skills" aria-label="Skills" className="skills">
      <div className="skill-window" tabIndex={0}>
        <div className="track" style={{ animationPlayState: paused ? "paused" : undefined }}>
          {[0, 1].map(copy => (
            <ul key={copy} aria-hidden={copy === 1}>
              {skills.map(skill => (
                <li key={skill}>
                  <img src={`/skills/${skill.toLowerCase().replace(" ", "")}.svg`} alt="" />
                  {skill}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button aria-label={paused ? "Play skills" : "Pause skills"} onClick={() => setPaused(!paused)}>
        {paused ? <Play size={17}/> : <Pause size={17}/>}
      </button>
    </section>
  );
}
