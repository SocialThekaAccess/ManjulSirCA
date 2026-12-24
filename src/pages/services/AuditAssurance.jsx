import { Link, useNavigate } from 'react-router-dom'

// Asli number yahan likhein, jaise '+91 XXXXX XXXXX'. Tabhi WhatsApp aur Call buttons dikhenge.
const PHONE = ''
const tel = `tel:${PHONE.replace(/\s/g, '')}`
const whatsapp = `https://wa.me/${PHONE.replace(/\D/g, '')}`

const groups = [
  ['Audits required by law', 'Where the statute asks for a Chartered Accountant’s report.', [
    ['Statutory Audit', 'Examination of annual financial statements for companies under the Companies Act, 2013, and for LLPs that cross the audit limits.', 'Companies and LLPs'],
    ['Tax Audit', 'Section 44AB of the 1961 Act up to FY 2025-26, and Section 63 of the Income-tax Act, 2025 from tax year 2026-27.', 'Form 3CD / Form 26'],
    ['Certifications', 'Net worth, fund utilisation, FEMA, GST refund and other certificates sought by banks and regulators.', 'Properly documented'],
  ]],
  ['Audits that strengthen your business', 'Find weak spots early and fix them.', [
    ['Internal Audit', 'A risk-focused look at processes and controls. Compulsory for certain companies under Section 138.', 'Stronger controls'],
    ['Concurrent Audit', 'Ongoing checking of transactions as they happen, suited to high-volume operations.', 'Banks and NBFCs'],
    ['GST Health Check', 'Review of returns, input tax credit and e-way bills, with help during departmental audits.', 'Spot gaps first'],
    ['Stock Audit', 'Physical verification of inventory and comparison with your books and bank statements.', 'Inventory accuracy'],
    ['Management Audit', 'An assessment of how efficiently people, money and resources are being used.', 'Better efficiency'],
    ['Forensic Audit', 'Tracing suspected fraud, diversion of funds or irregularities, with evidence-backed reporting.', 'Fraud enquiry'],
  ]],
]

const steps = [
  ['Understand', 'We learn how your business works and where the real risks lie.'],
  ['Plan', 'We build the audit around those risks and your closing dates.'],
  ['Examine', 'We test records and controls, raising issues as soon as we see them.'],
  ['Report', 'You get clear findings, with practical fixes and priorities.'],
]

const clients = [
  ['Private limited companies', 'Statutory audit, CARO 2020 and internal financial controls'],
  ['Businesses and professionals', 'Tax audit and presumptive taxation questions'],
  ['Banks, NBFCs and co-operatives', 'Concurrent and internal audits'],
  ['Trusts, NGOs and LLPs', 'Statutory and tax audits'],
]

