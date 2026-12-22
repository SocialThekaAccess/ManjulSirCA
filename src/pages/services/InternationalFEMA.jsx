import './InternationalFEMA.css'

const services = [
  ['FEMA advisory and compounding', 'Transaction se pehle FEMA position check, aur purani delay ya default ke liye compounding application.'],
  ['Foreign remittance certification', 'Form 145 filing and CA certificate in Form 146 (earlier 15CA and 15CB) for payments abroad.'],
  ['RBI reporting', 'FC-GPR, FC-TRS, FLA return and Annual Performance Report, prepared and filed on time.'],
  ['FDI and overseas investment', 'Structuring and reporting for foreign money coming into India and Indian money invested abroad.'],
  ['International tax and DTAA', 'Treaty benefit, foreign tax credit and withholding tax advice so the same income is not taxed twice.'],
  ['Transfer pricing', 'Arm’s length study, documentation and accountant’s report for related-party dealings across borders.'],
  ['NRI tax services', 'Residential status, income tax return, lower TDS certificate and property sale matters.'],
  ['Repatriation of funds', 'Moving money out of your NRO account or sale proceeds, with the paperwork your bank asks for.'],
]

// General due dates under FEMA. Confirm for your case before publishing.
const deadlines = [
  ['FC-GPR', 'Shares issued to a foreign investor', 'Within 30 days of allotment'],
  ['FC-TRS', 'Shares transferred between resident and non-resident', 'Within 60 days'],
  ['FLA return', 'Companies and LLPs with foreign assets or liabilities', '15 July every year'],
  ['APR', 'Indian entities with overseas direct investment', '31 December every year'],
]

const steps = [
  ['Share your transaction', 'Tell us who is paying whom, how much and why.'],
  ['Get a clear opinion', 'We explain the FEMA route, tax impact and documents needed.'],
  ['We file and follow up', 'Certificates and returns are filed, and bank or RBI queries are answered.'],
]

const faqs = [
  ['Is a CA certificate needed for every foreign payment?', 'No. Form 146 is generally needed when a taxable payment to a non-resident crosses ₹5 lakh in the year and no order from the tax officer covers it. Some payments need no reporting at all.'],
  ['What if an RBI filing is already late?', 'Many delayed reports can be regularised with a late submission fee. Other contraventions may need compounding. We review the dates first and then suggest the route.'],
  ['Can an NRI send money from India abroad?', 'Yes. Balances in an NRO account can generally be repatriated up to USD 1 million per financial year, after taxes and with the required documents.'],
]

function InternationalFEMA() {
  return (
    <div className="international-fema">
      <header className="fema-hero">
        <div className="fema-wrap fema-hero-grid">
          <div>
            <h1>International tax and FEMA, handled before the bank asks</h1>
            <p>Paying abroad, raising foreign investment or managing NRI income? We get the certificates, RBI filings and tax position right.</p>
            <div className="fema-actions">
              <a href="#contact" className="fema-btn primary">Book a consultation</a>
              <a href="#/services" className="fema-btn">View all services</a>
            </div>
          </div>
          <aside className="fema-ledger">
            <h2>RBI filing dates to remember</h2>
            {deadlines.map(([form, who, when]) => (
              <div className="fema-row" key={form}>
                <strong>{form}</strong>
                <span>{who}</span>
                <em>{when}</em>
              </div>
            ))}
          </aside>
        </div>
      </header>

      <section className="fema-wrap fema-section">
        <h2>What we do for you</h2>
        <div className="fema-services">
          {services.map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="fema-band">
        <div className="fema-wrap fema-section">
          <h2>How we work</h2>
          <ol className="fema-steps">
            {steps.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="fema-wrap fema-section fema-faq">
        <h2>Common questions</h2>
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>

      <section className="fema-wrap fema-cta">
        <h2>Have a cross-border transaction coming up?</h2>
        <p>Talk to us before you send or receive the money.</p>
        <a href="#contact" className="fema-btn light">Book a consultation</a>
      </section>
    </div>
  )
}

export default InternationalFEMA