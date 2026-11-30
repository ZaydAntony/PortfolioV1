import { useRef } from 'react'
import Art from './Art.jsx'
import Carousel from './Carousel.jsx'
import ProjectLinks from './ProjectLinks.jsx'

// The whole card is clickable through one real link (the title) stretched over the
// card with CSS, so there are no links nested inside links. The screenshot controls
// and the Live/Code links sit above that overlay.
export default function Card({ project, index }) {
  const ref = useRef(null)
  const { slug, title, subtitle, description, tags = [], images, art } = project

  const onPointerMove = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', e.clientX - r.left + 'px')
    el.style.setProperty('--my', e.clientY - r.top + 'px')
  }

  return (
    <article ref={ref} className="card" onPointerMove={onPointerMove}>
      <span className="num">{String(index + 1).padStart(2, '0')}</span>
      <Carousel
        images={images}
        alt={title}
        interval={3600 + (index % 4) * 600}
        fallback={<Art name={art} />}
      />
      <h3 className="ctitle">
        <a className="stretch" href={`/project/${slug}`}>{title}</a>
      </h3>
      <div className="sub">{subtitle}</div>
      <p>{description}</p>
      <ProjectLinks project={project} />
      <div className="tags">{tags.map((t) => <span key={t}>{t}</span>)}</div>
    </article>
  )
}
