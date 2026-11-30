import Cut from '../components/Cut.jsx'
import Corner from '../components/Corner.jsx'

export default function NotFound() {
  return (
    <div className="page on" id="notfound">
      <header className="split phead">
        <Cut />
        <Corner pos="tl" cx={0} cy={0} palette="a" style={{ width: 'clamp(120px,18vw,200px)' }} />
        <div className="wrap">
          <div className="in">
            <span className="hand">oops, 404</span>
            <h1>Page <em>not found</em></h1>
            <p>That page wandered off. Head <a className="go" href="/">home</a> or browse the <a className="go" href="/projects">projects</a>.</p>
          </div>
        </div>
      </header>
    </div>
  )
}
