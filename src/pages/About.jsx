import './About.css'
import caImage from '../assets/CA image.avif'
import { useState, useEffect } from 'react'

const details = [
  ['Qualifications', ['Fellow Chartered Accountant (FCA), ICAI', 'Working Partner at M S Chambyal & Associates', 'Practicing since September 2018']],
  ['Areas of practice', ['Income Tax and GST', 'Audit and assurance', 'Company, LLP and ROC compliance']],
  ['How I work', ['A clear document checklist first', 'Status updates after every filing', 'Notices and representations handled personally']],
]

const journey = [
  ['September 2018', 'Qualified as a Chartered Accountant'],
  ['5th September 2018', 'Started independent practice'],
  ['Present', 'Working Partner at M S Chambyal & Associates'],
  ['Today', 'Supporting clients with tax, GST and audit work as FCA'],
]

function EyeArt() {
  return (
    <svg className="vm-art" viewBox="0 0 240 300" aria-hidden="true">
      <defs>
        <linearGradient id="vmGoldA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0c2" />
          <stop offset="0.5" stopColor="#d4ab5c" />
          <stop offset="1" stopColor="#8a6420" />
        </linearGradient>
      </defs>
      <g fill="#2b4a80" opacity="0.6">
        <rect x="125" y="95" width="18" height="60" />
        <rect x="152" y="70" width="18" height="85" />
        <rect x="179" y="45" width="18" height="110" />
      </g>
      <g fill="none" stroke="#d4ab5c" opacity="0.35">
        <circle cx="120" cy="165" r="105" />
        <circle cx="120" cy="165" r="80" />
        <path d="M120 45V285M5 165H235" />
      </g>
      <path d="M22 165Q120 75 218 165Q120 255 22 165Z" fill="#dce6f7" fillOpacity="0.18" stroke="#eef3ff" strokeWidth="5" />
      <circle cx="120" cy="165" r="43" fill="url(#vmGoldA)" />
      <circle cx="120" cy="165" r="30" fill="#061a40" />
      <circle cx="120" cy="165" r="20" fill="url(#vmGoldA)" />
      <circle cx="120" cy="165" r="12" fill="#020a1c" />
      <circle cx="113" cy="157" r="5" fill="#fff" />
      <ellipse cx="120" cy="170" rx="115" ry="38" fill="none" stroke="url(#vmGoldA)" strokeWidth="3" transform="rotate(-18 120 170)" />
    </svg>
  )
}

function CompassArt() {
  return (
    <svg className="vm-art" viewBox="0 0 240 300" aria-hidden="true">
      <defs>
        <linearGradient id="vmGoldB" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbe6b0" />
          <stop offset="0.5" stopColor="#d4ab5c" />
          <stop offset="1" stopColor="#96702a" />
        </linearGradient>
      </defs>
      <g fill="url(#vmGoldB)" opacity="0.4">
        <rect x="100" y="130" width="18" height="50" />
        <rect x="128" y="108" width="18" height="72" />
        <rect x="156" y="84" width="18" height="96" />
        <rect x="184" y="56" width="18" height="124" />
      </g>
      <path d="M20 150Q120 125 196 38" fill="none" stroke="url(#vmGoldB)" strokeWidth="6" strokeLinecap="round" />
      <path d="M214 18L207 56L177 30Z" fill="url(#vmGoldB)" />
      <ellipse cx="120" cy="223" rx="108" ry="60" fill="#96702a" />
      <ellipse cx="120" cy="210" rx="108" ry="60" fill="url(#vmGoldB)" />
      <ellipse cx="120" cy="210" rx="92" ry="49" fill="#061a40" />
      <ellipse cx="120" cy="210" rx="78" ry="41" fill="#fbf3e2" />
      <path d="M120 172L129 204L186 210L129 216L120 248L111 216L54 210L111 204Z" fill="url(#vmGoldB)" />
      <path d="M178 180L126 217L114 204Z" fill="#0d2a5c" />
      <path d="M62 240L114 204L126 217Z" fill="#96702a" />
      <circle cx="120" cy="210" r="9" fill="url(#vmGoldB)" />
    </svg>
  )
}

