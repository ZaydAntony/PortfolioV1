import Cut from '../components/Cut.jsx'
import Corner from '../components/Corner.jsx'
import Doodle from '../components/Doodle.jsx'
import Moonwalk from '../components/Moonwalk.jsx'
import Cards from '../components/Cards.jsx'

const STACK = ['Python', 'Django', 'DRF', 'SQL', 'React', 'Vite', 'Git']

export default function About() {
  return (
    <div className="page on" id="about">
      <header className="split hero">
        <Cut />
        <Corner pos="tl" cx={0} cy={0} palette="a" />
        <Doodle id="d-code" style={{ top: '60%', left: '4%', transform: 'rotate(-10deg)' }} />
        <Doodle id="d-brace" className="l" style={{ top: '86%', left: '40%', transform: 'rotate(8deg)', width: 54, height: 54 }} />
        <div className="wrap in" style={{ padding: 0 }}>
          <div className="txt">
            <span className="hand">hello, world</span>
            <h1>Hi, I’m Zayd. I take tangled problems and make them <em>delightfully simple.</em></h1>
            <p>Freelance backend developer in Nairobi. I build APIs, payment systems and business tools, with clean, secure and easy to use interfaces. Venturing into cybersecurity, so what I ship gets safer along the way.</p>
            <div className="btns">
              <a className="btn pri" href="/contact">Say hi</a>
              <a className="btn sec" href="/projects">View projects</a>
            </div>
            <div style={{ marginTop: 16 }}>
              <span className="badge">● Open to freelance projects</span>
            </div>
          </div>
          <div className="float" aria-hidden="true">
            <svg viewBox="0 0 400 400">
              <circle className="ringc" cx="200" cy="200" r="120" />
              <circle className="ringc r2" cx="200" cy="200" r="120" />
              <circle className="beat" cx="200" cy="200" r="118" fill="#e5dcfa" />
              <rect x="96" y="132" width="208" height="136" rx="14" fill="#2a2238" />
              <circle cx="116" cy="152" r="4" fill="#cbbcf2" />
              <circle cx="131" cy="152" r="4" fill="#f2eadb" opacity=".7" />
              <circle cx="146" cy="152" r="4" fill="#7b64c8" />
              <g strokeWidth="5" strokeLinecap="round">
                <path d="M116 182h56" stroke="#cbbcf2" />
                <path d="M182 182h60" stroke="#f2eadb" opacity=".8" />
                <path d="M132 204h82" stroke="#f2eadb" opacity=".8" />
                <path d="M224 204h30" stroke="#a592e6" />
                <path d="M116 226h40" stroke="#a592e6" />
                <path d="M166 226h72" stroke="#cbbcf2" />
              </g>
            </svg>
          </div>
        </div>
        <Moonwalk />
        <ul className="stack" aria-label="Tech stack">
          {STACK.map((s, i) => <li key={s} style={{ '--i': i }}>{s}</li>)}
        </ul>
      </header>

      <section>
        <Doodle id="d-db" className="l" style={{ top: '8%', right: '4%', transform: 'rotate(9deg)' }} />
        <div className="wrap">
          <h2>About me</h2><div className="rule"></div>
          <div className="aboutgrid">
            <div>
              <p>Python, Django and Django REST Framework are my happy place, with React and Vite on call whenever a project needs a face.</p>
              <p>My superpower is spotting the noise and quietly deleting it, whether that’s a clunky payment flow, a confusing API or a lesson that needs a better example. I have tutoring experience which keeps me explaining things clearly.</p>
            </div>
            <div className="facts">
              <div className="fact"><b>Simple by design</b><span>Fewer steps, less jargon, more “oh, that was easy.”</span></div>
              <div className="fact"><b>Backend first</b><span>APIs, data models and the plumbing behind them, built to be boring in the best way.</span></div>
              <div className="fact"><b>Teacher at heart</b><span>Tutoring experience and python coding Instructor.</span></div>
              <div className="fact"><b>Security-minded</b><span>Studying cybersecurity and putting it to work in my own apps as I learn.</span></div>
            </div>
          </div>
        </div>
      </section>

      <section id="recent" style={{ paddingTop: 30 }}>
        <Doodle id="d-git" className="l" style={{ top: '6%', left: '2%', transform: 'rotate(-8deg)' }} />
        <div className="wrap">
          <h2>Recent projects</h2><div className="rule"></div>
          <Cards featured limit={3} />
          <p className="more-link"><a className="go" href="/projects">See all projects →</a></p>
        </div>
      </section>
    </div>
  )
}
