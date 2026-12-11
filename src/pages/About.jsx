import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'
import AnimatedSection from '../components/AnimatedSection.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import Timeline from '../components/Timeline.jsx'
import SkillCard from '../components/SkillCard.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import profile from '../data/profile.js'
import education from '../data/education.js'
import experience from '../data/experience.js'
import skills from '../data/skills.js'
import hobbies from '../data/hobbies.js'
import asset from '../utils/asset.js'

function About() {
  usePageTitle('Over mij')

  // Zet de data om naar het formaat dat <Timeline /> verwacht
  const opleidingen = education.map((o) => ({
    titel: o.opleiding,
    subtitel: o.instelling,
    periode: o.periode,
    status: o.status,
    beschrijving: o.beschrijving,
  }))

  const werk = experience.map((w) => ({
    titel: w.functie,
    subtitel: [w.bedrijf, w.type].filter(Boolean).join(' · '),
    periode: w.periode,
    beschrijving: w.beschrijving,
    tags: w.geleerd,
  }))

  return (
    <>
      {/* ---------- Intro ---------- */}
      <Container as="section" className="py-5">
        <Row className="g-4 g-lg-5 align-items-center">
          <Col lg={7}>
            <AnimatedSection>
              <SectionTitle as="h1" label="Over mij" titel={`Hoi, ik ben ${profile.voornaam}`} />
              {profile.overMij.map((alinea) => (
                <p key={alinea} className="fs-5 text-body-secondary">
                  {alinea}
                </p>
              ))}
              {profile.cv && (
                <Button href={asset(profile.cv)} download className="mt-2">
                  <i className="bi bi-download me-2" aria-hidden="true" />
                  Download mijn cv
                </Button>
              )}
            </AnimatedSection>
          </Col>

          <Col lg={5}>
            <AnimatedSection delay={0.1}>
              <Card>
                <Card.Body>
                  <Card.Title as="h2" className="h5 mb-3">
                    In het kort
                  </Card.Title>
                  <ul className="list-unstyled mb-0 d-grid gap-3">
                    <li>
                      <i className="bi bi-person me-2 text-primary" aria-hidden="true" />
                      {profile.naam}, {profile.leeftijd} jaar
                    </li>
                    <li>
                      <i className="bi bi-mortarboard me-2 text-primary" aria-hidden="true" />
                      {profile.opleiding}
                    </li>
                    <li>
                      <i className="bi bi-geo-alt me-2 text-primary" aria-hidden="true" />
                      {profile.locatie}
                    </li>
                    {profile.beschikbaarheid && (
                      <li>
                        <i className="bi bi-search me-2 text-primary" aria-hidden="true" />
                        {profile.beschikbaarheid}
                      </li>
                    )}
                  </ul>
                </Card.Body>
              </Card>
            </AnimatedSection>
          </Col>
        </Row>
      </Container>

      {/* ---------- Opleidingen & werkervaring ---------- */}
      <section className="bg-body-tertiary py-5">
        <Container>
          <Row className="g-4 g-lg-5">
            <Col lg={6} id="opleidingen">
              <AnimatedSection>
                <SectionTitle label="Leren" titel="Opleidingen" />
                <Timeline items={opleidingen} />
              </AnimatedSection>
            </Col>
            <Col lg={6} id="werkervaring">
              <AnimatedSection delay={0.1}>
                <SectionTitle label="Werken" titel="Werkervaring" />
                <Timeline items={werk} />
              </AnimatedSection>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ---------- Vaardigheden ---------- */}
      <Container as="section" className="py-5" id="vaardigheden">
        <SectionTitle
          label="Vaardigheden"
          titel="Wat ik kan"
          tekst="Een eerlijke inschatting van mijn huidige niveau. Ik leer elke periode bij."
        />
        <Row xs={1} md={2} xl={4} className="g-4">
          {skills.map((groep, index) => (
            <Col key={groep.categorie}>
              <AnimatedSection delay={index * 0.08} className="h-100">
                <SkillCard {...groep} />
              </AnimatedSection>
            </Col>
          ))}
        </Row>
      </Container>

      {/* ---------- Hobby's ---------- */}
      <Container as="section" className="pb-5">
        <SectionTitle label="Buiten school" titel="Hobby’s & interesses" />
        <Row xs={1} md={3} className="g-4">
          {hobbies.map((hobby, index) => (
            <Col key={hobby.titel}>
              <AnimatedSection delay={index * 0.08} className="h-100">
                <Card className="h-100">
                  <Card.Body>
                    <span className="icon-circle rounded-circle bg-secondary-subtle text-secondary-emphasis d-inline-flex align-items-center justify-content-center fs-5 mb-3">
                      <i className={`bi ${hobby.icoon}`} aria-hidden="true" />
                    </span>
                    <Card.Title as="h3" className="h5">
                      {hobby.titel}
                    </Card.Title>
                    <Card.Text className="text-body-secondary">{hobby.tekst}</Card.Text>
                  </Card.Body>
                </Card>
              </AnimatedSection>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  )
}

export default About