const css = `
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');

.ap { background: #fff; color: #111718; font-family: 'Montserrat', system-ui, sans-serif; line-height: 1.65; text-align: left; }
.ap *, .ap *::before, .ap *::after { box-sizing: border-box; }
.ap h1, .ap h2, .ap h3 { font-family: inherit; line-height: 1.15; margin: 0; }
.ap h2 { font-size: clamp(1.7rem, 3vw, 2.4rem); font-weight: 800; letter-spacing: -.02em; color: #111718; }
.ap p, .ap ul, .ap ol, .ap dl, .ap dd { margin: 0; padding: 0; }
.ap ul, .ap ol { list-style: none; }
.ap-wrap { max-width: 1080px; margin: 0 auto; padding: 0 24px; }

.ap-hero { padding: 150px 0 88px; color: #fff; background: radial-gradient(circle at 85% 20%, rgba(59,130,246,.55), transparent 45%), linear-gradient(135deg, #0b1533, #172b6b); }
.ap-hero-grid { display: grid; grid-template-columns: 1.4fr 1fr; gap: 56px; align-items: center; }
.ap .ap-hero h1 { color: #fff; font-size: clamp(2.3rem, 4.8vw, 3.8rem); font-weight: 800; letter-spacing: -.03em; }
.ap .ap-hero p { margin-top: 20px; color: #c9d5f5; font-size: 1.08rem; max-width: 52ch; }
.ap-actions { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 32px; }
.ap a.ap-btn { padding: 14px 28px; border: 2px solid #1d4ed8; border-radius: 50px; background: #1d4ed8; color: #fff; font-weight: 700; text-decoration: none; transition: transform .2s; }
.ap a.ap-btn:hover { transform: translateY(-3px); }
.ap a.ap-btn.ghost { background: transparent; border-color: currentColor; }
.ap .ap-hero a.ap-btn:not(.ghost) { background: #fff; border-color: #fff; color: #172b6b; }

.ap .ap-report { padding: 28px; border-radius: 22px; background: #fff; color: #111718; transform: rotate(2deg); box-shadow: 14px 14px 0 rgba(255,255,255,.14), 0 30px 60px rgba(0,0,0,.35); }
.ap-report li { display: flex; gap: 12px; padding: 14px 0; border-top: 1px solid #e2e8f0; font-weight: 500; }
.ap-report li::before { content: '✓'; color: #1d4ed8; font-weight: 800; }
.ap-report li.ap-report-head { border: 0; padding-top: 0; font-size: 1.25rem; font-weight: 800; }
.ap-report li.ap-report-head::before { content: none; }

.ap-section { padding: 80px 0; }
.ap-section:nth-of-type(odd) { background: #f5f8ff; }
.ap .ap-intro { margin-top: 10px; color: #5b6670; }
.ap-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 36px; }
.ap-cards article { display: flex; flex-direction: column; align-items: flex-start; padding: 28px; border: 1px solid #e2e8f0; border-radius: 20px; background: #fff; box-shadow: 0 10px 24px rgba(17,23,24,.06); transition: transform .25s, box-shadow .25s, border-color .25s; }
.ap-cards article:hover { transform: translateY(-8px); border-color: #1d4ed8; box-shadow: 0 8px 0 #c7d7fe, 0 24px 40px rgba(29,78,216,.18); }
.ap-cards h3 { font-size: 1.2rem; color: #111718; }
.ap .ap-cards p { margin: 12px 0 20px; color: #5b6670; font-size: .93rem; }
.ap-cards span { margin-top: auto; padding: 5px 14px; border-radius: 50px; background: #e8efff; color: #1d4ed8; font-size: .78rem; font-weight: 700; }

.ap .ap-dark { background: #0b1533; color: #fff; }
.ap .ap-dark h2, .ap .ap-dark h3 { color: #fff; }
.ap .ap-steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; margin-top: 40px; counter-reset: step; }
.ap-steps li { counter-increment: step; padding-top: 20px; border-top: 3px solid #3b82f6; }
.ap-steps li::before { content: counter(step); display: block; margin-bottom: 10px; color: #7aa7ff; font-size: 2.2rem; font-weight: 800; }
.ap .ap-steps p { margin-top: 10px; color: #b7c3e6; font-size: .92rem; }

.ap .ap-clients { margin-top: 32px; }
.ap-clients div { display: grid; grid-template-columns: 1fr 1.3fr; gap: 16px; padding: 20px 0; border-bottom: 1px solid #dbe3f4; }
.ap-clients dt { font-weight: 700; font-size: 1.05rem; }
.ap .ap-clients dd { color: #5b6670; }

.ap-cta { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 24px; margin-top: 56px; padding: 40px; border-radius: 26px; background: linear-gradient(120deg, #1d4ed8, #172b6b); color: #fff; }
.ap .ap-cta h2 { color: #fff; }
.ap .ap-cta .ap-actions { margin: 0; }
.ap .ap-cta a.ap-btn:not(.ghost) { background: #fff; border-color: #fff; color: #172b6b; }
.ap .ap-cta a.ap-btn.ghost { color: #fff; }

@media (max-width: 900px) {
  .ap-hero-grid { grid-template-columns: 1fr; }
  .ap-cards, .ap .ap-steps { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 600px) {
  .ap-cards, .ap .ap-steps, .ap-clients div { grid-template-columns: 1fr; }
  .ap-cta { padding: 28px 22px; }
}
@media (prefers-reduced-motion: reduce) { .ap-cards article, .ap a.ap-btn { transition: none; } }
/* ===== Navy + gold theme (GST aur Direct Tax jaisa) ===== */
main:has(.ap) { padding-top: 0 !important; }
.ap .ap-hero { padding: 130px 0 72px; color: #0b1d3a; background: #fbf7f0; }
.ap-kicker { display: flex; align-items: center; gap: 14px; margin-bottom: 14px; color: #a97f2c; font-size: 0.8rem; font-weight: 600; letter-spacing: 0.3em; text-transform: uppercase; }
.ap-kicker::before { content: ''; width: 56px; height: 2px; background: #d4ab5c; }
.ap .ap-hero h1 { color: #0b1d3a; font-size: clamp(2rem, 4.2vw, 3.4rem); }
.ap-hero h1 em { font-style: normal; color: #c2933f; }
.ap .ap-hero p { color: #56616b; }
.ap .ap-report { background: linear-gradient(150deg, #122a52, #081530); color: #fff; border: 1px solid #d4ab5c; transform: none; box-shadow: 0 18px 40px rgba(11, 29, 58, 0.22); }
.ap-report li { border-color: #3b4d73; }
.ap-report li::before { color: #f1cd88; }
.ap .ap-btn { font-family: inherit; font-size: 1rem; line-height: 1.4; cursor: pointer; }
.ap button.ap-btn, .ap a.ap-btn, .ap .ap-hero a.ap-btn:not(.ghost), .ap .ap-cta a.ap-btn:not(.ghost) { display: inline-block; padding: 14px 28px; border: 2px solid #dcae58; border-radius: 50px; background: linear-gradient(135deg, #f6d48f, #dcae58); color: #0b1d3a; font-weight: 800; text-decoration: none; }
.ap .ap-hero a.ap-btn.ghost { background: transparent; border-color: #0b1d3a; color: #0b1d3a; }
.ap .ap-cta a.ap-btn.ghost { background: transparent; color: #fff; border-color: #d4ab5c; }
.ap-section:nth-of-type(odd) { background: #fbf8f2; }
.ap-cards article { border-color: #eadfc6; border-top: 5px solid #d4ab5c; }
.ap-cards article:hover { border-color: #d4ab5c; box-shadow: 0 20px 38px rgba(11, 29, 58, 0.16); }
.ap-cards span { background: #fbf1da; color: #7a571a; }
.ap .ap-dark { background: #0b1d3a; }
.ap-steps li { border-color: #d4ab5c; }
.ap-steps li::before { color: #f1cd88; }
.ap .ap-steps p { color: #c3cde3; }
.ap-clients div { border-color: #eadfc6; }
.ap-cta { background: linear-gradient(150deg, #122a52, #081530); border: 1px solid #d4ab5c; }
@media (max-width: 720px) {
  .ap .ap-hero { padding: 84px 0 48px; background: #fbf7f0; }
  .ap-section { padding: 56px 0; }
}
`

