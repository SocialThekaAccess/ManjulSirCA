import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './DirectTax.css'

// New regime, Tax Year 2026-27, resident individual: [slab ki upper limit, rate]
const SLABS = [[400000, 0], [800000, 0.05], [1200000, 0.1], [1600000, 0.15], [2000000, 0.2], [2400000, 0.25], [Infinity, 0.3]]
const COLORS = ['#56678c', '#fbeac0', '#f6d48f', '#e7bd65', '#d4a13f', '#b8842c', '#96651a']

function calculate(income, salaried, tds) {
  const taxable = Math.max(0, income - (salaried ? 75000 : 0))
  let lower = 0
  let tax = 0
  const parts = []
  SLABS.forEach(([upper, rate], i) => {
    const amount = Math.max(0, Math.min(taxable, upper) - lower)
    if (amount) parts.push({ amount, rate, tax: amount * rate, color: COLORS[i] })
    tax += amount * rate
    lower = upper
  })
  // 12 lakh tak rebate, uske thoda upar marginal relief
  const payable = taxable <= 1200000 ? 0 : Math.min(tax, taxable - 1200000)
  const total = Math.round(payable * 1.04)
  return { taxable, total, parts, relief: payable < tax, balance: Math.max(0, total - tds) }
}

const rupees = (n) => '₹' + Math.round(n).toLocaleString('en-IN')

// [label, last date, cumulative share, share before this instalment]
const INSTALMENTS = [
  ['15 Jun 2026', '2026-06-15', 0.15, 0],
  ['15 Sep 2026', '2026-09-15', 0.45, 0.15],
  ['15 Dec 2026', '2026-12-15', 0.75, 0.45],
  ['15 Mar 2027', '2027-03-15', 1, 0.75],
]

const services = [
  ['Return filing', 'ITR filing for salaried people, professionals, firms, companies and trusts.', ['Form 16 and AIS reconciliation', 'Old and new regime comparison', 'E-verification and refund tracking']],
  ['Tax planning', 'A plan for the year, made before the year ends.', ['Salary structure review', 'Deductions and investments', 'Advance tax estimates']],
  ['Capital gains', 'Tax working for property, shares and mutual funds.', ['Gain and loss computation', 'Exemption options', 'Set-off and carry forward of losses']],
  ['TDS', 'Deduction and reporting, handled on schedule.', ['Monthly deposit', 'Quarterly returns', 'Certificates and corrections']],
  ['Notices and appeals', 'We explain the notice in plain language and respond to it.', ['Reply drafting', 'Scrutiny and reassessment', 'Appeals']],
]

const steps = ['Share documents', 'We reconcile', 'You approve', 'We file']

const faqs = [
  ['Which is better, old or new regime?', 'It depends on your deductions and exemptions. We work out both on your actual figures before filing.'],
  ['What if I miss an advance tax date?', 'Interest can apply on the shortfall. Paying as early as possible limits it.'],
  ['What should I do if I get a notice?', 'Note the reply date and share the notice with us. Do not ignore it.'],
]

function DirectTax() {
  const [income, setIncome] = useState(1800000)
  const [salaried, setSalaried] = useState(true)
  const [tds, setTds] = useState(0)
  const [active, setActive] = useState(0)
  const navigate = useNavigate()

  // Home page par jaakar contact section tak scroll (Book A Call jaisa)
  const goContact = () => {
    navigate('/')
    setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 400)
  }

  const { taxable, total, parts, relief, balance } = calculate(income, salaried, tds)
  const due = balance >= 10000
  const [title, text, points] = services[active]
  const today = new Date().toLocaleDateString('en-CA')
  const next = INSTALMENTS.find(([, iso]) => iso >= today)

  return (
    <div className="dt">
      <header className="dt-hero">
        <span className="dt-kicker">Tax Services</span>
        <h1>Know your tax before the <em>taxman</em> tells you</h1>
        <p>Income tax returns, planning, TDS and notice support.</p>

        <div className="dt-calc">
          <div className="dt-inputs">
            <div className="dt-toggle">
              <button type="button" aria-pressed={salaried} onClick={() => setSalaried(true)}>Salaried</button>
              <button type="button" aria-pressed={!salaried} onClick={() => setSalaried(false)}>Other income</button>
            </div>
            <label>
              Yearly income <b>{rupees(income)}</b>
              <input type="range" min="300000" max="5000000" step="50000" value={income} onChange={(e) => setIncome(+e.target.value)} />
            </label>
            <label>
              TDS expected for the year (₹)
              <input type="number" min="0" value={tds || ''} placeholder="0" onChange={(e) => setTds(Math.max(0, +e.target.value))} />
            </label>
          </div>

          <div className="dt-result" aria-live="polite">
            <span>Estimated tax for Tax Year 2026-27</span>
            <strong>{rupees(total)}</strong>
            <div className="dt-bar">
              {parts.map((p) => (
                <i key={p.rate} style={{ flexGrow: p.amount, background: p.color }} title={`${rupees(p.amount)} at ${p.rate * 100}%`} />
              ))}
            </div>
            <ul className="dt-legend">
              {parts.map((p) => (
                <li key={p.rate}><i style={{ background: p.color }} />{Math.round(p.rate * 100)}%: {rupees(p.tax)}</li>
              ))}
            </ul>
            <small>{relief ? 'Rebate or marginal relief has reduced the slab tax.' : 'Slab tax shown above; total includes 4% cess.'}</small>
            <dl>
              <div><dt>Taxable income</dt><dd>{rupees(taxable)}</dd></div>
              <div><dt>Effective rate</dt><dd>{((total / income) * 100).toFixed(1)}%</dd></div>
              <div><dt>Balance after TDS</dt><dd>{rupees(balance)}</dd></div>
            </dl>
          </div>
        </div>
      </header>

      <section className="dt-section">
        <h2>{due ? 'Your advance tax timeline' : 'No advance tax needed (balance is under ₹10,000)'}</h2>
        {due && (
          <ol className="dt-time">
            {INSTALMENTS.map(([date, iso, upto, before]) => (
              <li key={date} className={iso < today ? 'past' : next?.[1] === iso ? 'next' : ''}>
                <span>{date}{iso < today ? ' (date passed)' : next?.[1] === iso ? ' (next)' : ''}</span>
                <b>{rupees(balance * (upto - before))}</b>
                <small>{upto * 100}% paid in total</small>
              </li>
            ))}
          </ol>
        )}
        <p className="dt-note">Estimate only. New regime, resident individual under 60, income taxed at normal slab rates. Excludes capital gains, presumptive schemes and interest.</p>
      </section>

      <section className="dt-section">
        <h2>What we handle</h2>
        <div className="dt-explorer">
          <nav>
            {services.map(([name], i) => (
              <button type="button" key={name} aria-pressed={i === active} onClick={() => setActive(i)}>{name}</button>
            ))}
          </nav>
          <div className="dt-panel">
            <h3>{title}</h3>
            <p>{text}</p>
            <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
            <button type="button" className="dt-btn" onClick={goContact}>Talk to us about this</button>
          </div>
        </div>
      </section>

      <section className="dt-section">
        <h2>How it works</h2>
        <ol className="dt-track">
          {steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
      </section>

      <section className="dt-section">
        <h2>Common questions</h2>
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>

      <section className="dt-cta">
        <h2>Got a tax notice or a question?</h2>
        <button type="button" className="dt-btn" onClick={goContact}>Book a consultation</button>
        <Link to="/services" className="dt-link">View all services</Link>
      </section>
    </div>
  )
}

export default DirectTax