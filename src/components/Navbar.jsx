import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

const servicesDropdown = [
  { id: 'indirect-tax-gst', name: 'Indirect Tax & GST', icon: '📊' },
  { id: 'direct-tax', name: 'Direct Tax', icon: '📈' },
  { id: 'audit-assurance', name: 'Audit & Assurance', icon: '🔍' },
  { id: 'startup-business', name: 'Startup & Business Setup', icon: '🚀' },
  { id: 'virtual-cfo', name: 'Virtual CFO & Outsourcing', icon: '💼' },
  { id: 'international-fema', name: 'International & FEMA', icon: '🌍' },
]

function Navbar({ path }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const isAbout = path === '/about'
  const isServices = path === '/services' || path.startsWith('/services/')

  const closeMenu = () => setIsMenuOpen(false)

  // Pehle Home page kholo, phir us section tak scroll karo
  const scrollToSection = (id) => (e) => {
    e.preventDefault()
    closeMenu()
    if (isAbout || isServices) window.location.hash = '/'
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-mark">FCA</span>
          <span className="logo-text">Manjul Nagar</span>
        </Link>

        {/* Menu */}
        <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <li>
            <Link to="/" className={!isAbout && !isServices ? 'active' : ''} onClick={closeMenu}>Home</Link>
          </li>
          <li>
            <Link to="/about" className={isAbout ? 'active' : ''} onClick={closeMenu}>About</Link>
          </li>
          <li className="dropdown">
            <Link to="/services" className={isServices ? 'active' : ''} onClick={closeMenu}>
              Services
              <span className="dropdown-arrow">▾</span>
            </Link>
            <div className="dropdown-menu">
              {servicesDropdown.map((service) => (
                <Link
                  key={service.id}
                  to={`/services/${service.id}`}
                  className="dropdown-item"
                  onClick={closeMenu}
                >
                  <span className="dropdown-icon">{service.icon}</span>
                  {service.name}
                </Link>
              ))}
            </div>
          </li>
        </ul>

        {/* Book A Call Button */}
        <a href="#contact" className="navbar-cta" onClick={scrollToSection('contact')}>Book A Call</a>

        {/* Mobile Hamburger */}
        <button
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar