import {work} from "@/components/Portfolio"
import {paths,details} from "@/components/ProjectDialog"
import {Hire} from "@/components/Plus"
import Contact from "@/components/Contact"
import NotFound from "./NotFound"

const stories=[
 ["Keeping property and tenant information together","I built the Flutter interface for property and tenant records and helped deploy the app to both stores."],
 ["Turning a photo into a useful estimate","I connected AI food recognition to the nutrition view so people can review the result of a scan."],
 ["Following a trip across chat and maps","I connected streaming answers to a travel workflow with multi-stop maps and credit-based payments."],
 ["Making study progress easy to follow","I worked on the mobile learning experience, bringing study notes, videos, flashcards and performance summaries into the student dashboard."],
 ["Giving people control over chat","I built the assistant interface around custom identities and conversation boundaries, refining the interaction through client feedback."],
 ["Supporting different enterprise roles","I’m working on Flutter screens for commerce and role-based operations within one app."]
]
export default function Study(){
 const i=paths.indexOf(location.pathname.replace(/\/$/,""))
 if(i<0)return <NotFound/>
 const [name,image]=work[i]
 return <div className="folio"><header className="mast wrap"><a className="wordmark" href="/">Faiaz<span>.</span></a><nav><a href="/#portfolio">← Work</a><a href="#contact">Contact</a><a href={"/#home"}>Home</a></nav></header>
 <main className="wrap study"><div><div className="available">Selected work / 0{i+1}</div><h1>{name}</h1><p>{details[i][0]}</p><strong>{details[i][1]}</strong>
 <h2>{stories[i][0]}</h2><p>{stories[i][1]}</p>
 {i===2&&<div><h3>Streaming travel chat</h3><p>I integrated the app’s APIs and built its chat module. A Dio client reads server-sent events and updates the conversation as each part of an answer arrives.</p>
      <h3>Multi-stop routes</h3><p>I decoded route polylines, drew numbered map markers and fitted the camera to the full route so travellers could see their stops together.</p>
      <h3>Accounts and payments</h3><p>I integrated Google sign-in through Firebase and connected PayPal checkout to the app’s credit balance. I also worked on weather updates, packing lists and the document viewer.</p>
      <div className="links"><a href="https://drive.google.com/drive/folders/1eCkLLgfqI6KpT4X2Hg-VFkDnojKUk2x8?usp=sharing">Project materials ↗</a></div>
    </div>}
 {i===0&&<div className="links"><a href="https://play.google.com/store/apps/details?id=com.proppin.app">Google Play ↗</a><a href="https://apps.apple.com/us/app/proppin/id6801822650">App Store ↗</a></div>}
 {i===2&&<a href="https://play.google.com/store/apps/details?id=com.voyageApp&hl=en">Google Play ↗</a>}
 <br/><Hire label="Discuss a similar project"/></div>
 <a href={image}><img src={image} alt={name+" full app screenshot"}/></a></main><Contact/></div>
}
