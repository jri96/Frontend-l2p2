import { Link, useParams } from 'react-router'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'
import Badge from 'react-bootstrap/Badge'
import ListGroup from 'react-bootstrap/ListGroup'
import Breadcrumb from 'react-bootstrap/Breadcrumb'
import AnimatedSection from '../components/AnimatedSection.jsx'
import ProjectCover from '../components/ProjectCover.jsx'
import TechBadges from '../components/TechBadges.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import NotFound from './NotFound.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import projects from '../data/projects.js'
import asset from '../utils/asset.js'

/*
 * Detailpagina van één project.
 * De url is /projecten/:slug – met useParams() lezen we de slug uit
 * en zoeken we het juiste project op in projects.js.
 */
function ProjectDetail() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]

  usePageTitle(project?.titel ?? 'Project niet gevonden')

  if (!project) {
    return <NotFound bericht="Dit project bestaat (nog) niet." />
  }

  const vorige = projects[index - 1]
  const volgende = projects[index + 1]
  const anderen = projects.filter((p) => p.slug !== slug && p.categorie === project.categorie).slice(0, 3)

  return (
    <Container className="py-5">
      <Breadcrumb>
        <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/' }}>
          Home
        </Breadcrumb.Item>
        <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/projecten' }}>
          Projecten
        </Breadcrumb.Item>
        <Breadcrumb.Item active>{project.titel}</Breadcrumb.Item>
      </Breadcrumb>

      <Row className="g-4 g-lg-5">
        {/* ---------- Hoofdinhoud ---------- */}
        <Col lg={8}>
          <AnimatedSection>
            <div className="d-flex flex-wrap gap-2 mb-3">
              <Badge bg="primary-subtle" text="primary-emphasis">
                {project.categorie}
              </Badge>
              {project.periode && (
                <Badge bg="body-secondary" text="body">
                  {project.periode}
                </Badge>
              )}
            </div>
            <h1 className="mb-3">{project.titel}</h1>
            <p className="lead text-body-secondary mb-4">{project.samenvatting}</p>

            <ProjectCover project={project} className="rounded-4 shadow mb-5" />

            <h2 className="h4">Over het project</h2>
            {project.beschrijving.map((alinea) => (
              <p key={alinea}>{alinea}</p>
            ))}

            {project.features?.length > 0 && (
              <>
                <h2 className="h4 mt-5">Wat kan het?</h2>
                <ListGroup variant="flush" className="mb-4">
                  {project.features.map((feature) => (
                    <ListGroup.Item key={feature} className="px-0 bg-transparent">
                      <i className="bi bi-check2-circle text-success me-2" aria-hidden="true" />
                      {feature}
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </>
            )}

            {project.geleerd?.length > 0 && (
              <>
                <h2 className="h4 mt-5">Wat heb ik geleerd?</h2>
                <ListGroup variant="flush">
                  {project.geleerd.map((les) => (
                    <ListGroup.Item key={les} className="px-0 bg-transparent">
                      <i className="bi bi-lightbulb text-warning me-2" aria-hidden="true" />
                      {les}
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </>
            )}

            {project.screenshots?.length > 0 && (
              <>
                <h2 className="h4 mt-5">Screenshots</h2>
                <Row xs={1} md={2} className="g-3">
                  {project.screenshots.map((src) => (
                    <Col key={src}>
                      <img src={asset(src)} alt={`Screenshot van ${project.titel}`} className="img-fluid rounded-3 shadow-sm" />
                    </Col>
                  ))}
                </Row>
              </>
            )}
          </AnimatedSection>
        </Col>

        {/* ---------- Zijbalk ---------- */}
        <Col lg={4}>
          <Card className="sticky-lg-top" style={{ top: '6rem' }}>
            <Card.Body>
              <Card.Title as="h2" className="h5 mb-3">
                Projectinfo
              </Card.Title>

              <dl className="mb-4">
                {project.team && (
                  <>
                    <dt className="small text-body-secondary">Team</dt>
                    <dd>{project.team}</dd>
                  </>
                )}
                {project.rol && (
                  <>
                    <dt className="small text-body-secondary">Mijn rol / bijdrage</dt>
                    <dd>{project.rol}</dd>
                  </>
                )}
                {project.periode && (
                  <>
                    <dt className="small text-body-secondary">Periode</dt>
                    <dd>{project.periode}</dd>
                  </>
                )}
              </dl>

              <p className="small text-body-secondary mb-2">Technieken</p>
              <TechBadges technieken={project.technieken} />

              {(project.links?.github || project.links?.live) && (
                <div className="d-grid gap-2 mt-4">
                  {project.links.live && (
                    <Button href={project.links.live} target="_blank" rel="noreferrer">
                      <i className="bi bi-box-arrow-up-right me-2" aria-hidden="true" />
                      Bekijk live
                    </Button>
                  )}
                  {project.links.github && (
                    <Button href={project.links.github} target="_blank" rel="noreferrer" variant="outline-primary">
                      <i className="bi bi-github me-2" aria-hidden="true" />
                      Bekijk code op GitHub
                    </Button>
                  )}
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* ---------- Vorige / volgende ---------- */}
      <nav className="d-flex justify-content-between gap-3 border-top pt-4 mt-5" aria-label="Andere projecten">
        {vorige ? (
          <Link to={`/projecten/${vorige.slug}`} className="text-decoration-none">
            <small className="text-body-secondary d-block">← Vorige</small>
            {vorige.titel}
          </Link>
        ) : (
          <span />
        )}
        {volgende && (
          <Link to={`/projecten/${volgende.slug}`} className="text-decoration-none text-end">
            <small className="text-body-secondary d-block">Volgende →</small>
            {volgende.titel}
          </Link>
        )}
      </nav>

      {anderen.length > 0 && (
        <section className="mt-5">
          <h2 className="h4 mb-4">Meer {project.categorie.toLowerCase()}-projecten</h2>
          <Row xs={1} md={2} lg={3} className="g-4">
            {anderen.map((ander) => (
              <Col key={ander.slug}>
                <ProjectCard project={ander} maxBadges={3} />
              </Col>
            ))}
          </Row>
        </section>
      )}
    </Container>
  )
}

export default ProjectDetail
