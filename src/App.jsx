import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import IndirectTaxGST from './pages/services/IndirectTaxGST.jsx'
import DirectTax from './pages/services/DirectTax.jsx'
import AuditAssurance from './pages/services/AuditAssurance.jsx'
import StartupBusiness from './pages/services/StartupBusiness.jsx'
import VirtualCFO from './pages/services/VirtualCFO.jsx'
import InternationalFEMA from './pages/services/InternationalFEMA.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

function ScrollToTop() {
  const { pathname } = useLocation()
  
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  
  return null
}

function AppContent() {
  const location = useLocation()
  
  return (
    <>
      <Navbar path={location.pathname} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/indirect-tax-gst" element={<IndirectTaxGST />} />
          <Route path="/services/direct-tax" element={<DirectTax />} />
          <Route path="/services/audit-assurance" element={<AuditAssurance />} />
          <Route path="/services/startup-business" element={<StartupBusiness />} />
          <Route path="/services/virtual-cfo" element={<VirtualCFO />} />
          <Route path="/services/international-fema" element={<InternationalFEMA />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppContent />
    </BrowserRouter>
  )
}

export default App