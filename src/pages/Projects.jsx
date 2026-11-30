import Cut from '../components/Cut.jsx'
import Corner from '../components/Corner.jsx'
import Doodle from '../components/Doodle.jsx'
import Cards from '../components/Cards.jsx'

export default function Projects() {
  return (
    <div className="page on" id="projects">
      <header className="split phead">
        <Cut />
        <Corner pos="tl" cx={0} cy={0} palette="a" style={{ width: 'clamp(120px,18vw,200px)' }} />
        <div className="wrap">
          <div className="in">
            <span className="hand">selected work</span>
            <h1>Recent <em>projects</em></h1>
            <p>Payment systems, point of sale and AI tools, built to make the hard parts feel easy.</p>
          </div>
        </div>
      </header>
      <section style={{ paddingTop: 40 }}>
        <Doodle id="d-server" style={{ top: '3%', right: '3%', transform: 'rotate(10deg)' }} />
        <Doodle id="d-api" className="l" style={{ bottom: '3%', left: '3%', transform: 'rotate(8deg)' }} />
        <div className="wrap"><Cards featured /></div>
      </section>
      <section style={{ paddingTop: 10 }}>
        <div className="wrap">
          <h2>More work</h2><div className="rule"></div>
          <Cards featured={false} />
        </div>
      </section>
    </div>
  )
}
