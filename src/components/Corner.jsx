import { useMemo } from 'react'

const PALETTES = {
  a: ['#6a52c0', '#f2eadb', '#2a2238', '#e5dcfa', '#8f7bd6'],
  b: ['#7b64c8', '#cbbcf2', '#2a2238', '#d2bf98', '#5a45a8'],
}

function ringPath(cx, cy, i) {
  const r = 48 + i * 44
  let d = ''
  for (let k = 0; k <= 180; k++) {
    const a = (k / 180) * 6.2832
    const rr = r + 8 * Math.sin(a * 12 + i * 1.3)
    d += (k ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1)
  }
  return d + 'Z'
}

// Wavy concentric rings drawn from a corner. cx/cy are 0 or 1 (which corner).
export default function Corner({ pos, cx, cy, palette = 'a', style }) {
  const paths = useMemo(
    () => PALETTES[palette].map((stroke, i) => ({ stroke, d: ringPath(cx * 300, cy * 300, i) })),
    [cx, cy, palette]
  )
  return (
    <svg className={`corner ${pos}`} viewBox="0 0 300 300" aria-hidden="true" style={style}>
      {paths.map((p, i) => (
        <path key={i} d={p.d} stroke={p.stroke} style={{ animationDelay: `${i * 0.3}s` }} />
      ))}
    </svg>
  )
}
