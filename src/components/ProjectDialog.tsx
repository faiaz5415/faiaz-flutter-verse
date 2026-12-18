import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export const paths=["proppin","ojais","voyage-ai","stemrn","jaysea-ai","kind-pack"].map(x=>"/projects/"+x);
export const details = [
  ["Manage property and tenant records from one mobile workspace.", "Flutter · Firebase Auth · Provider · Dio"],
  ["Scan food to identify ingredients and view a nutrition estimate.", "Flutter · RxDart · GetX · RevenueCat"],
  ["I built the streaming chat, mapped multi-stop trips and integrated PayPal checkout.", "Flutter · Google Maps · SSE · Firebase"],
  ["Nursing students can follow lessons and access subscription content.", "Flutter · Stripe · Firebase Auth"],
  ["People can set an identity and boundaries to shape the tone of a conversation.", "Flutter · GetX · Dio · RxDart"],
  ["This platform combines enterprise roles and commerce.", "Flutter · Firebase Auth · RxDart"]
];

type Props = { work: string[][]; initial: number; close: () => void };

export default function ProjectDialog({work, initial, close}: Props) {
  const [index,setIndex] = useState(initial);
  const [zoom,setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [name,image] = work[index];
  const [description,stack] = details[index];
  useEffect(() => {
    const el = dialog.current;
    el.showModal();
    return () => el.close();
  },[]);
  function move(step:number) {
    setZoom(false);
    setIndex((index+step+work.length)%work.length);
  }
  return <dialog className="showcase" ref={dialog} onCancel={close} aria-label={name}
    onKeyDown={event=>{
      if(event.key==="ArrowRight") move(1);
      if(event.key==="ArrowLeft") move(-1);
    }}>
    <div className="viewer-bar">
      <button aria-label="Previous project" onClick={()=>move(-1)}><ChevronLeft/></button>
      <strong>{index+1} / {work.length}</strong>
      <button aria-label="Next project" onClick={()=>move(1)}><ChevronRight/></button>
      <button aria-label="Toggle zoom" onClick={()=>setZoom(!zoom)}><Expand/></button>
      <button aria-label="Close project" onClick={close}><X/></button>
    </div>
    <div className="project-body">
      <div className="viewer-image" key={image}><img className={zoom?"zoomed":""} src={image} alt={name}/></div>
      <div><h3>{name}</h3><p>{description}</p><p>{stack}</p>
      <a href={paths[index]}>Read case study →</a></div>
    </div>
  </dialog>;
}
