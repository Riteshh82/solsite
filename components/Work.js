export default function Work() {
  return (
    <section id="work">
      <div className="wrap">
        <div className="center">
          <span className="eyebrow">Sample work</span>
          <h2>See the style before            <br />you spend a rupee.</h2>
          <p className="lead">solsite is new and honest about it — no fake clients, no borrowed reviews, no invented numbers. These sample projects show the quality and style you can expect; real client work will replace them as it launches.</p>
        </div>

        <div className="grid3">
          <article className="work-card">
            <div className="browser" style={{background: "var(--sky)"}}>              <div className="bar"><i></i>                <i></i>                <i></i></div>
              <div className="mock"><span className="tag" style={{color: "var(--blue)"}}>Appointments open</span>                <h3>Care you can                  <br />book in one tap.</h3>                <div className="lines"><i></i>                  <i></i>                  <i></i></div>                <span className="chip">Book an appointment</span></div>
            </div>

            <div className="work-body">              <span className="badge" style={{background: "var(--sky)", color: "var(--blue)"}}>Sample · Clinic / salon</span>
              <h3>Clinic &amp; salon website</h3>              <p>Services, doctor/stylist profiles, timings and one-tap booking — everything a patient or customer checks before visiting.</p>
              <span className="placeholder-tag">Sample project — real client work coming soon</span>            </div>

          </article>

          <article className="work-card">
            <div className="browser" style={{background: "var(--pink)"}}>              <div className="bar"><i></i>                <i></i>                <i></i></div>
              <div className="mock"><span className="tag" style={{color: "#D6336C"}}>New collection</span>                <h3>Your shop,                  <br />open 24×7.</h3>                <div className="lines"><i></i>                  <i></i>                  <i></i></div>                <span className="chip">Shop the collection</span></div>
            </div>

            <div className="work-body">              <span className="badge" style={{background: "var(--pink)", color: "#D6336C"}}>Sample · Shop / e-commerce</span>
              <h3>Store &amp; e-commerce website</h3>              <p>Product catalogue, prices, UPI checkout and WhatsApp order alerts — built to load fast on any phone.</p>
              <span className="placeholder-tag">Sample project — live link coming soon</span>            </div>

          </article>

          <article className="work-card">
            <div className="browser" style={{background: "var(--lav)"}}>              <div className="bar"><i></i>                <i></i>                <i></i></div>
              <div className="mock"><span className="tag" style={{color: "var(--violet)"}}>Admissions open</span>                <h3>Learn. Score.                  <br />Shine brighter.</h3>                <div className="lines"><i></i>                  <i></i>                  <i></i></div>                <span className="chip">Book a free demo class</span></div>
            </div>

            <div className="work-body">              <span className="badge" style={{background: "var(--lav)", color: "var(--violet)"}}>Sample · Coaching / institute</span>
              <h3>Institute website</h3>              <p>One example among many: courses, batches, results and an enquiry form that lands straight in your WhatsApp.</p>
              <span className="placeholder-tag">Sample project — replace with real client work</span>            </div>

          </article>

        </div>

      </div>

    </section>
  );
}
