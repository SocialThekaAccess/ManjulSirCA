import './Footer.css'

const year = new Date().getFullYear()
const PHONE = '+91 78374 48437'
const EMAIL = 'manjul.10.nagar@gmail.com'
const tel = `tel:${PHONE.replace(/\s/g, '')}`

const icon = (d, size = 18) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={d} fillRule="evenodd" /></svg>
)

const social = [
  ['Facebook', icon('M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z'), 'https://facebook.com'],
  ['X (Twitter)', icon('M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z'), 'https://x.com'],
  ['LinkedIn', icon('M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z'), 'https://linkedin.com'],
  ['Instagram', (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="6" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.5" cy="6.5" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  ), 'https://instagram.com'],
]
const mailIcon = icon('M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5z')
const phoneIcon = icon('M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02z')
const pinIcon = icon('M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z')
const links = [['Home', '/'], ['About', '/about'], ['Services', '#services'], ['Contact', '#contact']]
const services = ['Income Tax', 'GST', 'Audit & Assurance', 'Company & LLP', 'Accounting']

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-wrap">
        <div className="footer-cta">
          <h2>Have a tax or GST question?</h2>
          <a className="footer-call" href={tel}>Call {PHONE}</a>
        </div>

        <div className="footer-grid">
          <div>
            <h3>CA Manjul Nagar, FCA<span>*</span></h3>
            <p>Working Partner at M S Chambyal & Associates. Your trusted partner for Income Tax, GST, Audit, and Company Compliance services.</p>
            <div className="footer-social">
              {social.map(([name, mark, url]) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>{mark}</a>
              ))}
            </div>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul>
              {links.map(([name, url]) => <li key={name}><a href={url}>{name}</a></li>)}
            </ul>
          </div>

          <div>
            <h4>Services</h4>
            <ul>
              {services.map((name) => <li key={name}><a href="#services">{name}</a></li>)}
            </ul>
          </div>

          <div>
            <h4>Contact Info</h4>
            <ul>
              <li className="footer-info">{mailIcon}<a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li className="footer-info">{phoneIcon}<a href={tel}>{PHONE}</a></li>
              <li className="footer-info">{pinIcon}<span>Mumbai, Maharashtra, India</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} CA Manjul Nagar. All rights reserved.</p>
          <div>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer