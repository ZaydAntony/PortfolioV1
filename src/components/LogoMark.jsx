// The "z" with a heartbeat blip. Same artwork as /favicon.svg.
export default function LogoMark() {
  return (
    <svg className="logomark" viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#7b64c8" />
      <path d="M17 18H45L17 44H27L31.5 35L36 52L40 44H47" fill="none" stroke="#f2eadb" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle className="ldot" cx="49" cy="12" r="4" fill="#2a2238" />
      <circle cx="56" cy="19" r="1.8" fill="#cbbcf2" />
    </svg>
  )
}
