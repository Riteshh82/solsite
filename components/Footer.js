"use client";

function openServiceTab(panelId) {
  window.dispatchEvent(new CustomEvent("solsite:open-tab", { detail: panelId }));
}

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <a className="logo" href="#top"><svg width="32" height="32" viewBox="0 0 48 48" aria-hidden="true"><g stroke="#7C3AED" strokeWidth="3.4" strokeLinecap="round"><path d="M24 3v6M24 39v6M3 24h6M39 24h6M9 9l4.2 4.2M34.8 34.8L39 39M39 9l-4.2 4.2M13.2 34.8L9 39" /></g>                <circle cx="24" cy="24" r="11.5" fill="#FFC53D" />                <circle cx="20.4" cy="22.6" r="1.7" fill="#111827" />                <circle cx="27.6" cy="22.6" r="1.7" fill="#111827" />                <path d="M19.6 27.2c1.4 1.8 3 2.6 4.4 2.6s3-.8 4.4-2.6" fill="none" stroke="#111827" strokeWidth="2" strokeLinecap="round" /></svg>              <span>solsite                <span className="dot">.</span></span></a>
            <p>Websites with sunshine — fast, friendly websites and digital services for small businesses of every kind, from Vapi to all of India.</p>
          </div>

          <nav aria-label="Services">
            <a href="#services" onClick={() => openServiceTab("panel-web")}>Web Development</a>
            <a href="#services" onClick={() => openServiceTab("panel-app")}>App Development</a>
            <a href="#services" onClick={() => openServiceTab("panel-ai")}>AI &amp; Automation</a>
            <a href="#services" onClick={() => openServiceTab("panel-design")}>UI/UX Design</a>
            <a href="#services" onClick={() => openServiceTab("panel-ecom")}>E-commerce</a>
            <a href="#services" onClick={() => openServiceTab("panel-care")}>Care &amp; Hosting</a>
          </nav>

          <nav aria-label="Company"><a href="#work">Sample work</a>            <a href="#trust">Why solsite</a>            <a href="#process">Process</a>            <a href="#pricing">Pricing</a>            <a href="#faq">FAQ</a></nav>
          <nav aria-label="Contact">
            <a href="https://instagram.com/solsite.in" target="_blank" rel="noopener">Instagram · @solsite.in</a>
            <span>WhatsApp · coming soon</span>
            <span>Email · coming soon</span>
            <span>Vapi, Gujarat · India</span>
          </nav>

        </div>

        <div className="copy"><span>© 2026 solsite. Made with sunshine in Vapi, Gujarat.</span>          <span>Fast even on weak internet ☀</span></div>
      </div>

    </footer>
  );
}