function About() {
  const [showFloatingMenu, setShowFloatingMenu] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowFloatingMenu(true)
      } else {
        setShowFloatingMenu(false)
        setMenuOpen(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => {
    setMenuOpen(!menuOpen)
    // Toggle navbar menu
    const navbarMenu = document.querySelector('.navbar-menu')
    if (navbarMenu) {
      navbarMenu.classList.toggle('active')
    }
  }

  return (
    <div className="about about-page">
      {/* Floating Menu Button */}
      <button 
        className={`floating-menu-btn ${showFloatingMenu ? 'show' : ''} ${menuOpen ? 'active' : ''}`}
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <section className="about-intro">
        <img
          className="about-photo"
          src={caImage}
          alt="FCA Manjul Nagar"
        />
        <div>
          <h1>Hello, I'm FCA Manjul Nagar</h1>
          <p className="about-lead">
            I am a Working Partner at M S Chambyal & Associates and a practising Fellow Chartered Accountant, 
            working with individuals, businesses and startups on tax, audit and compliance since September 2018.
          </p>
          <p>
            Most people do not want to become tax experts. They want to know
            what is due, what to send and where their filing stands. My job is
            to answer those questions in plain language.
          </p>
          <p>
            As a Working Partner at M S Chambyal & Associates, I work with a team 
            dedicated to simplifying finance and empowering growth. Our firm offers a 
            multidisciplinary practice providing comprehensive services in Taxation, 
            Regulatory matters, Audit & Assurance, and Bookkeeping & Consultancy across 
            both direct and indirect taxation, as well as international taxation.
          </p>
          <p>
            My approach is simple: keep the accounts clean, stay ahead of
            deadlines and explain each step before we take it. We work closely with clients 
            to develop tax-efficient solutions while ensuring full compliance with applicable laws.
          </p>
          <p className="about-sign">
            <strong>Manjul Nagar, FCA</strong>
            <span>Working Partner, M S Chambyal & Associates</span>
          </p>
          <a className="about-btn" href="mailto:manjul.10.nagar@gmail.com">Write to me</a>
        </div>
      </section>

      <section className="about-details">
        {details.map(([title, items]) => (
          <div key={title}>
            <h2>{title}</h2>
            <ul>
              {items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </section>

      <section className="about-journey">
        <h2>My journey</h2>
        <ol>
          {journey.map(([year, text]) => (
            <li key={text}>
              <strong>{year}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-firm">
        <h2>About M S Chambyal & Associates</h2>
        <div className="firm-content">
          <p>
            <strong>M S Chambyal & Associates (Chartered Accountants)</strong> was constituted and registered 
            with the Institute of Chartered Accountants of India, New Delhi, in <strong>1981</strong> under the 
            Chartered Accountants Act, 1949. From a modest beginning as a proprietorship firm, we have grown 
            into a partnership firm with five partners and a presence across all the states of North India.
          </p>
          <p>
            Over the years, we have emerged as a leading consulting firm in North India, comprising Chartered 
            Accountants, Information System Auditors, Forensic Auditors, Anti-money Laundering Experts, Concurrent 
            Auditors, Valuers, Certified Social Auditors, and Certified GST Practitioners.
          </p>
          <p>
            MSCA (M S Chambyal and Associates) is your trusted business consultant for growth and development. 
            We assist our clients in making informed decisions from the inception of any business idea and help 
            them operate effectively throughout the entire business cycle. Our team of professionals serves clients 
            worldwide, helping them navigate the complex tax and business ecosystems prevalent in various 
            geographical locations.
          </p>
          <p>
            With more than <strong>four decades of experience and expertise</strong>, we develop, implement, and 
            monitor strategies for the ever-growing Indian market. Since our inception, we have garnered a 
            substantial customer base, both domestic and international, serving some of the most renowned 
            organizations and corporations.
          </p>
          
          <div className="firm-locations">
            <h3>Our Presence</h3>
            <p>
              <strong>Headquartered in Chandigarh</strong>, with regional offices in Himachal Pradesh, 
              Haryana, and Punjab.
            </p>
          </div>

          <div className="vm">
            <p className="vm-kicker">Our Purpose</p>
            <h2>Our Vision <em>&amp;</em> Mission</h2>
            <p className="vm-sub">Guided by a commitment to excellence, driven by a passion for growth.</p>

            <div className="vm-grid">
              <div className="vm-card vm-dark">
                <EyeArt />
                <div>
                  <h3>Our <em>Vision</em></h3>
                  <p>
                    Our vision is to provide a <strong>ONE-STOP SOLUTION</strong> for all your financial goals and
                    business modeling needs, ensuring comprehensive support for business growth. We aim to deliver
                    expertise across various fields, including Audit &amp; Assurance, Taxation, Legal, Investments, and
                    exploring new business opportunities. Our goal is to maintain compliance and drive value wherever
                    you do business. By leveraging technology to our advantage, we strive to make significant
                    contributions that help our clients drive growth.
                  </p>
                </div>
              </div>

              <div className="vm-card vm-light">
                <CompassArt />
                <div>
                  <h3>Our <em>Mission</em></h3>
                  <p>
                    The mission of M S Chambyal &amp; Associates is to harness technological advancements, especially
                    in the accounting and financial sectors, to deliver innovative solutions. By integrating new
                    technology into our clients' business models, we keep them far ahead of their competitors. We
                    aim to be a trailblazer by providing quality services without compromising our integrity and high
                    standards. Our goal is to become the most trusted and valued name as your{' '}
                    <strong>Business Advisors for Growth</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="firm-services-intro">
            Our firm specializes in four core verticals:
          </p>
          <ul className="firm-services">
            <li><strong>Taxation:</strong> Comprehensive services in direct and indirect taxation, including Income Tax, GST, and international taxation matters</li>
            <li><strong>Regulatory:</strong> Company law compliance, ROC filings, and regulatory advisory services</li>
            <li><strong>Audit & Assurance:</strong> Statutory audits, tax audits, internal audits, and assurance services</li>
            <li><strong>Bookkeeping & Consultancy:</strong> End-to-end accounting, financial reporting, and business advisory services</li>
          </ul>
          
          <p>
            We are proud to be a member of the prestigious <strong>Institute of Chartered Accountants of India</strong> 
            and are committed to upholding and enhancing the dignity, integrity, and reputation of our profession 
            to the highest levels. At MSCA, we are dedicated to providing exceptional service and value to our 
            clients, ensuring their success and growth in a constantly evolving business landscape.
          </p>

          <p>
            As a Working Partner, I lead client engagements with a focus on creating value through simplified 
            compliance and tax-efficient solutions. Our team of expert professionals works collaboratively with 
            clients to ensure timely filings, transparent communication, and strategic financial guidance.
          </p>

          <div className="firm-link">
            <a href="https://camschambyal.com/" target="_blank" rel="noopener noreferrer" className="firm-website-btn">
              Visit M S Chambyal & Associates Website →
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About