import { Link } from 'react-router'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Button from 'react-bootstrap/Button'
import Badge from 'react-bootstrap/Badge'
import Card from 'react-bootstrap/Card'
import AnimatedSection from '../components/AnimatedSection.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import SocialLinks from '../components/SocialLinks.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import profile from '../data/profile.js'
import projects from '../data/projects.js'
import { highlightedSkills } from '../data/skills.js'
import education from '../data/education.js'
import experience from '../data/experience.js'

function Home() {
  usePageTitle()

  const uitgelicht = projects.filter((project) => project.uitgelicht)

  // Kleine statistieken, automatisch berekend uit de data
  const stats = [
    { getal: projects.length, label: 'projecten', icoon: 'bi-folder2-open' },
    { getal: highlightedSkills.length, label: 'technieken', icoon: 'bi-tools' },
    { getal: projects.filter((p) => p.team.startsWith('Team')).length, label: 'teamprojecten', icoon: 'bi-people' },
  ]

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero py-5">
        <Container className="py-lg-5">
          <Row className="align-items-center gy-5">
            <Col lg={7}>
              <AnimatedSection>
                {profile.beschikbaarheid && (
                  <Badge bg="success-subtle" text="success-emphasis" className="mb-3 fs-6 fw-medium text-wrap text-start lh-base">
                    <i className="bi bi-circle-fill me-2 small" aria-hidden="true" />
                    {profile.beschikbaarheid}
                  </Badge>
                )}
                <h1 className="display-4 mb-3">
                  Hoi, ik ben <span className="text-gradient">{profile.naam}</span>
                </h1>
                <p className="fs-4 fw-medium mb-2">{profile.functie}</p>
                <p className="lead text-body-secondary mb-4">{profile.tagline}</p>

                <div className="d-flex flex-wrap gap-2 mb-4">
                  <Button as={Link} to="/projecten" size="lg">
                    Bekijk mijn projecten <i className="bi bi-arrow-right ms-1" aria-hidden="true" />
                  </Button>
                  <Button as={Link} to="/contact" size="lg" variant="outline-primary">
                    Neem contact op
                  </Button>
                </div>

                <SocialLinks size="md" />
              </AnimatedSection>
            </Col>

            <Col lg={5} className="text-center">
              <AnimatedSection delay={0.15}>
                <div className="avatar rounded-circle d-inline-flex align-items-center justify-content-center text-white fw-bold shadow-lg mb-4">
                  {profile.initialen}
                </div>
                <Card className="text-start mx-auto" style={{ maxWidth: '22rem' }}>
                  <Card.Body>
                    <p className="mb-2">
                      <i className="bi bi-mortarboard me-2 text-primary" aria-hidden="true" />
                      {profile.opleiding}
                    </p>
                    <p className="mb-0">
                      <i className="bi bi-geo-alt me-2 text-primary" aria-hidden="true" />
                      {profile.locatie}
                    </p>
                  </Card.Body>
                </Card>
              </AnimatedSection>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ---------- Statistieken ---------- */}
      <Container className="py-4">
        <Row xs={1} sm={3} className="g-3">
          {stats.map((stat, index) => (
            <Col key={stat.label}>
              <AnimatedSection delay={index * 0.1}>
                <Card className="text-center">
                  <Card.Body>
                    <i className={`bi ${stat.icoon} fs-3 text-primary`} aria-hidden="true" />
                    <p className="display-6 fw-bold mb-0">{stat.getal}</p>
                    <p className="text-body-secondary mb-0">{stat.label}</p>
                  </Card.Body>
                </Card>
              </AnimatedSection>
            </Col>
          ))}
        </Row>
      </Container>

      {/* ---------- Uitgelichte projecten ---------- */}
      <Container as="section" className="py-5">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-2">
          <SectionTitle label="Werk" titel="Uitgelichte projecten" tekst="Een selectie van projecten waar ik trots op ben." />
          <Button as={Link} to="/projecten" variant="link" className="mb-4 px-0">
            Alle projecten <i className="bi bi-arrow-right" aria-hidden="true" />
          </Button>
        </div>

        <Row xs={1} md={2} xl={4} className="g-4">
          {uitgelicht.map((project, index) => (
            <Col key={project.slug}>
              <AnimatedSection delay={index * 0.08} className="h-100">
                <ProjectCard project={project} maxBadges={3} />
              </AnimatedSection>
            </Col>
          ))}
        </Row>
      </Container>

      {/* ---------- Vaardigheden ---------- */}
      <section className="bg-body-tertiary py-5">
        <Container>
          <AnimatedSection>
            <SectionTitle
              label="Vaardigheden"
              titel="Waar ik mee werk"
              tekst="Van database tot interface: dit zijn de talen, frameworks en tools die ik gebruik."
              center
            />
            <div className="d-flex flex-wrap justify-content-center gap-2 mb-4">
              {highlightedSkills.map((skill) => (
                <Badge key={skill} bg="primary-subtle" text="primary-emphasis" className="fs-6 fw-medium">
                  {skill}
                </Badge>
              ))}
            </div>
            <div className="text-center">
              <Button as={Link} to="/over-mij" variant="outline-primary">
                Meer over mijn vaardigheden
              </Button>
            </div>
          </AnimatedSection>
        </Container>
      </section>

      {/* ---------- Opleiding & werk ---------- */}
      <Container as="section" className="py-5">
        <Row className="g-4">
          <Col md={6}>
            <AnimatedSection className="h-100">
              <Card className="h-100">
                <Card.Body>
                  <i className="bi bi-mortarboard fs-2 text-primary" aria-hidden="true" />
                  <Card.Title as="h2" className="h4 mt-2">
                    Opleiding
                  </Card.Title>
                  <p className="fw-medium mb-1">{education[0].opleiding}</p>
                  <p className="text-body-secondary">
                    {[education[0].instelling, education[0].periode].filter(Boolean).join(' · ')}
                  </p>
                  <Link to="/over-mij#opleidingen">Bekijk alle opleidingen</Link>
                </Card.Body>
              </Card>
            </AnimatedSection>
          </Col>
          <Col md={6}>
            <AnimatedSection delay={0.1} className="h-100">
              <Card className="h-100">
                <Card.Body>
                  <i className="bi bi-briefcase fs-2 text-secondary" aria-hidden="true" />
                  <Card.Title as="h2" className="h4 mt-2">
                    Werkervaring
                  </Card.Title>
                  <p className="fw-medium mb-1">{experience[0].functie}</p>
                  <p className="text-body-secondary">
                    {[experience[0].bedrijf, experience[0].type, experience[0].periode].filter(Boolean).join(' · ')}
                  </p>
                  <Link to="/over-mij#werkervaring">Bekijk mijn werkervaring</Link>
                </Card.Body>
              </Card>
            </AnimatedSection>
          </Col>
        </Row>
      </Container>

      {/* ---------- Call to action ---------- */}
      <Container as="section" className="pb-3">
        <AnimatedSection>
          <Card className="bg-primary text-white text-center">
            <Card.Body className="p-4 p-lg-5">
              <h2 className="mb-3">Op zoek naar een stagiair?</h2>
              <p className="lead mb-4 opacity-75">
                Ik zoek een stageplek waar ik kan meebouwen aan echte projecten. Stuur me gerust een bericht!
              </p>
              <Button as={Link} to="/contact" variant="light" size="lg">
                Stuur een bericht
              </Button>
            </Card.Body>
          </Card>
        </AnimatedSection>
      </Container>
    </>
  )
}

export default Home
