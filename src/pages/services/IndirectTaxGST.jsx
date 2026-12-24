import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './IndirectTaxGST.css'

const icons = {
  calc: 'M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01',
  chart: 'M5 20v-5M10 20v-8M15 20v-6M20 20v-9M4 10l6-5 4 3 6-5M15 3h5v5',
  plus: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12h8M12 8v8',
  minus: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12h8',
  pin: 'M12 21s-6-5.500-6-11a6 6 0 0 1 12 0c0 5.500-6 11-6 11zM12 8v4M10 10h4',
  bag: 'M9 3h6l-2 4h-2zM11 7c-4 3-6 6-6 9 0 3 2 5 7 5s7-2 7-5c0-3-2-6-6-9zM9 12h6M9 14.500h6M10 12c4 0 4 5 0 5l4 3',
  shield: 'M12 3l8 3v5c0 5-3 8-8 10-5-2-8-5-8-10V6zM8 12l3 3 5-6',
  bolt: 'M13 2L5 14h6l-1 8 9-13h-6z',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M16 4a4 4 0 0 1 0 7M18 15c3 1 4 3 4 6',
}

const Icon = ({ name }) => (
  <svg className="gst-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={icons[name]} />
  </svg>
)

function GstArt() {
  return (
    <svg className="gst-art" viewBox="0 0 245 300" aria-hidden="true">
      <circle cx="125" cy="150" r="115" fill="none" stroke="#d4ab5c" strokeWidth="2" opacity="0.5" />
      <g transform="rotate(-10 120 130)">
        <rect x="62" y="50" width="120" height="160" rx="10" fill="#fff" stroke="#eadfc6" strokeWidth="2" />
        <text x="82" y="100" fontSize="38" fontWeight="800" fill="#0b1d3a">GST</text>
        <path d="M82 122h80M82 142h80M82 162h55" stroke="#d9d3c4" strokeWidth="8" strokeLinecap="round" />
      </g>
      {[[20, 7], [68, 4]].map(([x, count]) => (
        <g key={x}>
          {Array.from({ length: count }, (_, i) => (
            <g key={i}>
              <ellipse cx={x + 34} cy={260 - i * 17} rx="34" ry="12" fill="#96702a" />
              <ellipse cx={x + 34} cy={253 - i * 17} rx="34" ry="12" fill="#e7bd65" stroke="#fbe6b0" strokeWidth="2" />
            </g>
          ))}
        </g>
      ))}
      <circle cx="160" cy="222" r="48" fill="#0b1d3a" stroke="#d4ab5c" strokeWidth="5" />
      <text x="160" y="242" fontSize="56" fontWeight="800" textAnchor="middle" fill="#f1cd88">%</text>
    </svg>
  )
}

const rupees = (n) => '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const services = [
  ['Registration', 'New GST registration, amendments, cancellation and revocation.', ['Checking whether you need to register', 'Regular or composition scheme guidance', 'Replies to officer queries']],
  ['Return filing', 'GSTR-1 and GSTR-3B every month or quarter, plus GSTR-9 and 9C annually.', ['Sales data checks before filing', 'QRMP and composition returns', 'Nil returns and due date reminders']],
  ['ITC reconciliation', 'We match your purchase books with GSTR-2B and follow up on missing credit.', ['Supplier-wise mismatch report', 'Blocked credit review', 'Invoice Management System (IMS) actions']],
  ['Notices and assessments', 'Replies to notices, departmental audit support and appeals.', ['Return mismatch notices (ASMT-10)', 'Show cause notice replies (DRC-01)', 'Representation before GST officers']],
  ['Refunds', 'Claims for exports, inverted duty structure and excess cash balance.', ['LUT filing for exporters', 'Refund application and documents', 'Follow-up till the order']],
  ['Advisory', 'Rate and HSN classification, place of supply and invoice checks.', ['E-invoice and e-way bill setup', 'Reverse charge applicability', 'GST impact on contracts and pricing']],
]

const dates = [
  ['GSTR-1', 'Outward supplies', '11th of next month', '13th after the quarter'],
  ['GSTR-3B', 'Summary and tax payment', '20th of next month', '22nd or 24th after the quarter'],
  ['GSTR-9', 'Annual return, turnover above ₹2 crore', '31 December', '31 December'],
]

