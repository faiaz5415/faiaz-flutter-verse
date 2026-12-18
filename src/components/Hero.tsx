import portrait from "@/assets/faiaz-portrait.jpg";
import "./portrait.css";

export default function Hero() {
  return (
    <section id="home" className="intro wrap">
      <div className="intro-title">
        <p className="role">Flutter AI Engineer</p>
        <h1>Kh Faiaz<br />Hasan<span>.</span></h1>
      </div>
      <img className="portrait" src={portrait} alt="Kh Faiaz Hasan" width="640" height="960" />
      <div className="intro-copy">
        <p>I build mobile apps in Dhaka. My work ranges from property management tools to travel assistants that help people plan a trip.</p>
        <a className="primary-link" href="#portfolio">View selected work ↓</a>
      </div>
    </section>
  );
}
