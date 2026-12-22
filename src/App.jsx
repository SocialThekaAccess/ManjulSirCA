import { useEffect, useState } from 'react'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import { go } from './router.js'
import './App.css'

const year = new Date().getFullYear()

const routes = {
  '/': Home,
  '/about': About,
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

  const Page = routes[path] ?? Home

  return (
    <>
      <nav id="navbar">
        <a
          className="brand"
          href="#/"
          onClick={() => go('/')}
        >
          Manjul Sir CA
        </a>
        <ul>
          <li>
            <a
              href="#/"
              className={path === '/' ? 'active' : undefined}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#/about"
              className={path === '/about' ? 'active' : undefined}
            >
              About
            </a>
          </li>
        </ul>
      </nav>

      <main>
        <Page />
      </main>

      <footer id="footer">
        <p>© {year} CA Manjul Nagar. All rights reserved.</p>
      </footer>
    </>
  )
}

export default App
