import { useState } from 'react'
import Cut from '../components/Cut.jsx'
import Corner from '../components/Corner.jsx'
import Doodle from '../components/Doodle.jsx'

const EMAIL = 'zaydantony123@gmail.com' // the address shown on the page: change me
const KEY = import.meta.env.VITE_WEB3FORMS_KEY

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (data.botcheck) return // honeypot: bots fill the hidden box, people never see it
    if (!KEY) return setStatus('error')

    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: KEY,
          subject: `Portfolio message from ${data.name}`,
          from_name: 'Portfolio contact form',
          name: data.name,
          email: data.email,
          message: data.message,
        }),
      })
      const json = await res.json()
      if (!json.success) throw new Error(json.message)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="page on" id="contact">
      <header className="split phead">
        <Cut />
        <Corner pos="tl" cx={0} cy={0} palette="a" style={{ width: 'clamp(120px,18vw,200px)' }} />
        <div className="wrap">
          <div className="in">
            <span className="hand">let’s talk</span>
            <h1>Contact <em>me</em></h1>
            <p>Have a project or a stubborn bug? Send a note.</p>
          </div>
        </div>
      </header>
      <section style={{ paddingTop: 40 }}>
        <Doodle id="d-brace" className="l" style={{ top: '4%', right: '5%', transform: 'rotate(10deg)' }} />
        <div className="wrap cgrid">
          <div className="clinks">
            <a className="clink" href={`mailto:${EMAIL}`}>
              <svg viewBox="0 0 34 34"><rect x="3" y="7" width="28" height="20" rx="4" /><path d="M4 10l13 10L30 10" /></svg>
              <div><b>Email</b><span>{EMAIL}</span></div>
            </a>
            <a className="clink" href="https://github.com/ZaydAntony" target="_blank" rel="noopener">
              <svg viewBox="0 0 34 34"><circle cx="9" cy="7" r="3.5" /><circle cx="9" cy="27" r="3.5" /><circle cx="25" cy="13" r="3.5" /><path d="M9 11v12M25 17c0 7-16 3-16 10" /></svg>
              <div><b>GitHub</b><span>github.com/ZaydAntony</span></div>
            </a>
            <a className="clink" href="/projects">
              <svg viewBox="0 0 34 34"><path d="M11 9L4 17l7 8M23 8l7 9-7 8M19 5l-4 24" /></svg>
              <div><b>See the work first</b><span>Browse recent projects</span></div>
            </a>
          </div>
          <form id="cf" onSubmit={onSubmit}>
            <label>Your name<input name="name" required maxLength={100} autoComplete="name" /></label>
            <label>Your email<input name="email" type="email" required maxLength={150} autoComplete="email" /></label>
            <label>Message<textarea name="message" required maxLength={5000}></textarea></label>
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" style={{ display: 'none' }} />
            <button className="btn" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p role="status" style={{ marginTop: 12, fontWeight: 600 }}>
              {status === 'sent' && 'Thanks! Your message is on its way. I’ll reply soon.'}
              {status === 'error' && <>Something went wrong. Please email me directly at <a className="go" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}
            </p>
          </form>
        </div>
      </section>
    </div>
  )
}