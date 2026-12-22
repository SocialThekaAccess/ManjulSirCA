import './AuditAssurance.css'

const PHONE = '+91 98765 43210' // asli number daalo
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

function AuditAssurance() {
  return (
    <div className="ap">
      <section className="ap-hero">
        <div className="ap-wrap ap-hero-grid">
          <div>
            <h1>Audit &amp; Assurance you can rely on</h1>
            <p>Statutory, tax, internal and concurrent audits, GST reviews and certifications for companies, LLPs, firms, trusts and individuals.</p>
            <div className="ap-actions">
              <a className="ap-btn" href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
              <a className="ap-btn ghost" href={tel}>Call {PHONE}</a>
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
              <a className="ap-btn" href={tel}>Book a consultation</a>
              <a className="ap-btn ghost" href="#/services">View all services</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AuditAssurance