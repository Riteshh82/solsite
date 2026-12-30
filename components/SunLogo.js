export default function SunLogo({ size = 38, rayColor = "#7C3AED", className }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <g stroke={rayColor} strokeWidth="3.4" strokeLinecap="round">
        <path d="M24 3v6M24 39v6M3 24h6M39 24h6M9 9l4.2 4.2M34.8 34.8L39 39M39 9l-4.2 4.2M13.2 34.8L9 39" />
      </g>
      <circle cx="24" cy="24" r="11.5" fill="#FFC53D" />
      <circle cx="20.4" cy="22.6" r="1.7" fill="#111827" />
      <circle cx="27.6" cy="22.6" r="1.7" fill="#111827" />
      <path d="M19.6 27.2c1.4 1.8 3 2.6 4.4 2.6s3-.8 4.4-2.6" fill="none" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
