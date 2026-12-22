import { useEffect, useState } from 'react'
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

const routes = {
  '/': Home,
  '/about': About,
  '/services': Services,
  '/services/indirect-tax-gst': IndirectTaxGST,
  '/services/direct-tax': DirectTax,
  '/services/audit-assurance': AuditAssurance,
  '/services/startup-business': StartupBusiness,
  '/services/virtual-cfo': VirtualCFO,
  '/services/international-fema': InternationalFEMA,
}

function App() {
  const [path, setPath] = useState(
    () => window.location.hash.replace(/^#/, '') || '/',
  )

  useEffect(() => {
    const onHashChange = () =>
      setPath(window.location.hash.replace(/^#/, '') || '/')
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    document.title =
      path === '/about'
        ? 'About | CA Manjul Nagar'
        : 'CA Manjul Nagar | Chartered Accountant'
  }, [path])

  // Check if it's a service detail page
  const Page = routes[path] ?? Home

  return (
    <>
      <Navbar path={path} />

      <main>
        <Page />
      </main>

      <Footer />
    </>
  )
}

export default App