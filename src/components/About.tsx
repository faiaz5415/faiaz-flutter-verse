import { GraduationCap, Layers, MapPin, Code2, PenTool, Smartphone } from "lucide-react";
import "./about.css";

const education = [
  ["2022–2025", "BSc in Computer Science & Engineering", "Daffodil International University"],
  ["2020", "Higher Secondary Certificate", "Kushtia Govt Central College"],
  ["2018", "Secondary School Certificate", "Kushtia Zilla School"],
];

const courses = [
  { name: "Flutter Development", provider: "ICT Ministry & Bangladesh Computer Council", Icon: Smartphone },
  { name: "Flutter App Development", provider: "Ostad Pro", Icon: Code2 },
  { name: "UI/UX Design Fundamentals", provider: "Ostad", Icon: PenTool },
];

export default function About() {
  return (
    <section id="about" className="wrap section profile">
      <h2>About me</h2>
      <div className="bio-panel">
        <div className="skyline"><span><MapPin size={16}/> Dhaka, Bangladesh</span></div>
        <div className="story">
          <h3>Kh Faiaz Hasan</h3>
          <strong>Flutter AI Engineer</strong>
          <p>I build mobile apps in Dhaka, from the first interface to the store release. On Voyage AI, I built the streaming chat and mapped multi-stop trips. My work also includes Proppin, a property management app for Android and iOS.</p>
        </div>
      </div>
      <div className="credentials">
        <section>
          <h3><GraduationCap size={32}/>Education</h3>
          <ol className="degrees">
            {education.map(([date, degree, school]) => (
              <li key={degree}>
                <span>{date}</span>
                <h4>{degree}</h4>
                <p>{school}</p>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h3><Layers size={30}/>Professional training</h3>
          <ul className="courses">
            {courses.map(({name, provider, Icon}) => (
              <li key={name}>
                <Icon aria-hidden="true" />
                <div><h4>{name}</h4><p>{provider}</p></div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
