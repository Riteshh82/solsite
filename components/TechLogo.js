// Real brand logos from simple-icons (official brand SVG paths + colours),
// imported by name so only these icons are bundled. UPI is not in
// simple-icons, so it uses Google's Material Symbols "upi-pay" icon
// (Apache 2.0). Non-brand items use original violet line icons below.
import {
  siReact,
  siNextdotjs,
  siJavascript,
  siNodedotjs,
  siPwa,
  siWhatsapp,
  siShopify,
  siWoocommerce,
} from "simple-icons";

const BRANDS = {
  React: siReact,
  "Next.js": siNextdotjs,
  JavaScript: siJavascript,
  "Node.js": siNodedotjs,
  PWA: siPwa,
  WhatsApp: siWhatsapp,
  "WhatsApp Orders": siWhatsapp,
  Shopify: siShopify,
  WooCommerce: siWoocommerce,
};

// Material Symbols "upi-pay" (Apache 2.0), 24x24 grid.
const UPI_PATH =
  "M11.5 14.692h.885v-2.076h2.423q.444 0 .76-.317q.316-.316.316-.76v-1.154q0-.444-.316-.761q-.316-.316-.76-.316H11.5zm5.77 0h.884V9.308h-.885zm-4.885-2.961v-1.539h2.307q.116 0 .212.097q.096.096.096.211v.923q0 .116-.096.212t-.212.096zm-5.577 2.961h2.23q.445 0 .761-.316q.317-.316.317-.76V9.308H9.23V13.5q0 .116-.096.212t-.212.096h-2q-.115 0-.211-.096t-.096-.212V9.308H5.73v4.308q0 .444.316.76q.317.316.76.316M4.616 19q-.69 0-1.153-.462T3 17.384V6.616q0-.691.463-1.153T4.615 5h14.77q.69 0 1.152.463T21 6.616v10.769q0 .69-.463 1.153T19.385 19z";

// Original line icons for non-brand items (lucide-style, violet stroke).
const LINE_ICONS = {
  "AI Chat": (
    <>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M12 7l.9 2.1L15 10l-2.1.9L12 13l-.9-2.1L9 10l2.1-.9L12 7z" />
    </>
  ),
  Integrations: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
      <path d="M10 6.5h5a2 2 0 0 1 2 2V14M14 17.5H9a2 2 0 0 1-2-2V10" />
    </>
  ),
  Workflows: (
    <>
      <circle cx="5" cy="6" r="2.5" />
      <circle cx="19" cy="6" r="2.5" />
      <circle cx="12" cy="18" r="2.5" />
      <path d="M7.5 6h9M6.2 8.2l4 7.3M17.8 8.2l-4 7.3" />
    </>
  ),
  Typography: <path d="M4 7V5h16v2M12 5v14M9 19h6" />,
  Colour: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="8.5" cy="9.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="12.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="16" cy="10.5" r="1" fill="currentColor" stroke="none" />
      <path d="M12 21a2.5 2.5 0 0 1 0-5h2.5a4.5 4.5 0 0 0 4.5-4.5" />
    </>
  ),
  Layouts: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M9 21V9" />
    </>
  ),
  Accessibility: (
    <>
      <circle cx="12" cy="5" r="2" />
      <path d="M4 9.5c2.7.8 5.3 1.2 8 1.2s5.3-.4 8-1.2M12 10.7v4l-2.5 6M12 14.7l2.5 6" />
    </>
  ),
  SSL: (
    <>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      <circle cx="12" cy="16" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
  Backups: (
    <>
      <path d="M3 12a9 9 0 1 0 2.6-6.4L3 8" />
      <path d="M3 3v5h5M12 7v5l3.5 2" />
    </>
  ),
  Monitoring: (
    <>
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M6 12h3l2-3.5 3 6 2-2.5h2M9 21h6" />
    </>
  ),
  Updates: (
    <>
      <path d="M21 12a9 9 0 1 1-2.6-6.4L21 8" />
      <path d="M21 3v5h-5" />
    </>
  ),
};

export default function TechLogo({ name }) {
  const brand = BRANDS[name];
  if (brand) {
    return (
      <svg
        className="tech-logo"
        viewBox="0 0 24 24"
        role="img"
        aria-label={`${brand.title} logo`}
        fill={`#${brand.hex}`}
      >
        <path d={brand.path} />
      </svg>
    );
  }
  if (name === "UPI Payments") {
    return (
      <svg className="tech-logo" viewBox="0 0 24 24" role="img" aria-label="UPI logo" fill="#1E3A5F">
        <path d={UPI_PATH} />
      </svg>
    );
  }
  return (
    <svg
      className="tech-logo tech-line-icon"
      viewBox="0 0 24 24"
      role="img"
      aria-label={`${name} icon`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {LINE_ICONS[name] || <circle cx="12" cy="12" r="8" />}
    </svg>
  );
}
