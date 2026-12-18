import {useRef} from "react"
import {Phone, Mail, Calendar, MessageCircle, X, Smartphone, Workflow, Layers, Wrench, ArrowUpRight} from "lucide-react"
import "./plus.css"

export const wa="https://wa.me/8801521759545"
export const call=wa+"?text="+encodeURIComponent("Hi Faiaz, can we schedule a free 15-minute call about my project?")
export function Hire({label="Hire me"}){
 const ref=useRef<HTMLDialogElement>(null)
 return <><button className="hire" onClick={()=>ref.current?.showModal()}>{label} ↗</button>
 <dialog className="connect" ref={ref} aria-label="Contact Faiaz">
 <button aria-label="Close" onClick={()=>ref.current?.close()}><X/></button>
 <strong>Let’s talk</strong>
 <a href={wa}><MessageCircle/>WhatsApp</a>
 <a href="mailto:faiazzhasan@gmail.com"><Mail/>faiazzhasan@gmail.com</a>
 <a href="tel:+8801521759545"><Phone/>+880 1521-759545</a>
 <a href={call}><Calendar/>Free 15-min call via WhatsApp</a>
 </dialog></>
}
export function Proof(){
 return <div className="proof wrap">{["Years with Flutter","Mobile apps developed","International clients","Apps on stores"].map((x,i)=><div key={x}><b>{["3+","20+","8","2"][i]}</b>{x}</div>)}</div>
}
export function Current(){
 return <div className="job"><div className="employer"><a href="https://www.setuops.xyz/"><img width="46" src="/setu.png" alt=""/>SetuOps <ArrowUpRight/></a>
 <strong>Jan 2026 – Present</strong><p>Remote · Active since Sep 2026</p></div>
 <div className="position"><h3>Co-founder & COO</h3><div className="job-meta">Flutter Developer · Product & operations</div>
 <p>I lead operations, plan releases with the team and work with clients to decide what to build next. On SetuChat, I coordinate web development and build the Flutter mobile app.</p>
 <a className="chat" href="https://setuchat.tech/"><div><img width="44" src="/chat.png" alt=""/><b>SetuChat ↗</b>Mobile app in development<br/><small>Concept preview</small></div>
 <div className="device"><b>SetuChat</b><span>Any updates?</span><span>New build is ready!</span><span>Thanks, testing now.</span></div></a>
 <p>Flutter · Dart · Firebase · WebSocket · REST APIs · GetX · Riverpod · AI integration</p></div></div>
}
const reviews=[
 ["Abadi Shai","Voyage AI","Great experience working with him on Voyage AI. The live AI chat, Maps routing, and PayPal setup all came out just how I wanted, and it was ready for the Play Store on time."],
 ["Dr Sunil Dhand","Ojais Food Scanner","Smooth experience on Ojais Food Scanner. The AI food scanning works cleanly, and I really appreciated him matching my USA timezone to keep updates on schedule."],
 ["Syed Naseeruddin Ghori","Proppin","Glad I worked with him on Proppin. He built a clean, easy-to-use real estate app, and the whole deployment went smoothly on both the Play Store and App Store."],
 ["Jaysea","Jaysea AI","Solid work on my personal mega project, Jaysea AI. He built the chat assistant smoothly and handled feedback well. A couple of minor tweaks took some back and forth, but the final result turned out great."]
]
export function More(){
 return <div className="more"><h2>What I do</h2>
 <div className="offers">{[
 ["Mobile apps","Flutter for iOS and Android, MVPs and Figma-to-Flutter builds."],
 ["AI & automation","AI integrations, chatbots and automated workflows with n8n."],
 ["Web & backend","Web development, Firebase and REST API integration."],
 ["Release & support","Store deployment, bug fixes, performance tuning and monthly maintenance."]
 ].map(([name,body],i)=>{const Icon=[Smartphone,Workflow,Layers,Wrench][i];return <article key={name}><Icon/><b>{name}</b>{body}</article>})}</div>
 <div className="process"><h3>How we’ll work together</h3><ol>{["Discovery|Goals and requirements","Planning|Scope, budget, timeline and stack","Development|Working builds and regular updates","Testing|Bug fixes and optimization","Launch & support|Deployment and maintenance"].map((x,i)=><li key={x}><em>0{i+1}</em><b>{x.split('|')[0]}</b>{x.split('|')[1]}</li>)}</ol>
 <div><span><b>Custom pricing</b>Fixed project · Hourly · Monthly retainer · Monthly maintenance · Dedicated developer</span><Hire label="Request a quote"/></div></div>
 <h2>Client reviews</h2><div className="reviews">{reviews.map(([name,app,quote],i)=><figure key={name}><figcaption><img src={'/client'+i+'.webp'} width="54" height="54" alt="" loading="lazy"/><div><b>{name}</b>{app}</div><strong>★ {i<2?'5':'4.5'}/5</strong></figcaption><blockquote>“{quote}”</blockquote></figure>)}</div></div>
}
