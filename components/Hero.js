export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <h1>
          Your business,
          <br />
          <span className="pill">☀ shops · clinics · startups · creators</span>{" "}
          <span className="grad">shining</span>
          <br />
          online.
        </h1>

        <p>solsite builds fast, friendly websites and digital services for small businesses of every kind — pages that           <em>load in a blink, even on weak internet</em>, and turn visitors into enquiries, bookings and sales.</p>
        <div className="hero-cta">
          <a className="btn" href="https://instagram.com/solsite.in" target="_blank" rel="noopener">DM “SITE” on Instagram <span className="arrow" aria-hidden="true">→</span></a>
          <a className="btn ghost" href="#services">Explore services</a>
        </div>

        <p className="hero-note">Based in Vapi, working online across India · Written quote before we start · You own your domain &amp; content</p>
        <div className="industries" aria-label="Who solsite works with"><span>Shops &amp; stores</span>          <span>Clinics &amp; salons</span>          <span>Startups</span>          <span>Creators</span>          <span>Restaurants &amp; cafés</span>          <span>Coaching &amp; institutes</span>          <span>Consultants</span>          <span>Local services</span></div>
      </div>

    </section>
  );
}
