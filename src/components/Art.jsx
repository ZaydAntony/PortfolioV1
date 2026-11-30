const beat = (x, y) => ({ animation: 'beat var(--beat) infinite', transformOrigin: `${x}px ${y}px` })

// Small card illustrations, picked by the "art" key in data.json
const ART = {
  pos: (
    <>
      <rect x="14" y="8" width="62" height="44" rx="6" fill="none" stroke="#4a3a8c" strokeWidth="2" />
      <path d="M24 20h30M24 30h40M24 40h22" stroke="#2a2238" strokeWidth="3" strokeLinecap="round" opacity=".6" />
      <rect x="84" y="8" width="24" height="44" rx="6" fill="#7b64c8" style={beat(96, 30)} />
    </>
  ),
  pay: (
    <>
      <rect x="16" y="10" width="88" height="40" rx="8" fill="none" stroke="#4a3a8c" strokeWidth="2" />
      <path d="M16 22h88" stroke="#4a3a8c" strokeWidth="2" />
      <circle cx="34" cy="38" r="5" fill="#2a2238" style={beat(34, 38)} />
      <path d="M50 38h40" stroke="#2a2238" strokeWidth="3" strokeLinecap="round" opacity=".6" />
    </>
  ),
  shield: (
    <>
      <path d="M60 5l30 11v16c0 11-13 19-30 23C43 51 30 43 30 32V16z" fill="none" stroke="#4a3a8c" strokeWidth="2" />
      <path d="M47 29l9 9 17-18" fill="none" stroke="#2a2238" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" style={beat(60, 30)} />
    </>
  ),
  ticket: (
    <>
      <path d="M16 8h88a4 4 0 0 1 4 4v10a8 8 0 0 0 0 16v10a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V38a8 8 0 0 0 0-16V12a4 4 0 0 1 4-4z" fill="none" stroke="#4a3a8c" strokeWidth="2" />
      <path d="M82 14v32" stroke="#4a3a8c" strokeWidth="2" strokeDasharray="3 3" />
      <path d="M24 22h40M24 32h26" stroke="#2a2238" strokeWidth="3" strokeLinecap="round" opacity=".6" />
      <circle cx="95" cy="30" r="5" fill="#7b64c8" style={beat(95, 30)} />
    </>
  ),
  // fallback for new projects with no "art" key
  default: (
    <>
      <rect x="30" y="10" width="60" height="40" rx="8" fill="none" stroke="#4a3a8c" strokeWidth="2" />
      <circle cx="60" cy="30" r="8" fill="#7b64c8" style={beat(60, 30)} />
    </>
  ),
}

export default function Art({ name }) {
  return (
    <svg width="120" height="60" viewBox="0 0 120 60" aria-hidden="true">
      {ART[name] ?? ART.default}
    </svg>
  )
}
