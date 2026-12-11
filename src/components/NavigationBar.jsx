import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import Container from 'react-bootstrap/Container'
import Navbar from 'react-bootstrap/Navbar'
import Nav from 'react-bootstrap/Nav'
import navigation from '../data/navigation.js'
import profile from '../data/profile.js'
import ThemeToggle from './ThemeToggle.jsx'

/*
 * Navigatiebalk bovenaan elke pagina.
 * - Nav.Link wordt gerenderd "as={NavLink}", zodat de links via React Router
 *   werken (geen volledige pagina-refresh) en de actieve pagina een
 *   "active" class krijgt.
 * - Op mobiel klapt het menu in; na een klik op een link klapt het weer dicht.
 */
function NavigationBar() {
  const [open, setOpen] = useState(false)
  const sluit = () => setOpen(false)

  return (
    <Navbar expand="md" sticky="top" expanded={open} onToggle={setOpen} className="border-bottom">
      <Container>
        <Navbar.Brand as={Link} to="/" onClick={sluit} className="fw-bold">
          <span className="text-gradient">{profile.voornaam}</span>
          <span className="text-body-secondary">.dev</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="hoofdmenu" />

        <Navbar.Collapse id="hoofdmenu">
          <Nav className="ms-auto align-items-md-center gap-md-2">
            {navigation.map((item) => (
              <Nav.Link key={item.to} as={NavLink} to={item.to} end={item.end} onClick={sluit}>
                {item.label}
              </Nav.Link>
            ))}
            <div className="mt-2 mt-md-0 ms-md-2">
              <ThemeToggle />
            </div>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default NavigationBar
