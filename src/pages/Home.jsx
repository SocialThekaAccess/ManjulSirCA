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

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <p className="role">FCA (Fellow Chartered Accountant)</p>
          <h1>Your Books in Order <br /> Your Filings on Time</h1>
          <p className="lead">
            Income tax, GST, audit, company compliance and accounting,
            handled with a clear checklist and regular updates.
          </p>
          <div className="actions">
            <a className="btn" href="#contact">Contact Us Today!</a>
            <a className="btn" href="https://wa.me/917837448437" target="_blank" rel="noopener noreferrer">
              Reach Us on WhatsApp
            </a>
          </div>
        </div>

        <div className="hero-photo">
          <span>Photo</span>
          <img
            src={heroImg}
            alt="CA Manjul Nagar"
            onError={(e) => { e.currentTarget.style.display = 'none' }}
          />
        </div>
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