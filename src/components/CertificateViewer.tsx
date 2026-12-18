import { useEffect, useRef, useState } from "react";
import { X, ZoomIn, ZoomOut } from "lucide-react";

type Props = { id: string; title: string; close: () => void };

export default function CertificateViewer({ id, title, close }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog className="cert-viewer" ref={dialog} aria-label={title} onCancel={close}>
      <div className="viewer-bar">
        <strong>{title}</strong>
        <button aria-label={zoom ? "Zoom out" : "Zoom in"} onClick={() => setZoom(!zoom)}>
          {zoom ? <ZoomOut/> : <ZoomIn/>}
        </button>
        <button aria-label="Close certificate" onClick={close}><X/></button>
      </div>
      <div className="viewer-image">
        <img className={zoom ? "zoomed" : ""} alt={title} src={`/certificates/${id}.png`}/>
      </div>
    </dialog>
  );
}
