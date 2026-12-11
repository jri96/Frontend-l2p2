import { Link } from 'react-router'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Nav from 'react-bootstrap/Nav'
import navigation from '../data/navigation.js'
import profile from '../data/profile.js'
import SocialLinks from './SocialLinks.jsx'

// Het huidige jaar voor de copyright-regel
const jaar = new Date().getFullYear()

/* Footer onderaan elke pagina */
function Footer() {
  return (
    <footer className="bg-body-tertiary py-5 mt-5">
      <Container>
        <Row className="gy-4 align-items-center">
          <Col md={5}>
            <h2 className="h5 mb-1">{profile.naam}</h2>
            <p className="text-body-secondary mb-0">{profile.opleiding}</p>
          </Col>

          <Col md={4}>
            <Nav className="flex-wrap">
              {navigation.map((item) => (
                <Nav.Link key={item.to} as={Link} to={item.to} className="ps-0 pe-3 text-body-secondary">
                  {item.label}
                </Nav.Link>
              ))}
            </Nav>
          </Col>

          <Col md={3} className="text-md-end">
            <SocialLinks />
          </Col>
        </Row>

        <hr className="my-4 opacity-25" />
        <p className="small text-body-secondary mb-0">
          © {jaar} {profile.naam} · Gebouwd met React, React Bootstrap en React Router
        </p>
      </Container>
    </footer>
  )
}

export default Footer
