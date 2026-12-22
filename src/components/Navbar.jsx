import { useState } from 'react'
import './Navbar.css'

function Navbar({ path }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const isAbout = path === '/about'

  const closeMenu = () => setIsMenuOpen(false)

  // Pehle Home page kholo, phir us section tak scroll karo
  const scrollToSection = (id) => (e) => {
    e.preventDefault()
    closeMenu()
    if (isAbout) window.location.hash = '/'
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }, 100)
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <a href="#/" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-mark">CA</span>
          <span className="logo-text">Manjul Nagar</span>
        </a>

        {/* Menu */}
        <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <li>
            <a href="#/" className={isAbout ? '' : 'active'} onClick={closeMenu}>Home</a>
          </li>
          <li>
            <a href="#/about" className={isAbout ? 'active' : ''} onClick={closeMenu}>About</a>
          </li>
          <li>
            <a href="#services" onClick={scrollToSection('services')}>Services</a>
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