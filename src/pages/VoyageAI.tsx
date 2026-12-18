import screenshot from "@/assets/thumbs/voyage-480.webp";

export default function VoyageAI() {
  return <main className="folio"><div className="wrap section">
    <div className="links"><a href="/#portfolio">← Selected work</a></div>
    <article className="feature">
      <div className="project-copy"><p className="role">Client project · Android</p><h1 className="case-title">Voyage AI</h1>
        <p>A Flutter travel companion for planning trips, exploring multi-stop routes and asking questions along the way.</p>
        <div className="links"><a href="https://play.google.com/store/apps/details?id=com.voyageApp&hl=en">Get it on Google Play ↗</a></div>
      </div><div className="preview"><img src={screenshot} alt="Voyage AI mobile interface" /></div>
    </article>
    <section className="section"><h2>My contribution</h2>
      <h3>Streaming travel chat</h3><p>I integrated the app’s APIs and built its chat module. A Dio client reads server-sent events and updates the conversation as each part of an answer arrives.</p>
      <h3>Multi-stop routes</h3><p>I decoded route polylines, drew numbered map markers and fitted the camera to the full route so travellers could see their stops together.</p>
      <h3>Accounts and payments</h3><p>I integrated Google sign-in through Firebase and connected PayPal checkout to the app’s credit balance. I also worked on weather updates, packing lists and the document viewer.</p>
      <div className="links"><a href="https://drive.google.com/drive/folders/1eCkLLgfqI6KpT4X2Hg-VFkDnojKUk2x8?usp=sharing">Project materials ↗</a></div>
    </section>
  </div></main>;
}

