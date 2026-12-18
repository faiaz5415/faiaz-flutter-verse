import {call, wa} from "./Plus";
import {MessageCircle,Calendar} from "lucide-react";
import { useState } from "react";
import { Copy, Send, Mail, Github, Linkedin, FileText, Phone, Facebook } from "lucide-react";
import "./contact.css";

export default function Contact() {
  const [status, setStatus] = useState("Copy email");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("faiazzhasan@gmail.com");
      setStatus("Copied!");
    } catch { setStatus("Select the address to copy"); }
    setTimeout(() => setStatus("Copy email"), 2500);
  }
  return (
    <footer id="contact" className="reach">
      <div className="wrap">
        <h2>Get in<br />touch</h2>
        <div>
          <p>Dhaka (GMT+6) · Remote worldwide · Flexible across time zones. I usually reply within an hour.</p>
          <a className="address" href="mailto:faiazzhasan@gmail.com"><Mail aria-hidden="true"/>faiazzhasan@gmail.com</a>
          <button className="copy" onClick={copyEmail} aria-live="polite"><Copy size={16}/>{status}</button>
          <div className="channels">
            <a href="mailto:faiazzhasan@gmail.com"><Send size={18}/> Email me</a>
            <a href="https://github.com/faiaz5415"><Github size={19} aria-hidden="true"/> GitHub ↗</a>
            <a href="https://www.linkedin.com/in/faiazhasan5/"><Linkedin size={19} aria-hidden="true"/> LinkedIn ↗</a>
            <a href="/Faiaz_Hasan_Resume.pdf"><FileText size={19} aria-hidden="true"/> Résumé ↗</a>
            <a href="tel:+8801521759545"><Phone size={19} aria-hidden="true"/> +880 1521-759545</a><a href={wa}><MessageCircle size={18}/> WhatsApp</a><a href={call}><Calendar size={18}/> Book a free 15-min call</a>
            <a href="https://www.facebook.com/faiazz39/"><Facebook size={19} aria-hidden="true"/> Facebook ↗</a>
          </div>
          <small>© {new Date().getFullYear()} Kh Faiaz Hasan</small>
        </div>
      </div>
    </footer>
  );
}
