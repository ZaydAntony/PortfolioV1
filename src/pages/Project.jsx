import Cut from '../components/Cut.jsx'
import Corner from '../components/Corner.jsx'
import Doodle from '../components/Doodle.jsx'
import Art from '../components/Art.jsx'
import Carousel from '../components/Carousel.jsx'
import ProjectLinks from '../components/ProjectLinks.jsx'
import Cards from '../components/Cards.jsx'
import projects from '../data.json'

export default function Project({ slug }) {
  const p = projects.find((x) => x.slug === slug)

  if (!p) return null

  return (
    <div className="page on" id="project">
      <header className="split phead pdhead">
        <Cut />
        <Corner pos="tl" cx={0} cy={0} palette="a" style={{ width: 'clamp(120px,18vw,200px)' }} />
        <div className="wrap pdgrid">
          <div className="pdtxt">
            <a className="back" href="/projects">← All projects</a>
            <span className="hand">{p.subtitle}</span>
            <h1>{p.title}</h1>
            <p>{p.description}</p>
            <ProjectLinks project={p} className="plinks big" />
            <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
          </div>
          <div className="pdcar">
            <Carousel images={p.images} alt={p.title} interval={3400} arrows fallback={<Art name={p.art} />} />
          </div>
        </div>
      </header>

      {p.highlights.length > 0 && (
        <section style={{ paddingTop: 40 }}>
          <Doodle id="d-code" style={{ top: '6%', right: '4%', transform: 'rotate(8deg)' }} />
          <div className="wrap">
            <h2>What it does</h2><div className="rule"></div>
            <div className="facts pdfacts">
              {p.highlights.map((h) => (
                <div className="fact" key={h}><b>{h}</b></div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section style={{ paddingTop: 30 }}>
        <div className="wrap">
          <h2>More projects</h2><div className="rule"></div>
          <Cards exclude={slug} limit={3} />
        </div>
      </section>
    </div>
  )
}