function IndirectTaxGST() {
  const [amount, setAmount] = useState('10000')
  const [rate, setRate] = useState(18)
  const [inclusive, setInclusive] = useState(false)
  const [inter, setInter] = useState(false)

  const navigate = useNavigate()

  // Home page par jaakar contact section tak scroll (Book A Call jaisa)
  const goContact = () => {
    navigate('/')
    setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 400)
  }

  const value = Math.max(0, Number(amount) || 0)
  const base = inclusive ? value / (1 + rate / 100) : value
  const tax = (base * rate) / 100
  const lines = inter
    ? [[`IGST ${rate}%`, tax]]
    : [[`CGST ${rate / 2}%`, tax / 2], [`SGST ${rate / 2}%`, tax / 2]]

  const showAnnual = new Date() < new Date('2027-01-01T00:00:00+05:30')

  const choice = (label, selected, onClick, icon) => (
    <button type="button" key={label} aria-pressed={selected} onClick={onClick}>
      {icon && <Icon name={icon} />}{label}
    </button>
  )

  return (
    <div className="gst">
      <div className="gst-top">
        <header className="gst-hero">
          <p className="gst-kicker">Tax Services</p>
          <h1>Indirect Tax &amp; <em>GST</em></h1>
          <p>GST registration, returns, input credit and notices for your business.</p>
        </header>

        <section className="gst-calc">
          <GstArt />

          <div className="gst-form">
            <div className="gst-head">
              <span><Icon name="calc" /></span>
              <div><h2>GST Calculator</h2><p>Calculate your GST easily</p></div>
            </div>
            <label>
              Amount (₹)
              <input type="number" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} />
            </label>
            <div className="gst-chips">{[5, 18, 40].map((r) => choice(`${r}%`, rate === r, () => setRate(r)))}</div>
            <div className="gst-chips">
              {choice('Add GST', !inclusive, () => setInclusive(false), 'plus')}
              {choice('GST Included', inclusive, () => setInclusive(true), 'minus')}
            </div>
            <div className="gst-chips">
              {choice('Same State', !inter, () => setInter(false), 'pin')}
              {choice('Other State', inter, () => setInter(true), 'pin')}
            </div>
            <button type="button" className="gst-go" onClick={() => document.getElementById('gst-result')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>
              <Icon name="calc" /> Calculate Now →
            </button>
          </div>

          <div className="gst-bill" id="gst-result" aria-live="polite">
            <div className="gst-head">
              <span><Icon name="chart" /></span>
              <div><h2>Tax Breakdown</h2><p>Your GST details at a glance</p></div>
            </div>
            <div className="gst-row"><span>Taxable value</span><b>{rupees(base)}</b></div>
            {lines.map(([label, amt]) => (
              <div className="gst-row" key={label}><span>{label}</span><b>{rupees(amt)}</b></div>
            ))}
            <div className="gst-total"><span><Icon name="bag" /> Invoice Total</span><b>{rupees(base + tax)}</b></div>
          </div>
        </section>

        <ul className="gst-trust">
          <li><Icon name="shield" /> Compliant &amp; Reliable</li>
          <li><Icon name="bolt" /> Quick Calculation</li>
          <li><Icon name="users" /> Expert Advisory</li>
        </ul>
      </div>

      {showAnnual && (
        <p className="gst-wrap gst-alert">
          GSTR-9 and 9C for FY 2025-26 are due on 31 December 2026. <button type="button" onClick={goContact}>Get help filing</button>
        </p>
      )}

      <section className="gst-wrap gst-section">
        <h2>What we handle</h2>
        <div className="gst-grid">
          {services.map(([title, text, points]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
              <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="gst-wrap gst-section">
        <h2>Due dates to remember</h2>
        <div className="gst-scroll">
          <table>
            <thead>
              <tr><th>Return</th><th>Monthly filers</th><th>QRMP filers</th></tr>
            </thead>
            <tbody>
              {dates.map(([form, what, monthly, quarterly]) => (
                <tr key={form}>
                  <th>{form}<small>{what}</small></th>
                  <td>{monthly}</td>
                  <td>{quarterly}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="gst-note">Usual dates. The government can extend them by notification.</p>
      </section>

      <section className="gst-wrap gst-cta">
        <h2>Is your input credit matching GSTR-2B?</h2>
        <p>Share your last few returns and we will review them with you.</p>
        <button type="button" className="gst-btn" onClick={goContact}>Book a consultation</button>
        <Link to="/services" className="gst-btn gst-btn-line">View all services</Link>
      </section>
    </div>
  )
}

export default IndirectTaxGST