function AuditAssurance() {
  const navigate = useNavigate()

  // Home page par jaakar contact section tak scroll (Book A Call jaisa)
  const goContact = () => {
    navigate('/')
    setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 400)
  }

  return (
    <div className="ap">
      <style>{css}</style>
      <section className="ap-hero">
        <div className="ap-wrap ap-hero-grid">
          <div>
            <span className="ap-kicker">Audit Services</span>
              <h1>Audit &amp; <em>Assurance</em> you can rely on</h1>
            <p>Statutory, tax, internal and concurrent audits, GST reviews and certifications for companies, LLPs, firms, trusts and individuals.</p>
            <div className="ap-actions">
              {PHONE ? (
                <>
                  <a className="ap-btn" href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
                  <a className="ap-btn ghost" href={tel}>Call {PHONE}</a>
                </>
              ) : (
                <button type="button" className="ap-btn" onClick={goContact}>Book a consultation</button>
              )}
            </div>
          </div>
          <ul className="ap-report">
            <li className="ap-report-head">What you get</li>
            <li>Work planned around your risks</li>
            <li>Standards on Auditing issued by ICAI</li>
            <li>Issues discussed as they arise</li>
            <li>Findings your team can act on</li>
          </ul>
        </div>
      </section>

      {groups.map(([title, intro, items]) => (
        <section className="ap-section" key={title}>
          <div className="ap-wrap">
            <h2>{title}</h2>
            <p className="ap-intro">{intro}</p>
            <div className="ap-cards">
              {items.map(([name, text, tag]) => (
                <article key={name}>
                  <h3>{name}</h3>
                  <p>{text}</p>
                  <span>{tag}</span>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="ap-section ap-dark">
        <div className="ap-wrap">
          <h2>How an audit with us works</h2>
          <ol className="ap-steps">
            {steps.map(([name, text]) => (
              <li key={name}><h3>{name}</h3><p>{text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ap-section">
        <div className="ap-wrap">
          <h2>Who we work with</h2>
          <dl className="ap-clients">
            {clients.map(([name, text]) => (
              <div key={name}><dt>{name}</dt><dd>{text}</dd></div>
            ))}
          </dl>
          <div className="ap-cta">
            <h2>Audit due soon?</h2>
            <div className="ap-actions">
              <button type="button" className="ap-btn" onClick={goContact}>Book a consultation</button>
              <Link className="ap-btn ghost" to="/services">View all services</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AuditAssurance