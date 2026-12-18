import { useState } from "react";
import { personalProjects } from "./personalProjects";
import "./personal.css";

const featured = [
  {
    title: "Bangla Carambola Companion",
    description: "Identify starfruit diseases from a photo. A heatmap highlights the parts of the image that influenced the result, with guidance in Bangla and English.",
    github: "https://github.com/faiaz5415/bangla-carambola-companion",
    demo: "https://kamrangabondhu.app",
  },
  {
    title: "MessMate Pro",
    description: "Track shared meals and expenses as the cost per meal changes.",
    github: "https://github.com/faiaz5415/MessMate-Pro",
  },
  {
    title: "Football Live Score",
    description: "Follow live scores and match statistics as they update in Firebase.",
    github: "https://github.com/faiaz5415/Football-Live-score-real-time-App-using-firebase",
  },
];

export default function PersonalWork() {
  const [expanded, setExpanded] = useState(false);
  return <>
    <h2 className="personal-title">Personal projects</h2>
    <div className="personal-grid featured-work">
      {featured.map(project => (
        <article key={project.title}>
          <div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="links">
              {project.demo && <a href={project.demo}>Live demo ↗</a>}
              <a href={project.github}>GitHub ↗</a>
            </div>
          </div>
          <div className="illustration" aria-hidden="true"/>
        </article>
      ))}
    </div>
    <button
      type="button"
      className="more-work"
      aria-expanded={expanded}
      aria-controls="more-projects"
      onClick={() => setExpanded(!expanded)}
    >
      {expanded ? "Show less ↑" : "See more (" + personalProjects.length + ") ↓"}
    </button>
    <div id="more-projects" hidden={!expanded}>
      {expanded && <div className="personal-grid extra-work">
        {personalProjects.map(([name, url, description], index) => (
          <article key={name}>
            <div>
              <h3>{name}</h3>
              <p>{description}</p>
              {url ? <div className="links"><a href={url}>GitHub ↗</a></div> : <strong>In progress</strong>}
            </div>
            <div className="illustration" aria-hidden="true"
              style={{ backgroundPosition: (index % 4) * 100 / 3 + "% " + Math.floor(index / 4) * 100 + "%" }}
            />
          </article>
        ))}
      </div>}
      <button className="more-work" onClick={() => {
        setExpanded(false);
        document.querySelector(".featured-work").scrollIntoView();
      }}>Show less ↑</button>
    </div>
  </>;
}
