import { useEffect, useRef, useState } from 'react'

const asset = (p) => import.meta.env.BASE_URL + p.replace(/^\//, '')
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Looping screenshot carousel. Pauses on hover and while off-screen.
// Renders `fallback` when there are no images yet.
export default function Carousel({ images = [], alt, interval = 3800, arrows = false, fallback = null }) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(true)
  const ref = useRef(null)
  const n = images.length

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  // setTimeout chained on `i`, so clicking a dot or arrow restarts the timer
  useEffect(() => {
    if (n < 2 || paused || !visible || reduceMotion()) return
    const t = setTimeout(() => setI((x) => (x + 1) % n), interval)
    return () => clearTimeout(t)
  }, [i, n, paused, visible, interval])

  const go = (e, k) => setI((k + n) % n)

  return (
    <div
      className="media"
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {n === 0 && <div className="noimg">{fallback}</div>}
      {images.map((src, k) => (
        <img
          key={src}
          src={asset(src)}
          alt={k === i ? `${alt} screenshot ${k + 1} of ${n}` : ''}
          className={k === i ? 'on' : ''}
          loading={k === 0 ? 'eager' : 'lazy'}
          draggable={false}
        />
      ))}
      {arrows && n > 1 && (
        <>
          <button className="car-btn prev" aria-label="Previous screenshot" onClick={(e) => go(e, i - 1)}>‹</button>
          <button className="car-btn next" aria-label="Next screenshot" onClick={(e) => go(e, i + 1)}>›</button>
        </>
      )}
      {n > 1 && (
        <div className="dots">
          {images.map((_, k) => (
            <button key={k} className={k === i ? 'on' : ''} aria-label={`Show screenshot ${k + 1}`} onClick={(e) => go(e, k)} />
          ))}
        </div>
      )}
    </div>
  )
}
