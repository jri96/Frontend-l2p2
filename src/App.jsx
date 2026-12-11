import { Outlet } from 'react-router'
import NavigationBar from './components/NavigationBar.jsx'
import Footer from './components/Footer.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'

/*
 * Layout van de hele website.
 * Elke pagina krijgt dezelfde navigatiebalk en footer;
 * de pagina zelf komt op de plek van <Outlet />.
 */
function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <ScrollToTop />
      <NavigationBar />

      <main className="flex-grow-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default App
