import ChatForm from '../components/ChatForm.jsx'
import heroImg from '../assets/CA image.avif'
import discussImg from '../assets/Discuss.png'
import sharedocsImg from '../assets/Sharedocuments.png'
import completionImg from '../assets/Final Filing Confirmation.png'
import './Home.css'

const services = [
  ['Income Tax', 'Return filing, tax planning and replies to tax notices.'],
  ['GST', 'Registration, periodic returns and reconciliation.'],
  ['Audit & Assurance', 'Statutory, tax and internal audits.'],
  ['Company & LLP', 'Incorporation, ROC filings and compliance.'],
  ['Accounting', 'Bookkeeping, balance sheets and financial reports.'],
]

const steps = [
  ['Discuss', 'Every engagement starts with a conversation. Tell us your requirements and questions, so we understand what needs to be done.', discussImg],
  ['Share documents', 'You receive a clear checklist of the documents needed, so you know exactly what to send and nothing gets missed.', sharedocsImg],
  ['Completion', 'We complete the work and the filing. After that, you get updates along with your records.', completionImg],
]

const ChatIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z" />
  </svg>
)

// hero ke 4 cards: naam aur icon ka path
const highlights = [
  ['Income Tax', 'M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01'],
  ['GST Compliance', 'M5 21v-6M11 21v-9M17 21v-12M4 10l6-6 3 3 7-5M15 2h5v5'],
  ['Audit & Assurance', 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5'],
  ['Company Compliance', 'M6 3h9l4 4v14H6zM9 9h5M9 13h7M9 17l2 2 4-4'],
]

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <p className="role">FCA (Fellow Chartered Accountant)</p>
          <h1>
            Your Books in Order <br />
            <span className="mark">Your <em>Filings</em></span> on Time
          </h1>
          <p className="lead">
            Income tax, GST, audit, company compliance and accounting,
            handled with a clear checklist and regular updates.
          </p>
          <ul className="highlights">
            {highlights.map(([name, path]) => (
              <li key={name}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg>
                {name}
              </li>
            ))}
          </ul>
          <div className="actions">
            <a className="btn" href="#contact">Contact Us Today!</a>
            <a className="btn" href="https://wa.me/917837448437" target="_blank" rel="noopener noreferrer">
              <ChatIcon className="wa-icon" />
              Reach Us on WhatsApp
            </a>
          </div>
        </div>

        <div className="hero-photo">
          <img
            src={heroImg}
            alt="CA Manjul Nagar"
            onError={(e) => { e.currentTarget.style.display = 'none' }}
          />
        </div>
        <p className="motto">Plan.<br />Comply.<br />Grow.</p>
      </section>

      <section id="services" className="services">
        <h2>Services</h2>
        <p className="sub">What we do</p>
        <ul>
          {services.map(([name, text]) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        <a className="btn" href="#contact">Ask us</a>
      </section>

      <section className="journey">
        <div className="journey-side">
          <h2>From Documents to Filing</h2>
          <a className="btn" href="#services">Explore Services</a>
        </div>
        <ol>
          {steps.map(([name, text, image], i) => (
            <li key={name} style={{ top: `${100 + i * 24}px` }}>
              <div className="journey-image" aria-hidden="true">
                <span>{i + 1}</span>
                <img src={image} alt="" onError={(e) => { e.currentTarget.style.display = 'none' }} />
              </div>
              <h3>{name}</h3>
              <p>{text}</p>
              <a className="more" href="#contact">Get started <b>→</b></a>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact" className="contact">
        <div className="contact-info">
          <h2>Get in touch</h2>
          <p>Answer a few quick questions and send us your query.</p>
          <ul className="perks">
            <li>A clear checklist of the documents needed</li>
            <li>Updates after your filing</li>
            <li>Your records shared with you</li>
          </ul>
          <div className="tags">
            {services.map(([name]) => <span key={name}>{name}</span>)}
          </div>
        </div>
        <ChatForm services={services.map(([name]) => name)} />
      </section>
    </div>
  )
}

export default Home