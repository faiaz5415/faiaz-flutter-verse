import CertificateViewer from "./CertificateViewer";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { certificates } from "./certificates";
import "./training.css";

const compact = window.matchMedia("(max-width: 640px)");
function subscribe(update: () => void) {
  compact.addEventListener("change", update);
  return () => compact.removeEventListener("change", update);
}

export default function Training() {
  const [active, setActive] = useState<{ id: string; title: string } | null>(null);
  const size = useSyncExternalStore(subscribe, () => compact.matches) ? 2 : 6;
  const [index, setIndex] = useState(0);
  const start = Math.floor(index / size) * size;
  const section = useRef<HTMLElement>(null);
  const touch = useRef<[number, number] | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      for (const [id] of certificates.slice(start, start + size * 2)) {
        const img = new Image();
        img.src = "/certificates/" + id + ".webp";
      }
      observer.disconnect();
    }, {rootMargin:"700px"});
    observer.observe(section.current);
    return () => observer.disconnect();
  },[start,size]);

  function move(step: number) {
    const next = start + step * size;
    if (next < 0 || next >= certificates.length) return;
    setIndex(next);
    if (section.current.getBoundingClientRect().top < 0) {
      section.current.scrollIntoView({ block: "start" });
    }
  }

  return (
    <section ref={section} className="training" aria-label="Professional training">
      <header>
        <h3>Professional Training</h3>
        <span>{certificates.length} certificates</span>
      </header>
      <div className="cert-grid"
        onTouchStart={event => {
          const point = event.touches[0];
          touch.current = event.touches.length === 1 ? [point.clientX, point.clientY] : null;
        }}
        onTouchEnd={event => {
          if (!touch.current) return;
          const point = event.changedTouches[0];
          const dx = point.clientX - touch.current[0];
          const dy = point.clientY - touch.current[1];
          touch.current = null;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 2) move(dx < 0 ? 1 : -1);
        }}
      >
        {certificates.slice(start, start + size).map(([id, title, issuer, date]) => (
          <button key={id} className="certificate" onClick={() => setActive({id, title})}>
            <img loading="lazy" src={`/certificates/${id}.webp`} alt="" />
            <Expand aria-hidden="true"/>
            <strong>{title}</strong>
            <span>{issuer}{date && " · " + date}</span>
          </button>
        ))}
      </div>
      <div className="cert-controls">
        <button aria-label="Previous certificates" disabled={start === 0} onClick={() => move(-1)}><ChevronLeft/></button>
        <span className="sr-only" aria-live="polite">Certificates {start + 1} to {start + size} of {certificates.length}</span>
        <button aria-label="Next certificates" disabled={start + size >= certificates.length} onClick={() => move(1)}><ChevronRight/></button>
      </div>
      {active && <CertificateViewer {...active} move={step=>{
        const current = certificates.findIndex(([id])=>id===active.id);
        const next = (current + step + certificates.length) % certificates.length;
        const [id,title] = certificates[next];
        setActive({id,title});
        setIndex(next);
      }} close={() => setActive(null)} />}
    </section>
  );
}
