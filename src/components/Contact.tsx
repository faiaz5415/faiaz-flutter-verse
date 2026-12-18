import { Send, Mail, Github, Linkedin, FileText, Phone, Facebook } from "lucide-react";
import "./contact.css";

export default function Contact() {
  return (
    <footer id="contact" className="reach">
      <div className="wrap">
        <h2>Get in<br />touch</h2>
        <div>
          <p>Available for freelance Flutter projects and collaborations.</p>
          <a className="address" href="mailto:faiazzhasan@gmail.com"><Mail aria-hidden="true"/>faiazzhasan@gmail.com</a>
          <div className="channels">
            <a href="mailto:faiazzhasan@gmail.com"><Send size={18}/> Email me</a>
            <a href="https://github.com/faiaz5415"><Github size={19} aria-hidden="true"/> GitHub ↗</a>
            <a href="https://www.linkedin.com/in/faiazhasan5/"><Linkedin size={19} aria-hidden="true"/> LinkedIn ↗</a>
            <a href="/Faiaz_Hasan_Resume.pdf"><FileText size={19} aria-hidden="true"/> Résumé ↗</a>
            <a href="tel:+8801521759545"><Phone size={19} aria-hidden="true"/> Phone</a>
            <a href="https://www.facebook.com/faiazz39/"><Facebook size={19} aria-hidden="true"/> Facebook ↗</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

