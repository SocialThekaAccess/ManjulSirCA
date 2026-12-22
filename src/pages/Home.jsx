import { go } from '../router.js'
import './Home.css'

const services = [
  ['Income Tax', 'Return filing, tax planning and replies to tax notices.'],
  ['GST', 'Registration, periodic returns and reconciliation.'],
  ['Audit & Assurance', 'Statutory, tax and internal audits.'],
  ['Company & LLP', 'Incorporation, ROC filings and compliance.'],
  ['Accounting', 'Bookkeeping, balance sheets and financial reports.'],
]

const steps = [
  ['Discuss', 'Tell us your requirements and questions.'],
  ['Share documents', 'You receive a clear checklist.'],
  ['Completion', 'After filing, you get updates and your records.'],
]

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div>
          <p className="role">Chartered Accountant</p>
          <h1>CA Manjul Nagar</h1>
          <p className="lead">
            Tax, GST and audit services, with clear accounts and plain language.
          </p>
          <div className="actions">
            <a className="btn solid" href="#contact">Book a consultation</a>
            <button type="button" className="btn" onClick={() => go('/about')}>
              About me
            </button>
          </div>
        </div>
        <aside className="card-ca">
          <span className="mono">MN</span>
          <p>Income Tax</p>
          <p>GST</p>
          <p>Audit</p>
          <p>Company Registration</p>
        </aside>
      </section>

      <section className="ledger">
        <h2>Services</h2>
        <ul>
          {services.map(([name, text]) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="process">
        <h2>How it works</h2>
        <ol>
          {steps.map(([name, text]) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact" className="contact">
        <h2>Get in touch</h2>
        <p>Send your query by email.</p>
        <a href="mailto:camanjulnagar@example.com">camanjulnagar@example.com</a>
      </section>
    </div>
  )
}

export default Home