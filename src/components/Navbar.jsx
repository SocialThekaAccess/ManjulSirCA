import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Navbar.css'

const FaHome = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6" />
  </svg>
)
const FaUser = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6" />
  </svg>
)
const FaThLarge = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />
  </svg>
)
const FaChevronDown = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 9l7 7 7-7" />
  </svg>
)
const FaPhoneAlt = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 4h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 6c0-1 1-2 2-2z" />
  </svg>
)

const servicesDropdown = [
  { id: 'indirect-tax-gst', name: 'Indirect Tax & GST' },
  { id: 'direct-tax', name: 'Direct Tax' },
  { id: 'audit-assurance', name: 'Audit & Assurance' },
  { id: 'startup-business', name: 'Startup & Business Setup' },
  { id: 'virtual-cfo', name: 'Virtual CFO & Outsourcing' },
  { id: 'international-fema', name: 'International & FEMA' },
]

function Navbar({ path = window.location.pathname }) {
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)

  const [fade, setFade] = useState(0) // 0 = saaf, 1 = gayab

  const [peek, setPeek] = useState(false) // hamburger dabane par navbar wapas

  // 400px scroll mein navbar dheere-dheere gayab hota hai
  useEffect(() => {
    const update = () => setFade(Math.min(window.scrollY / 400, 1))
    const onScroll = () => {
      update()
      setPeek(false)
      setIsMenuOpen(false)
      setIsServicesOpen(false)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // popup bahar click ya Escape se band hota hai
  useEffect(() => {
    if (!isServicesOpen) return
    const close = (e) => {
      if (e.type === 'keydown' ? e.key === 'Escape' : !e.target.closest('.dropdown')) {
        setIsServicesOpen(false)
      }
    }
    document.addEventListener('click', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('click', close)
      document.removeEventListener('keydown', close)
    }
  }, [isServicesOpen])

  const isAbout = path === '/about'
  const isServices = path === '/services' || path.startsWith('/services/')

  const closeMenu = () => {
    setIsMenuOpen(false)
    setIsServicesOpen(false)
  }

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleBookCall = (e) => {
    e.preventDefault()
    closeMenu()
    if (path === '/') {
      scrollToContact()
    } else {
      navigate('/')
      setTimeout(scrollToContact, 400)
    }
  }

  return (
    <>
    {fade === 1 && !peek && !isMenuOpen && (
      <button type="button" className={`nav-peek ${path !== '/' ? 'not-home' : ''}`} aria-label="Show navigation" onClick={() => setPeek(true)}>
        <span></span><span></span><span></span>
      </button>
    )}
    <nav
      className={`navbar ${path !== '/' ? 'not-home' : ''} ${fade === 1 && !isMenuOpen && !peek ? 'hidden' : ''}`}
      style={{ '--fade': isMenuOpen || peek ? 0 : fade }}
    >
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <div className="logo-icon">
            <span></span><span></span><span></span><i></i>
          </div>
          <div className="logo-content">
            <span className="logo-title">FCA Manjul Nagar</span>
            <span className="logo-subtitle">Chartered Accountant</span>
          </div>
        </Link>

        <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <li>
            <Link to="/" className={!isAbout && !isServices ? 'active' : ''} onClick={closeMenu}>
              <FaHome className="nav-icon" /> Home
            </Link>
          </li>
          <li>
            <Link to="/about" className={isAbout ? 'active' : ''} onClick={closeMenu}>
              <FaUser className="nav-icon" /> About
            </Link>
          </li>
          <li className={`dropdown ${isServicesOpen ? 'open' : ''}`}>
            <div className="services-nav">
              <Link
                to="/services"
                className={isServices ? 'active' : ''}
                aria-expanded={isServicesOpen}
                onClick={(e) => {
                  e.preventDefault()
                  setIsServicesOpen(!isServicesOpen)
                }}
              >
                <FaThLarge className="nav-icon" /> Services
              </Link>
              <button
                type="button"
                className="dropdown-toggle"
                aria-label="Toggle services dropdown"
                aria-expanded={isServicesOpen}
                onClick={() => setIsServicesOpen(!isServicesOpen)}
              >
                <FaChevronDown />
              </button>
            </div>

            <div className="dropdown-menu">
              <div className="dropdown-grid">
                {servicesDropdown.map((service) => (
                  <Link key={service.id} to={`/services/${service.id}`} className="dropdown-item" onClick={closeMenu}>
                    <span className="dropdown-name">{service.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </li>
        </ul>

        <a href="#contact" className="navbar-cta" onClick={handleBookCall}>
          <FaPhoneAlt />
          <span>Book A Call</span>
        </a>

        <button
          type="button"
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={() => {
            setIsMenuOpen(!isMenuOpen)
            setIsServicesOpen(false)
          }}
          aria-label="Toggle navigation"
          aria-expanded={isMenuOpen}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
    </>
  )
}

export default Navbar