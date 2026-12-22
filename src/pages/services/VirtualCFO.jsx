import { useState } from 'react'
import './VirtualCFO.css'

const services = [
  ['Bookkeeping and accounting', 'Daily entries, bank reconciliation and clean ledgers, so your books are always ready for audit.'],
  ['Monthly MIS reports', 'Profit and loss, cash position, receivables and payables in a format you can act on.'],
  ['Budgeting and forecasting', 'A yearly budget with monthly comparison, so overspending shows up early.'],
  ['Cash flow management', 'A forward view of money coming in and going out, before salaries or taxes fall due.'],
  ['Working capital control', 'Follow-up on debtors, stock and creditor cycles to free up blocked money.'],
  ['Payroll management', 'Salary processing, payslips, TDS, PF and ESI handled on schedule.'],
  ['Financial statements', 'Balance sheet, profit and loss and cash flow prepared for owners, banks and investors.'],
  ['Funding and bank support', 'Projections, CMA data and answers for lenders or investors when you raise money.'],
]

const wheel = [
  ['Books', 'Entries and bank reconciliation kept up to date.'],
  ['Reports', 'A monthly MIS that shows profit and cash.'],
  ['Cash flow', 'Know what is due before it is due.'],
  ['Compliance', 'GST, TDS and payroll on schedule.'],
]

const steps = [
  ['Understand your business', 'We study your books, cash position and current compliance gaps.'],
  ['Set up the system', 'We fix the accounting process, reporting format and a monthly calendar.'],
  ['Review every month', 'You get the MIS report and a discussion on what to do next.'],
]

const faqs = [
  ['What is a Virtual CFO?', 'A finance professional or team that manages your reporting, cash flow and planning on a retainer, without a full-time CFO on your payroll.'],
  ['Which businesses need this?', 'Startups, MSMEs and family businesses where the owner is making money decisions without timely numbers.'],
  ['Can you work with our accountant?', 'Yes. Your team can continue daily entries while we review the books and handle reporting and planning.'],
]

function VirtualCFO() {
  const [active, setActive] = useState(0)

  return (
    <div className="virtual-cfo">
      <header className="cfo-hero">
        <div className="cfo-wrap cfo-hero-grid">
          <div>
            <h1>A finance head for your business, without the full-time cost</h1>
            <p>Bookkeeping, monthly reports, cash flow and payroll, managed by a CA-led team so you can run the business.</p>
            <div className="cfo-actions">
              <a href="#contact" className="cfo-btn primary">Book a consultation</a>
              <a href="#/services" className="cfo-btn">View all services</a>
            </div>
          </div>
          <div className="cfo-wheel">
            <div className="cfo-orbit" />
            <div className="cfo-core" aria-live="polite">
              <h2>{wheel[active][0]}</h2>
              <p>{wheel[active][1]}</p>
            </div>
            {wheel.map(([name], i) => (
              <button
                type="button"
                key={name}
                className={`cfo-node n${i}`}
                aria-pressed={active === i}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </header>

      <section className="cfo-wrap cfo-section">
        <h2>What we do for you</h2>
        <div className="cfo-services">
          {services.map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cfo-band">
        <div className="cfo-wrap cfo-section">
          <h2>How we work</h2>
          <ol className="cfo-steps">
            {steps.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cfo-wrap cfo-section cfo-faq">
        <h2>Common questions</h2>
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>

      <section className="cfo-wrap cfo-cta">
        <h2>Want clear numbers every month?</h2>
        <p>Tell us how your accounts are handled today.</p>
        <a href="#contact" className="cfo-btn light">Book a consultation</a>
      </section>
    </div>
  )
}

export default VirtualCFO