import {Bot,AudioLines,BrainCircuit,Workflow,ScanEye,Radio} from "lucide-react";
import { useState } from "react";
import { Pause, Play } from "lucide-react";
import "./skills.css";

const ai=["OpenAI API","Gemini API","Claude API","SSE streaming","AI chatbot integration","AI image recognition","ML model integration","Prompt engineering","RAG","n8n automation","AI agents","Voice AI / Speech-to-text"];
const skills = ["Flutter", "Dart", ...ai.slice(0,4), "Firebase", "GitHub", "Figma", "Android Studio", "Git", "TypeScript", "React", "SQLite",...ai.slice(4)];

export default function Skills() {
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  return (
    <section id="skills" aria-label="Skills" className="skills">
      <div className="skill-window" tabIndex={0}>
        <div className="track" style={{ animationDuration:"60s", animationPlayState: paused ? "paused" : undefined }}>
          {[0, 1].map(copy => (
            <ul key={copy} aria-hidden={copy === 1}>
              {skills.map(skill => (
                <li key={skill}>
                  {ai.includes(skill)? [<BrainCircuit/>,<Bot/>,<Workflow/>,<Radio/>,<Bot/>,<ScanEye/>,<BrainCircuit/>,<Bot/>,<BrainCircuit/>,<Workflow/>,<Bot/>,<AudioLines/>][ai.indexOf(skill)] : <img src={`/skills/${skill.toLowerCase().replace(" ", "")}.svg`} alt="" />}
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
