import { useState } from 'react'
import './StartupBusiness.css'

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

function StartupBusiness() {
  const [active, setActive] = useState(3)
  const s = structures[active]

  return (
    <div className="sb">
      <header className="sb-hero">
        <h1>Start your business on the right structure</h1>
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
          <a href="#contact" className="sb-btn">Register a {s.name}</a>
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
        <a href="#contact" className="sb-btn">Book a consultation</a>
        <a href="#/services" className="sb-link">View all services</a>
      </section>
    </div>
  )
}

export default StartupBusiness