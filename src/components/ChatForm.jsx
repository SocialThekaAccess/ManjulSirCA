import { useEffect, useRef, useState } from 'react'
import './ChatForm.css'

const EMAIL = 'camanjulnagar@example.com' // asli email daalo
const PHONE = '+919800000000' // yahan asli call number daalo
const WHATSAPP = '' // jaise '9198XXXXXXXX'. Khaali hai toh button nahi dikhega
// web3forms.com se free key lo, toh form seedha email bhejega. Khaali hai toh email app khulega
const WEB3FORMS_KEY = ''

const questions = [
  { key: 'name', label: 'Name', ask: 'Hi! May I know your name?', placeholder: 'Type your name', type: 'text' },
  { key: 'service', label: 'Service', ask: 'Which service do you need?' },
  { key: 'phone', label: 'Phone', ask: 'What number can we call you back on?', placeholder: 'Your phone number', type: 'tel' },
  { key: 'message', label: 'Message', ask: 'Tell us briefly about your query.', placeholder: 'Type your query', type: 'text' },
]
const closing = 'Thank you! Your query is ready. Tap below to send it.'

// "Send by Email" dabane pe khulne wala form
function EmailForm({ services, start, onClose }) {
  const dialog = useRef(null)
  const [status, setStatus] = useState('')

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal()
  }, [])

  const send = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    const subject = `${data.service} query from ${data.name}`

    if (!WEB3FORMS_KEY) {
      const text = `Name: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email}\nService: ${data.service}\n\n${data.message}`
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`
      setStatus('app')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject, ...data }),
      })
      const result = await res.json()
      setStatus(result.success ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <dialog className="mail" ref={dialog} onClose={onClose}>
      <button type="button" className="mail-close" onClick={() => dialog.current.close()} aria-label="Close">×</button>
      <h3>Send your query</h3>
      <form onSubmit={send}>
        <label>Name<input name="name" defaultValue={start.name} required /></label>
        <label>Phone<input name="phone" type="tel" defaultValue={start.phone} required /></label>
        <label className="full">Your email<input name="email" type="email" placeholder="you@email.com" required /></label>
        <label className="full">
          Service
          <select name="service" defaultValue={start.service}>
            {services.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label className="full">Message<textarea name="message" rows="3" defaultValue={start.message} required /></label>
        <button type="submit" className="mail-send full" disabled={status === 'sending' || status === 'sent'}>
          {status === 'sending' ? 'Sending...' : status === 'sent' ? 'Sent ✓' : 'Send'}
        </button>
        <p className="full mail-note" role="status">
          {status === 'sent' && 'Thank you, your query has been sent.'}
          {status === 'app' && 'Your email app should open. Press Send there to complete.'}
          {status === 'error' && `Could not send. Please email us at ${EMAIL}.`}
        </p>
      </form>
    </dialog>
  )
}

function ChatForm({ services }) {
  const [answers, setAnswers] = useState([])
  const [typed, setTyped] = useState('')
  const [value, setValue] = useState('')
  const [started, setStarted] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const box = useRef(null)
  const body = useRef(null)

  const step = answers.length
  const current = questions[step]
  const full = current ? current.ask : closing
  const ready = typed === full

  // form screen pe aate hi "typing" shuru ho
  useEffect(() => {
    const seen = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setStarted(true),
      { threshold: 0.3 },
    )
    seen.observe(box.current)
    return () => seen.disconnect()
  }, [])

  // typewriter effect
  useEffect(() => {
    if (!started) return
    setTyped('')
    let i = 0
    let timer
    const wait = setTimeout(() => {
      timer = setInterval(() => {
        i += 1
        setTyped(full.slice(0, i))
        if (i >= full.length) clearInterval(timer)
      }, 28)
    }, 700)
    return () => {
      clearTimeout(wait)
      clearInterval(timer)
    }
  }, [full, started])

  useEffect(() => {
    body.current.scrollTop = body.current.scrollHeight
  }, [typed, answers])

  const answer = (text) => {
    if (!text.trim()) return
    setTyped('')
    setAnswers([...answers, text.trim()])
    setValue('')
  }

  const submit = (e) => {
    e.preventDefault()
    answer(value)
  }

  const summary = questions.map((q, i) => `${q.label}: ${answers[i] ?? ''}`).join('\n')
  const start = Object.fromEntries(questions.map((q, i) => [q.key, answers[i]]))
  const time = new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }).replace(/\s?[ap]\.?m\.?/i, '')

  return (
    <>
    <div className="call" ref={box}>
      <div className="status" aria-hidden="true">
        <span>{time}</span>
        <span className="island" />
        <span>5G ▮</span>
      </div>
      <header className="call-head">
        <span className="call-avatar">CA</span>
        <div>
          <strong>CA Manjul Nagar</strong>
          <small>Automated query assistant</small>
        </div>
        <a className="call-btn" href={`tel:${PHONE}`} aria-label="Call CA Manjul Nagar" title="Call now">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z" />
          </svg>
        </a>
      </header>

      <div className="call-body" ref={body} aria-live="polite">
        {answers.map((text, i) => (
          <div className="pair" key={questions[i].key}>
            <p className="msg them">{questions[i].ask}</p>
            <p className="msg me">{text}</p>
          </div>
        ))}
        {typed ? (
          <p className="msg them">{typed}{!ready && <span className="caret" />}</p>
        ) : (
          <p className="msg them dots" aria-label="typing"><i /><i /><i /></p>
        )}
      </div>

      <div className="call-foot">
        {current?.key === 'service' ? (
          <div className="options">
            {services.map((name) => (
              <button type="button" key={name} disabled={!ready} onClick={() => answer(name)}>
                {name}
              </button>
            ))}
          </div>
        ) : current ? (
          <form onSubmit={submit}>
            <input
              key={current.key}
              type={current.type}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={current.placeholder}
              aria-label={current.label}
              pattern={current.key === 'phone' ? '[0-9+ \\-]{10,15}' : undefined}
              title={current.key === 'phone' ? 'Enter a valid phone number' : undefined}
              required
            />
            <button type="submit" className="send" disabled={!ready} aria-label="Send">➤</button>
          </form>
        ) : (
          <div className="options">
            <button type="button" className="final" onClick={() => setShowForm(true)}>Send by Email</button>
            {WHATSAPP && (
              <a className="final" href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(summary)}`} target="_blank" rel="noopener noreferrer">
                Send on WhatsApp
              </a>
            )}
          </div>
        )}
        {step > 0 && (
          <button type="button" className="restart" onClick={() => { setAnswers([]); setValue(''); setTyped('') }}>
            Start again
          </button>
        )}
      </div>

      <div className="home-bar" aria-hidden="true" />
    </div>
    {showForm && <EmailForm services={services} start={start} onClose={() => setShowForm(false)} />}
    </>
  )
}

export default ChatForm