import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const structures = [
  { name: 'Proprietorship', best: 'A single owner testing a business', people: '1 owner', liability: 'Unlimited', note: 'Simplest to run. Business and owner are treated as one.' },
  { name: 'Partnership', best: 'Family or friends running a business together', people: '2 or more partners', liability: 'Unlimited', note: 'Runs on a partnership deed. Registering the firm is advisable.' },
  { name: 'LLP', best: 'Professionals and service firms', people: '2 or more partners', liability: 'Limited', note: 'Separate legal entity with flexible internal rules.' },
  { name: 'Private Limited', best: 'Startups planning to raise investment', people: '2 or more shareholders and directors', liability: 'Limited', note: 'Easiest to issue shares. Carries more yearly compliance.' },
]

const services = [
  ['Company and LLP incorporation', 'Name approval, digital signatures, filings and incorporation documents.'],
  ['Partnership and proprietorship', 'Deed drafting, firm registration and the registrations needed to start billing.'],
  ['PAN, TAN and GST', 'Tax registrations set up correctly from day one.'],
  ['Startup India recognition', 'Eligibility check, application and supporting write-up.'],
  ['Udyam (MSME) registration', 'Registration that helps you access MSME schemes and benefits.'],
  ['Import Export Code', 'IEC application for businesses that import or export.'],
  ['Trademark filing', 'Search and application to protect your brand name and logo.'],
  ['First-year compliance', 'Books, returns, annual filings and a calendar of due dates.'],
]

const steps = [
  ['Choose', 'Pick the right structure and name.'],
  ['Register', 'We prepare and file the documents.'],
  ['Set up', 'Bank account, tax registrations and books.'],
  ['Stay compliant', 'Returns and annual filings on time.'],
]

const faqs = [
  ['What documents are usually needed?', 'PAN, identity and address proof of owners or directors, photographs and proof of the business address. More may be needed for your structure.'],
  ['Can I change the structure later?', 'Often yes, but conversion involves cost and paperwork, so it helps to choose well at the start.'],
  ['Can I register from home?', 'In many cases a residential address can be used, with proof of address and the owner’s consent.'],
]

