export default function Contact() {
  return (
    <section id="contact" style={{paddingTop: "8px"}}>
      <div className="wrap">
        <div className="center">
          <span className="eyebrow">Contact</span>
          <h2>Talk to a real person.</h2>
          <p className="lead">Message us with two lines about your business. We usually reply within one business day with ideas and next steps — no pressure, no jargon.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-card"><h3>Instagram</h3>            <p>Fastest way to reach us right now.              <br />              <a href="https://instagram.com/solsite.in" target="_blank" rel="noopener">@solsite.in</a></p></div>
          <div className="contact-card"><h3>WhatsApp</h3>            <p>WhatsApp number to be added.              <br />              <span className="placeholder-tag">Coming soon</span></p></div>
          <div className="contact-card"><h3>Email</h3>            <p>Business email to be added.              <br />              <span className="placeholder-tag">Coming soon</span></p></div>
          <div className="contact-card"><h3>Location</h3>            <p>Based in Vapi, Gujarat.              <br />Working online with clients across India.</p></div>
        </div>

      </div>

    </section>
  );
}
