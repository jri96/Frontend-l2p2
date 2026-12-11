import { Link, useRouteError } from 'react-router'
import Container from 'react-bootstrap/Container'
import Button from 'react-bootstrap/Button'
import usePageTitle from '../hooks/usePageTitle.js'

/*
 * 404-pagina: wordt getoond bij een onbekende url
 * of als er iets misgaat in de router.
 */
function NotFound({ bericht = 'Deze pagina bestaat niet of is verplaatst.' }) {
  usePageTitle('Pagina niet gevonden')
  const fout = useRouteError()

  return (
    <Container className="py-5 text-center">
      <p className="display-1 fw-bold text-gradient mb-0">404</p>
      <h1 className="h2 mb-3">Oeps, niets te zien hier</h1>
      <p className="text-body-secondary mb-4">{bericht}</p>
      {fout?.message && <p className="small text-danger">{fout.message}</p>}
      <div className="d-flex justify-content-center flex-wrap gap-2">
        <Button as={Link} to="/">
          Naar de homepage
        </Button>
        <Button as={Link} to="/projecten" variant="outline-primary">
          Bekijk projecten
        </Button>
      </div>
    </Container>
  )
}

export default NotFound
