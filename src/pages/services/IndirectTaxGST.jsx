import { useState } from 'react'
import './IndirectTaxGST.css'

// Apne router ke hisaab se contact page ka link yahan badlein
const CONTACT = '#/contact'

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

  const value = Math.max(0, Number(amount) || 0)
  const base = inclusive ? value / (1 + rate / 100) : value
  const tax = (base * rate) / 100
  const lines = inter
    ? [[`IGST ${rate}%`, tax]]
    : [[`CGST ${rate / 2}%`, tax / 2], [`SGST ${rate / 2}%`, tax / 2]]

  const showAnnual = new Date() < new Date('2027-01-01T00:00:00+05:30')

  const choice = (label, selected, onClick) => (
    <button type="button" key={label} aria-pressed={selected} onClick={onClick}>{label}</button>
  )

  return (
    <div className="gst">
      <header className="gst-hero">
        <h1>Indirect Tax &amp; GST</h1>
        <p>GST registration, returns, input credit and notices for your business.</p>
      </header>

      <section className="gst-wrap gst-calc">
        <div className="gst-form">
          <h2>GST calculator</h2>
          <label>
            Amount (₹)
            <input type="number" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </label>
          <div className="gst-chips">{[5, 18, 40].map((r) => choice(`${r}%`, rate === r, () => setRate(r)))}</div>
          <div className="gst-chips">
            {choice('Add GST', !inclusive, () => setInclusive(false))}
            {choice('GST included', inclusive, () => setInclusive(true))}
          </div>
          <div className="gst-chips">
            {choice('Same state', !inter, () => setInter(false))}
            {choice('Other state', inter, () => setInter(true))}
          </div>
        </div>

        <div className="gst-bill" aria-live="polite">
          <h3>Tax breakup</h3>
          <div><span>Taxable value</span><b>{rupees(base)}</b></div>
          {lines.map(([label, amt]) => (
            <div key={label}><span>{label}</span><b>{rupees(amt)}</b></div>
          ))}
          <div className="gst-total"><span>Invoice total</span><b>{rupees(base + tax)}</b></div>
        </div>
      </section>

      {showAnnual && (
        <p className="gst-wrap gst-alert">
          GSTR-9 and 9C for FY 2025-26 are due on 31 December 2026. <a href={CONTACT}>Get help filing</a>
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
        <a href={CONTACT} className="gst-btn">Book a consultation</a>
        <a href="#/services" className="gst-btn gst-btn-line">View all services</a>
      </section>
    </div>
  )
}

export default IndirectTaxGST