const css = `
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');

.sb { --blue: #1d4ed8; --navy: #0b1f4d; --mute: #56616b; --tint: #f3f6ff; --line: #d9e2fb; --gold: #fbbf24;
  background: #fff; color: var(--navy); font-family: 'Montserrat', system-ui, sans-serif; line-height: 1.6; text-align: left; padding-bottom: 80px; }
.sb * { box-sizing: border-box; }
.sb h1, .sb h2, .sb h3 { font-family: inherit; color: inherit; margin: 0; line-height: 1.25; letter-spacing: -0.02em; }
.sb p { margin: 0; }
.sb button, .sb summary { font-family: inherit; cursor: pointer; }
.sb :focus-visible { outline: 3px solid var(--gold); outline-offset: 3px; }

.sb-hero { background: radial-gradient(circle at 20% 0%, #1c3f94 0%, var(--navy) 60%); padding: 36px 16px 56px; text-align: center; }
.sb .sb-hero h1 { color: #fff; font-size: clamp(1.8rem, 3.4vw, 2.7rem); font-weight: 800; }
.sb .sb-hero > p { color: #cdd7ee; margin: 8px 0 24px; }

.sb a.sb-btn { display: inline-block; background: var(--blue); color: #fff; padding: 14px 28px; border-radius: 40px; font-weight: 700; text-decoration: none; }

.sb-section { max-width: 1040px; margin: 0 auto; padding: 80px 16px 0; }
.sb-section > h2 { font-size: clamp(1.5rem, 3vw, 2.1rem); font-weight: 800; text-align: center; margin-bottom: 36px; }
.sb-grid { display: grid; grid-template-columns: 1fr 1fr; column-gap: 48px; }
.sb-grid article { padding: 22px 0; border-top: 2px solid var(--line); }
.sb h3 { font-size: 1.05rem; margin-bottom: 6px; }
.sb-grid p, .sb-path p, .sb details p { color: var(--mute); }

.sb-path { display: grid; grid-template-columns: repeat(4, 1fr); list-style: none; margin: 0; padding: 0; counter-reset: s; text-align: center; }
.sb-path li { counter-increment: s; position: relative; padding: 0 10px; }
.sb-path li::before { content: counter(s); position: relative; z-index: 1; display: grid; place-items: center; width: 52px; height: 52px; margin: 0 auto 14px; border-radius: 50%; background: var(--navy); color: #fff; font-weight: 700; }
.sb-path li:not(:last-child)::after { content: ''; position: absolute; top: 25px; left: 50%; width: 100%; height: 2px; background: var(--gold); }

.sb details { max-width: 800px; margin: 0 auto; padding: 18px 0; border-bottom: 1px solid var(--line); }
.sb summary { font-weight: 700; }
.sb details p { margin-top: 10px; }

.sb-cta { max-width: 1008px; width: calc(100% - 32px); margin: 80px auto 0; padding: 52px 24px; text-align: center; background: var(--navy); color: #fff; border-radius: 24px; }
.sb .sb-cta h2 { font-size: clamp(1.4rem, 3vw, 1.9rem); margin-bottom: 24px; }
.sb .sb-link { display: block; margin-top: 16px; color: #cdd7ee; font-weight: 700; }

@media (max-width: 800px) {
  .sb-path { grid-template-columns: 1fr 1fr; row-gap: 28px; }
  .sb-path li::after { display: none; }
}

/* Growth staircase */
.sb-stairs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; align-items: end; max-width: 760px; height: 190px; margin: 0 auto; border-bottom: 3px solid rgba(255, 255, 255, 0.35); }
.sb-stairs button { position: relative; height: 40%; padding: 12px 4px; border: 0; border-radius: 16px 16px 0 0; background: rgba(255, 255, 255, 0.12); color: #fff; font-weight: 700; font-size: 0.9rem; overflow-wrap: anywhere; transition: background 0.25s, translate 0.25s; }
.sb-stairs button:nth-child(2) { height: 56%; }
.sb-stairs button:nth-child(3) { height: 72%; }
.sb-stairs button:nth-child(4) { height: 88%; }
.sb-stairs button[aria-pressed='true'] { background: linear-gradient(180deg, #fde68a, #f59e0b); color: var(--navy); translate: 0 -8px; }
.sb-stairs button[aria-pressed='true']::before { content: ''; position: absolute; top: -18px; left: calc(50% - 8px); width: 16px; height: 16px; border-radius: 50%; background: #fff; box-shadow: 0 0 0 7px rgba(255, 255, 255, 0.2); }
.sb-story { max-width: 620px; margin: 24px auto 0; animation: sb-in 0.35s ease; }
.sb .sb-story h2 { color: var(--gold); font-size: 1.4rem; font-weight: 800; }
.sb .sb-story p { color: #dbe4f8; margin: 8px 0 18px; }
.sb .sb-story a.sb-btn { background: #fff; color: var(--navy); }
@keyframes sb-in { from { opacity: 0; translate: 0 8px; } }
@media (max-width: 500px) { .sb-stairs button { font-size: 0.68rem; } }
@media (prefers-reduced-motion: reduce) { .sb-story { animation: none; } }
/* ===== Navy + gold theme ===== */
main:has(.sb) { padding-top: 0 !important; }
.sb { --blue: #0b1d3a; --navy: #0b1d3a; --tint: #fbf6ec; --line: #eadfc6; --gold: #d4ab5c; }
.sb .sb-hero { background: #fbf7f0; padding: 120px 16px 56px; }
.sb .sb-kicker { display: flex; justify-content: center; align-items: center; gap: 16px; margin-bottom: 10px; color: #a97f2c; font-size: 0.8rem; font-weight: 600; letter-spacing: 0.3em; text-transform: uppercase; }
.sb-kicker::before, .sb-kicker::after { content: ''; width: 56px; height: 2px; background: #d4ab5c; }
.sb .sb-hero h1 { color: #0b1d3a; }
.sb-hero h1 em { font-style: normal; color: #c2933f; }
.sb .sb-hero > p { color: #56616b; margin-bottom: 36px; }
.sb-stairs { border-bottom-color: #d4ab5c; }
.sb-stairs button { background: #fffdf9; color: #0b1d3a; border: 1px solid #e6c27a; border-bottom: 0; }
.sb-stairs button[aria-pressed='true'] { background: linear-gradient(150deg, #122a52, #081530); color: #f1cd88; }
.sb-stairs button[aria-pressed='true']::before { background: #d4ab5c; box-shadow: 0 0 0 7px rgba(212, 171, 92, 0.25); }
.sb .sb-story h2 { color: #0b1d3a; }
.sb .sb-story p { color: #56616b; }
.sb .sb-btn, .sb .sb-story .sb-btn { display: inline-block; border: 0; padding: 14px 28px; border-radius: 40px; background: linear-gradient(135deg, #f6d48f, #dcae58); color: #0b1d3a; font-size: 1rem; font-weight: 800; cursor: pointer; }
.sb-grid { gap: 20px; }
.sb-grid article { padding: 24px; border: 1px solid #eadfc6; border-top: 5px solid #d4ab5c; border-radius: 18px; box-shadow: 0 10px 24px rgba(11, 29, 58, 0.07); }
.sb-path li::before { border: 2px solid #d4ab5c; color: #f1cd88; }
.sb-cta { background: linear-gradient(150deg, #122a52, #081530); border: 1px solid #d4ab5c; }
@media (max-width: 720px) {
  .sb .sb-hero { padding: 84px 12px 40px; }
  .sb-grid { grid-template-columns: 1fr; }
  .sb-stairs { gap: 4px; }
  .sb .sb-stairs button { padding: 10px 1px; font-size: 0.6rem; letter-spacing: -0.01em; }
  .sb-kicker::before, .sb-kicker::after { width: 36px; }
}
`

