import { useLayoutEffect, useEffect, useRef } from 'react'

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

const SELECTOR =
  'section h2,section .rule,.aboutgrid p,.fact,.clink,#cf,.card,.more-link,.phead .in>*'

// Scroll-reveal: tags elements with .rv, adds .shown when they enter the viewport.
// Re-runs on every route change because each page remounts. On the very first load
// the pre-rendered content is already visible, so what's on screen is left alone
// (no flash); only content below the fold animates in.
export default function useReveal(key) {
  const first = useRef(true)
  useIsoLayoutEffect(() => {
    const initial = first.current
    first.current = false
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('shown')
            io.unobserve(en.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -5% 0px' }
    )
    document.querySelectorAll(SELECTOR).forEach((el) => {
      if (initial && el.getBoundingClientRect().top < innerHeight) return
      el.classList.add('rv')
      const i = Math.min([].indexOf.call(el.parentNode.children, el), 6)
      el.style.setProperty('--i', i)
      io.observe(el)
    })
    return () => io.disconnect()
  }, [key])
}
