import "./globals.css";

export const metadata = {
  title: "solsite — websites with sunshine",
  description:
    "solsite — websites with sunshine. Fast, friendly websites, apps and digital services for small businesses, startups, creators, clinics, shops and institutes in Vapi and across India.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