function StartupBusiness() {
  const navigate = useNavigate()

  // Home page par jaakar contact section tak scroll (Book A Call jaisa)
  const goContact = () => {
    navigate('/')
    setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 400)
  }

  const [active, setActive] = useState(3)
  const s = structures[active]

  return (
    <div className="sb">
      <style>{css}</style>
      <header className="sb-hero">
        <span className="sb-kicker">Startup Services</span>
        <h1>Start your business on the <em>right structure</em></h1>
        <p>From solo owner to investor-ready: tap a step to explore.</p>
        <div className="sb-stairs">
          {structures.map((item, i) => (
            <button type="button" key={item.name} aria-pressed={i === active} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}>
              <span>{item.name}</span>
            </button>
          ))}
        </div>
        <div className="sb-story" aria-live="polite" key={s.name}>
          <h2>{s.best}</h2>
          <p>{s.note} Needs {s.people}. Owner’s liability is {s.liability.toLowerCase()}.</p>
          <button type="button" className="sb-btn" onClick={goContact}>Register {s.name === 'LLP' ? 'an' : 'a'} {s.name}</button>
        </div>
      </header>

      <section className="sb-section">
        <h2>Everything to get you running</h2>
        <div className="sb-grid">
          {services.map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sb-section">
        <h2>Your launch path</h2>
        <ol className="sb-path">
          {steps.map(([title, text]) => (
            <li key={title}><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ol>
      </section>

      <section className="sb-section">
        <h2>Common questions</h2>
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>

      <section className="sb-cta">
        <h2>Ready to register your business?</h2>
        <button type="button" className="sb-btn" onClick={goContact}>Book a consultation</button>
        <Link to="/services" className="sb-link">View all services</Link>
      </section>
    </div>
  )
}

export default StartupBusiness