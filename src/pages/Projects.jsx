import { useMemo, useState } from 'react'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Form from 'react-bootstrap/Form'
import InputGroup from 'react-bootstrap/InputGroup'
import ButtonGroup from 'react-bootstrap/ButtonGroup'
import ToggleButton from 'react-bootstrap/ToggleButton'
import Alert from 'react-bootstrap/Alert'
import AnimatedSection from '../components/AnimatedSection.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import projects, { categories } from '../data/projects.js'

const ALLE = 'Alle'

/*
 * Overzicht van alle projecten.
 * - Filteren op categorie (knoppen)
 * - Zoeken op titel, samenvatting of techniek
 */
function Projects() {
  usePageTitle('Projecten')

  const [categorie, setCategorie] = useState(ALLE)
  const [zoekterm, setZoekterm] = useState('')

  const gefilterd = useMemo(() => {
    const term = zoekterm.trim().toLowerCase()

    return projects.filter((project) => {
      const juisteCategorie = categorie === ALLE || project.categorie === categorie
      const tekst = [project.titel, project.samenvatting, ...project.technieken].join(' ').toLowerCase()
      return juisteCategorie && (!term || tekst.includes(term))
    })
  }, [categorie, zoekterm])

  return (
    <Container className="py-5">
      <SectionTitle
        as="h1"
        label="Portfolio"
        titel="Projecten"
        tekst="School- en eigen projecten. Klik op een project voor meer informatie, mijn rol en wat ik ervan geleerd heb."
      />

      {/* ---------- Filters ---------- */}
      <Row className="g-3 align-items-center mb-4">
        <Col lg={7}>
          <ButtonGroup className="flex-wrap" aria-label="Filter op categorie">
            {[ALLE, ...categories].map((naam) => (
              <ToggleButton
                key={naam}
                id={`filter-${naam}`}
                type="radio"
                name="categorie"
                value={naam}
                variant={categorie === naam ? 'primary' : 'outline-primary'}
                checked={categorie === naam}
                onChange={(e) => setCategorie(e.currentTarget.value)}
                size="sm"
                className="mb-1"
              >
                {naam}
                <span className="ms-1 opacity-75">
                  ({naam === ALLE ? projects.length : projects.filter((p) => p.categorie === naam).length})
                </span>
              </ToggleButton>
            ))}
          </ButtonGroup>
        </Col>
        <Col lg={5}>
          <InputGroup>
            <InputGroup.Text>
              <i className="bi bi-search" aria-hidden="true" />
            </InputGroup.Text>
            <Form.Control
              type="search"
              placeholder="Zoek op naam of techniek, bijv. Laravel"
              value={zoekterm}
              onChange={(e) => setZoekterm(e.target.value)}
              aria-label="Zoek projecten"
            />
          </InputGroup>
        </Col>
      </Row>

      {/* ---------- Resultaten ---------- */}
      {gefilterd.length === 0 ? (
        <Alert variant="secondary">
          Geen projecten gevonden voor <strong>“{zoekterm}”</strong>. Probeer een andere zoekterm of categorie.
        </Alert>
      ) : (
        <Row xs={1} md={2} lg={3} className="g-4">
          {gefilterd.map((project, index) => (
            <Col key={project.slug}>
              <AnimatedSection delay={(index % 3) * 0.08} className="h-100">
                <ProjectCard project={project} />
              </AnimatedSection>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  )
}

export default Projects
