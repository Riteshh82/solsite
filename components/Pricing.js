export default function Pricing() {
  return (
    <section id="pricing">
      <div className="wrap">
        <div className="center">
          <span className="eyebrow">Pricing</span>
          <h2>Honest packages,            <br />quoted before we start.</h2>
          <p className="lead">Every business is different, so final pricing is a fixed written quote after a short chat — no surprises later. Pick the shape that fits you.</p>
        </div>

        <div className="grid3">
          <article className="price-card">            <h3>Starter</h3>            <p className="for">A clean one-page presence for a new or small business.</p>
            <p className="from">Starting price to be added              <small>Confirmed in your written quote</small></p>
            <ul><li>One-page website</li>              <li>Services &amp; contact section</li>              <li>Call &amp; WhatsApp buttons</li>              <li>Google Maps &amp; timings</li>              <li>Mobile-first, fast loading</li></ul>
            <a className="btn ghost" href="https://instagram.com/solsite.in" target="_blank" rel="noopener">Ask for a quote</a>          </article>

          <article className="price-card featured">            <span className="badge" style={{background: "var(--lav)", color: "var(--violet)"}}>Most popular</span>            <h3>Growth</h3>            <p className="for">The full website for growing businesses, clinics, stores and institutes.</p>
            <p className="from">Starting price to be added              <small>Confirmed in your written quote</small></p>
            <ul><li>Up to 6 pages (services, about, gallery…)</li>              <li>Enquiry / booking form</li>              <li>Reviews &amp; testimonials section</li>              <li>Domain + hosting setup</li>              <li>Basic Google presence setup</li></ul>
            <a className="btn" href="https://instagram.com/solsite.in" target="_blank" rel="noopener">Ask for a quote</a>          </article>

          <article className="price-card">            <h3>Care Plan</h3>            <p className="for">Ongoing hosting, security and updates after your site is live.</p>
            <p className="from">Monthly price to be added              <small>Cancel anytime, no lock-in</small></p>
            <ul><li>Hosting &amp; SSL managed</li>              <li>Monthly content updates</li>              <li>Backups &amp; security checks</li>              <li>Offer / campaign pages</li>              <li>Support within one business day</li></ul>
            <a className="btn ghost" href="https://instagram.com/solsite.in" target="_blank" rel="noopener">Ask for a quote</a>          </article>

        </div>

        <div className="price-notes">
          <div className="info-card">            <h4>What affects the price?</h4>
            <ul><li>Number of pages and amount of content</li>              <li>Online payments, booking or login features</li>              <li>Custom design vs. adapting a proven layout</li>              <li>Content writing or photo help, if you need it</li>              <li>Third-party costs (domain, gateway fees) — paid by you directly, shown upfront</li></ul>          </div>

          <div className="info-card">            <h4>How payment works</h4>
            <ul><li>Written quote first — no work, no payment</li>              <li>Small advance to reserve your slot</li>              <li>Next part only after you approve the design</li>              <li>Balance at launch, after you've seen the live site</li>              <li>Exact split is stated in your quote</li></ul>          </div>

        </div>

      </div>

    </section>
  );
}
