import Corner from './Corner.jsx'
import Doodle from './Doodle.jsx'

const ECG = 'M0 40H120l14-14 12 14h60l12-30 16 60 14-30h70l12-20 12 20h90l14-30 16 60 14-30h120l12-14 14 14h60l14-30 16 60 14-30H1000'

export default function Footer() {
  return (
    <footer>
      <Corner pos="bl" cx={0} cy={1} palette="b" />
      <Corner pos="br" cx={1} cy={1} palette="b" />
      <Doodle id="d-brace" style={{ top: '14%', left: '30%', transformOrigin: 'center', width: 54, height: 54 }} />
      <Doodle id="d-git" className="d2" style={{ top: '10%', left: '46%', width: 56, height: 56 }} />
      <Doodle id="d-term" className="d3" style={{ top: '16%', right: '28%', width: 56, height: 56 }} />
      <Doodle id="d-api" className="d4" style={{ bottom: '12%', left: '40%', width: 48, height: 48 }} />
      <Doodle id="d-db" style={{ bottom: '14%', right: '38%', width: 48, height: 48, animationDelay: '.9s' }} />
      <Doodle id="d-code" className="d2" style={{ top: '46%', left: '20%', width: 44, height: 44 }} />
      <div className="wrap">
        <svg className="ecg" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true">
          <path className="b" d={ECG} />
          <path className="f" d={ECG} />
        </svg>
        <div className="foot">
          <span>Made with <b>♥</b> by Zayd.</span>
          <span>&copy;Copyright Zayd.</span>

          <ul>
            <li><a href="/">About</a></li>
            <li><a href="/projects">Projects</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="https://github.com/ZaydAntony" target="_blank" rel="noopener">GitHub</a></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
