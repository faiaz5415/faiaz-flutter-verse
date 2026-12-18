import { Send } from "lucide-react";
import "./contact.css";

export default function Contact() {
  return (
    <footer id="contact" className="reach">
      <div className="wrap">
        <h2>Get in<br />touch</h2>
        <div>
          <p>Available for freelance Flutter projects and collaborations.</p>
          <a className="address" href="mailto:faiazzhasan@gmail.com">faiazzhasan@gmail.com</a>
          <div className="channels">
            <a href="mailto:faiazzhasan@gmail.com"><Send size={18}/> Email me</a>
            <a href="https://github.com/faiaz5415">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/faiazhasan5/">LinkedIn ↗</a>
            <a href="/Faiaz_Hasan_Resume.pdf">Résumé ↗</a>
            <a href="tel:+8801521759545">Phone</a>
            <a href="https://www.facebook.com/faiazz39/">Facebook ↗</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
