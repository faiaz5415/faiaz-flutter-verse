import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";

type Props = { id: string; title: string; close: () => void; move: (step:number) => void };

export default function CertificateViewer({ id, title, close, move }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    const element = dialog.current;
    element.showModal();

  return () => element.close();
  }, []);

  useEffect(()=>setZoom(false),[id]);
  return (
    <dialog className="cert-viewer" ref={dialog} aria-label={title} onCancel={close}>
      <div className="viewer-bar">
        <strong>{title}</strong>
        <button aria-label="Previous certificate" onClick={()=>move(-1)}><ChevronLeft/></button>
        <button aria-label="Next certificate" onClick={()=>move(1)}><ChevronRight/></button>
        <button aria-label={zoom ? "Zoom out" : "Zoom in"} onClick={() => setZoom(!zoom)}>
          {zoom ? <ZoomOut/> : <ZoomIn/>}
        </button>
        <button aria-label="Close certificate" onClick={close}><X/></button>
      </div>
      <div className="viewer-image" key={id}>
        <img className={zoom ? "zoomed" : ""} alt={title} src={`/certificates/${id}.png`}/>
      </div>
    </dialog>
  );
}
