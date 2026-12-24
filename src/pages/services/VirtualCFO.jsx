import { Link, useNavigate } from 'react-router-dom'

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
  ['Books', 'Entries and bank reconciliation kept up to date.', 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11M9 8h6'],
  ['Reports', 'A monthly MIS that shows profit and cash.', 'M4 20h16M7 17v-5M12 17V7M17 17v-8'],
  ['Cash flow', 'Know what is due before it is due.', 'M4 8h14l-4-4M20 16H6l4 4'],
  ['Compliance', 'GST, TDS and payroll on schedule.', 'M12 3l8 3v5c0 5-3 8-8 10-5-2-8-5-8-10V6zM8 12l3 3 5-6'],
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

const css = `
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap');

.virtual-cfo {
  --navy: #0b1f4d;
  --blue: #1d4ed8;
  --text: #4b5568;
  --line: #dbe2f0;
  --tint: #f3f6fc;
  background: #fff;
  color: var(--text);
  font-family: 'Montserrat', system-ui, sans-serif;
  text-align: left;
  line-height: 1.65;
}

.virtual-cfo *, .virtual-cfo *::before { box-sizing: border-box; }

.virtual-cfo :is(h1, h2, h3) {
  font-family: 'Montserrat', system-ui, sans-serif;
  color: var(--navy);
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin: 0;
}

.virtual-cfo p { margin: 0; }
.cfo-wrap { max-width: 1120px; margin: 0 auto; padding-inline: 24px; }
.cfo-section { padding-block: 80px; }
.virtual-cfo .cfo-section > h2 { font-size: 2rem; font-weight: 800; margin-bottom: 36px; }

.cfo-hero { background: var(--tint); padding: 150px 0 80px; border-bottom: 1px solid var(--line); }
.cfo-hero-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 56px; align-items: center; }
.virtual-cfo .cfo-hero h1 { font-size: clamp(2.1rem, 4vw, 3.2rem); font-weight: 800; }
.virtual-cfo .cfo-hero p { margin: 22px 0 32px; font-size: 1.1rem; max-width: 34rem; }
.cfo-actions { display: flex; flex-wrap: wrap; gap: 14px; }

.virtual-cfo a.cfo-btn {
  display: inline-block;
  padding: 14px 28px;
  border: 2px solid var(--navy);
  border-radius: 8px;
  color: var(--navy);
  font-weight: 700;
  text-decoration: none;
  text-align: center;
}
.virtual-cfo a.cfo-btn.primary { background: var(--blue); border-color: var(--blue); color: #fff; }
.virtual-cfo a.cfo-btn.light { background: #fff; border-color: #fff; color: var(--navy); }
.virtual-cfo a.cfo-btn:hover { box-shadow: 0 8px 20px rgba(11, 31, 77, 0.25); }
.virtual-cfo :is(a, summary):focus-visible { outline: 3px solid #f59e0b; outline-offset: 3px; }


.cfo-services { display: grid; grid-template-columns: 1fr 1fr; column-gap: 56px; }
.cfo-services article { padding: 26px 0; border-top: 2px solid var(--line); }
.virtual-cfo h3 { font-size: 1.1rem; margin-bottom: 8px; }

.cfo-band { background: var(--tint); }
.cfo-steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; list-style: none; padding: 0; margin: 0; counter-reset: step; }
.cfo-steps li { counter-increment: step; }
.cfo-steps li::before { content: counter(step); display: grid; place-items: center; width: 44px; height: 44px; margin-bottom: 18px; border-radius: 50%; background: var(--navy); color: #fff; font-weight: 700; }

.cfo-faq { max-width: 860px; }
.cfo-faq details { border-bottom: 1px solid var(--line); padding: 20px 0; }
.cfo-faq summary { cursor: pointer; font-weight: 700; color: var(--navy); }
.virtual-cfo .cfo-faq details p { margin-top: 12px; }

.cfo-cta { background: var(--navy); border-radius: 16px; padding-block: 56px; margin-bottom: 80px; text-align: center; }
.virtual-cfo .cfo-cta h2 { color: #fff; font-size: 1.8rem; }
.virtual-cfo .cfo-cta p { color: #cdd7ee; margin: 14px 0 28px; }

/* Hero: compact, navy */
.virtual-cfo .cfo-hero { background: radial-gradient(circle at 85% 20%, #1c3f94 0%, var(--navy) 60%); padding: 40px 0 48px; border: 0; }
.virtual-cfo .cfo-hero-grid { gap: 48px; }
.virtual-cfo .cfo-hero h1 { color: #fff; font-size: clamp(2rem, 3.2vw, 2.75rem); }
.virtual-cfo .cfo-hero p { color: #cdd7ee; font-size: 1rem; margin: 16px 0 26px; }
.virtual-cfo .cfo-hero a.cfo-btn { border-color: #fff; color: #fff; padding: 12px 22px; }
.virtual-cfo .cfo-hero a.cfo-btn.primary { background: #fff; color: var(--navy); }

@media (max-width: 800px) {
  .virtual-cfo .cfo-hero { padding: 32px 0 40px; }
  .cfo-hero-grid, .cfo-services, .cfo-steps { grid-template-columns: 1fr; }
  .cfo-section { padding-block: 56px; }
  .cfo-cta { border-radius: 0; margin-bottom: 0; }
}

/* ===== Navy + gold theme ===== */
main:has(.virtual-cfo) { padding-top: 0 !important; }
.virtual-cfo { --navy: #0b1d3a; --blue: #0b1d3a; --line: #eadfc6; --tint: #fbf6ec; }
.virtual-cfo .cfo-hero { background: #fbf7f0; padding: 120px 0 64px; }
.virtual-cfo .cfo-kicker { display: flex; align-items: center; gap: 14px; margin-bottom: 14px; color: #a97f2c; font-size: 0.8rem; font-weight: 600; letter-spacing: 0.3em; text-transform: uppercase; }
.cfo-kicker::before { content: ''; width: 56px; height: 2px; background: #d4ab5c; }
.virtual-cfo .cfo-hero h1 { color: #0b1d3a; }
.cfo-hero h1 em { font-style: normal; color: #c2933f; }
.virtual-cfo .cfo-hero p { color: #56616b; }
.virtual-cfo .cfo-btn { display: inline-block; padding: 13px 26px; border: 2px solid #0b1d3a; border-radius: 50px; background: transparent; color: #0b1d3a; font: 700 1rem 'Montserrat', system-ui, sans-serif; text-decoration: none; cursor: pointer; }
.virtual-cfo .cfo-actions .cfo-btn.primary, .virtual-cfo .cfo-cta .cfo-btn { background: linear-gradient(135deg, #f6d48f, #dcae58); border-color: #dcae58; color: #0b1d3a; }
.virtual-cfo .cfo-actions .cfo-btn:not(.primary) { border-color: #0b1d3a; color: #0b1d3a; }
.virtual-cfo a.cfo-btn { border-radius: 50px; }
.cfo-services { gap: 20px; }
.cfo-services article { padding: 24px; border: 1px solid #eadfc6; border-top: 5px solid #d4ab5c; border-radius: 18px; box-shadow: 0 10px 24px rgba(11, 29, 58, 0.07); }
.cfo-steps li::before { border: 2px solid #d4ab5c; color: #f1cd88; }
.virtual-cfo .cfo-cta { background: linear-gradient(150deg, #122a52, #081530); border: 1px solid #d4ab5c; }
.cfo-growth { position: relative; width: 100%; max-width: 500px; height: 440px; margin: 0 auto; }
.cfo-curve { position: absolute; inset: 0; width: 100%; height: 100%; }
.cfo-growth ul { list-style: none; margin: 0; padding: 0; }
.cfo-growth li { position: absolute; width: 25%; display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; }
.cfo-growth li:nth-child(1) { left: 0; top: calc(71% - 28px); }
.cfo-growth li:nth-child(2) { left: 25%; top: calc(52% - 28px); }
.cfo-growth li:nth-child(3) { left: 50%; top: calc(33% - 28px); }
.cfo-growth li:nth-child(4) { left: 75%; top: calc(14% - 28px); }
.cfo-dot { width: 56px; height: 56px; flex-shrink: 0; display: grid; place-items: center; border-radius: 50%; background: #0b1d3a; color: #f1cd88; border: 3px solid #d4ab5c; box-shadow: 0 0 0 7px #fbf7f0, 0 12px 24px rgba(11, 29, 58, 0.25); transition: translate 0.25s; }
.cfo-dot svg { width: 24px; height: 24px; }
.cfo-growth li:hover .cfo-dot { translate: 0 -5px; }
.cfo-climber { position: absolute; z-index: 2; width: 46px; height: 62px; left: 87.5%; top: calc(14% - 33px); translate: -50% -100%; pointer-events: none; animation: cfo-climb 9s ease-in-out infinite; }
.cfo-climber svg { width: 100%; height: 100%; overflow: visible; }
.cfo-leg { transform-origin: 22px 38px; animation: cfo-step 0.6s ease-in-out infinite alternate; }
.cfo-leg-b { animation-direction: alternate-reverse; }
@keyframes cfo-climb {
  0% { left: 2%; top: 80%; opacity: 0; }
  6% { opacity: 1; }
  12%, 18% { left: 12.5%; top: calc(71% - 33px); }
  24% { left: 25%; top: 61.5%; }
  32%, 38% { left: 37.5%; top: calc(52% - 33px); }
  44% { left: 50%; top: 42.5%; }
  52%, 58% { left: 62.5%; top: calc(33% - 33px); }
  64% { left: 75%; top: 23.5%; }
  72%, 94% { left: 87.5%; top: calc(14% - 33px); opacity: 1; }
  100% { left: 87.5%; top: calc(14% - 33px); opacity: 0; }
}
@keyframes cfo-step { from { rotate: -14deg; } to { rotate: 14deg; } }
@media (prefers-reduced-motion: reduce) { .cfo-climber, .cfo-leg { animation: none; } }
.virtual-cfo .cfo-growth h3 { font-size: 0.98rem; margin: 0; }
.virtual-cfo .cfo-hero .cfo-growth p { margin: 2px 0 0; padding: 0 4px; font-size: 0.74rem; line-height: 1.45; }
@media (max-width: 800px) {
  .cfo-growth { height: auto; }
  .cfo-curve, .cfo-climber { display: none; }
  .cfo-growth ul { display: grid; gap: 24px; }
  .cfo-growth li, .cfo-growth li:nth-child(n) { position: relative; inset: auto; width: auto; flex-direction: row; align-items: center; gap: 18px; text-align: left; }
  .cfo-growth li:not(:last-child)::after { content: ''; position: absolute; left: 27px; top: calc(50% + 28px); height: 24px; width: 2px; background: #d4ab5c; }
  .virtual-cfo .cfo-hero .cfo-growth p { font-size: 0.82rem; }
  .virtual-cfo .cfo-hero { padding: 84px 0 40px; }
  .virtual-cfo .cfo-cta { margin: 0 16px 40px; border-radius: 16px; }
  .cfo-kicker::before { width: 36px; }
}

/* Banda jahan pahunche, wahi step dikhe */
@media (min-width: 801px) and (prefers-reduced-motion: no-preference) {
  .cfo-growth li:nth-child(1) { animation: cfo-show-1 9s ease-out infinite; }
  .cfo-growth li:nth-child(2) { animation: cfo-show-2 9s ease-out infinite; }
  .cfo-growth li:nth-child(3) { animation: cfo-show-3 9s ease-out infinite; }
  .cfo-growth li:nth-child(4) { animation: cfo-show-4 9s ease-out infinite; }
}
@keyframes cfo-show-1 {
  0%, 6% { opacity: 0; translate: 0 18px; }
  12%, 94% { opacity: 1; translate: 0 0; }
  100% { opacity: 0; translate: 0 0; }
}
@keyframes cfo-show-2 {
  0%, 25% { opacity: 0; translate: 0 18px; }
  32%, 94% { opacity: 1; translate: 0 0; }
  100% { opacity: 0; translate: 0 0; }
}
@keyframes cfo-show-3 {
  0%, 45% { opacity: 0; translate: 0 18px; }
  52%, 94% { opacity: 1; translate: 0 0; }
  100% { opacity: 0; translate: 0 0; }
}
@keyframes cfo-show-4 {
  0%, 65% { opacity: 0; translate: 0 18px; }
  72%, 94% { opacity: 1; translate: 0 0; }
  100% { opacity: 0; translate: 0 0; }
}
`

function VirtualCFO() {
  const navigate = useNavigate()

  // Home page par jaakar contact section tak scroll (Book A Call jaisa)
  const goContact = () => {
    navigate('/')
    setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 400)
  }


  return (
    <div className="virtual-cfo">
      <style>{css}</style>
      <header className="cfo-hero">
        <div className="cfo-wrap cfo-hero-grid">
          <div>
            <span className="cfo-kicker">Virtual CFO</span>
            <h1>A finance head for your business, without the <em>full-time cost</em></h1>
            <p>Bookkeeping, monthly reports, cash flow and payroll, managed by a CA-led team so you can run the business.</p>
            <div className="cfo-actions">
              <button type="button" className="cfo-btn primary" onClick={goContact}>Book a consultation</button>
              <Link to="/services" className="cfo-btn">View all services</Link>
            </div>
          </div>
          <div className="cfo-growth">
            <svg className="cfo-curve" viewBox="0 0 500 440" preserveAspectRatio="none" aria-hidden="true">
              <g fill="#d4ab5c" opacity="0.12">
                <rect x="40" y="380" width="46" height="60" rx="6" />
                <rect x="165" y="296" width="46" height="144" rx="6" />
                <rect x="290" y="212" width="46" height="228" rx="6" />
                <rect x="415" y="128" width="46" height="312" rx="6" />
              </g>
              <path d="M10 352C35 342 45 328 63 312S150 250 188 228 275 166 313 144 405 82 438 60 475 30 494 14" fill="none" stroke="#d4ab5c" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <div className="cfo-climber" aria-hidden="true">
              <svg viewBox="0 0 48 64" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <g stroke="#0b1d3a" strokeWidth="5">
                  <path className="cfo-leg cfo-leg-a" d="M22 38L18 50L14 61" />
                  <path className="cfo-leg cfo-leg-b" d="M22 38L31 47L31 61" />
                  <path d="M26 21L22 38" strokeWidth="9" />
                  <path d="M25 24L35 32L42 27" strokeWidth="4" />
                  <path d="M25 24L15 30L13 39" strokeWidth="4" />
                </g>
                <circle cx="29" cy="10" r="7.5" fill="#0b1d3a" />
                <path d="M27 20L24 33" stroke="#d4ab5c" strokeWidth="2.5" />
                <rect x="6" y="38" width="14" height="11" rx="2" fill="#d4ab5c" />
                <path d="M10 38v-3h6v3" stroke="#96702a" strokeWidth="2" />
              </svg>
            </div>
            <ul>
              {wheel.map(([name, text, icon]) => (
                <li key={name}>
                  <span className="cfo-dot">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={icon} />
                    </svg>
                  </span>
                  <div>
                    <h3>{name}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ul>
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
        <button type="button" className="cfo-btn light" onClick={goContact}>Book a consultation</button>
      </section>
    </div>
  )
}

export default VirtualCFO