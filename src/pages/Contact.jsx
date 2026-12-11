import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Card from 'react-bootstrap/Card'
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
import Toast from 'react-bootstrap/Toast'
import ToastContainer from 'react-bootstrap/ToastContainer'
import AnimatedSection from '../components/AnimatedSection.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import SocialLinks from '../components/SocialLinks.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import profile from '../data/profile.js'

const onderwerpen = ['Stage', 'Bijbaan', 'Samenwerking', 'Vraag over een project', 'Anders']

/*
 * Contactpagina.
 * Het formulier gebruikt React Hook Form (https://react-hook-form.com)
 * voor validatie en foutmeldingen.
 *
 * Er is (nog) geen server die e-mail verstuurt. Daarom opent het
 * formulier bij versturen het mailprogramma van de bezoeker met
 * een kant-en-klaar bericht aan het e-mailadres uit profile.js.
 */
function Contact() {
  usePageTitle('Contact')
  const [toonMelding, setToonMelding] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { naam: '', email: '', onderwerp: 'Stage', bericht: '', akkoord: false },
  })

  const verstuur = (data) => {
    const onderwerp = encodeURIComponent(`[Portfolio] ${data.onderwerp} – ${data.naam}`)
    const tekst = encodeURIComponent(`${data.bericht}\n\n—\n${data.naam}\n${data.email}`)
    window.location.assign(`mailto:${profile.email}?subject=${onderwerp}&body=${tekst}`)

    setToonMelding(true)
    reset()
  }

  const contactInfo = [
    { icoon: 'bi-envelope', label: 'E-mail', waarde: profile.email, href: `mailto:${profile.email}` },
    { icoon: 'bi-github', label: 'GitHub', waarde: `@${profile.githubGebruikersnaam}`, href: profile.github },
    { icoon: 'bi-geo-alt', label: 'Locatie', waarde: profile.locatie },
  ].filter((item) => item.waarde)

  return (
    <Container className="py-5">
      <SectionTitle
        as="h1"
        label="Contact"
        titel="Laten we kennismaken"
        tekst="Heb je een stageplek, een vraag over een project of wil je gewoon even sparren? Stuur me een bericht."
      />

      <Row className="g-4">
        {/* ---------- Formulier ---------- */}
        <Col lg={7}>
          <AnimatedSection>
            <Card>
              <Card.Body className="p-4">
                <Form noValidate onSubmit={handleSubmit(verstuur)}>
                  <Row className="g-3">
                    <Col md={6}>
                      <Form.Group controlId="naam">
                        <Form.Label>Naam</Form.Label>
                        <Form.Control
                          placeholder="Je naam"
                          isInvalid={!!errors.naam}
                          {...register('naam', {
                            required: 'Vul je naam in',
                            minLength: { value: 2, message: 'Je naam is te kort' },
                          })}
                        />
                        <Form.Control.Feedback type="invalid">{errors.naam?.message}</Form.Control.Feedback>
                      </Form.Group>
                    </Col>

                    <Col md={6}>
                      <Form.Group controlId="email">
                        <Form.Label>E-mailadres</Form.Label>
                        <Form.Control
                          type="email"
                          placeholder="naam@bedrijf.nl"
                          isInvalid={!!errors.email}
                          {...register('email', {
                            required: 'Vul je e-mailadres in',
                            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Dit is geen geldig e-mailadres' },
                          })}
                        />
                        <Form.Control.Feedback type="invalid">{errors.email?.message}</Form.Control.Feedback>
                      </Form.Group>
                    </Col>

                    <Col xs={12}>
                      <Form.Group controlId="onderwerp">
                        <Form.Label>Onderwerp</Form.Label>
                        <Form.Select {...register('onderwerp')}>
                          {onderwerpen.map((o) => (
                            <option key={o}>{o}</option>
                          ))}
                        </Form.Select>
                      </Form.Group>
                    </Col>

                    <Col xs={12}>
                      <Form.Group controlId="bericht">
                        <Form.Label>Bericht</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={6}
                          placeholder="Waar kan ik je mee helpen?"
                          isInvalid={!!errors.bericht}
                          {...register('bericht', {
                            required: 'Schrijf een bericht',
                            minLength: { value: 20, message: 'Je bericht moet minimaal 20 tekens zijn' },
                          })}
                        />
                        <Form.Control.Feedback type="invalid">{errors.bericht?.message}</Form.Control.Feedback>
                      </Form.Group>
                    </Col>

                    <Col xs={12}>
                      <Form.Check
                        id="akkoord"
                        label="Ik snap dat dit formulier mijn eigen mailprogramma opent om het bericht te versturen."
                        isInvalid={!!errors.akkoord}
                        feedback={errors.akkoord?.message}
                        feedbackType="invalid"
                        {...register('akkoord', { required: 'Vink dit aan om verder te gaan' })}
                      />
                    </Col>

                    <Col xs={12}>
                      <Button type="submit" size="lg" disabled={isSubmitting}>
                        <i className="bi bi-send me-2" aria-hidden="true" />
                        Verstuur bericht
                      </Button>
                    </Col>
                  </Row>
                </Form>
              </Card.Body>
            </Card>
          </AnimatedSection>
        </Col>

        {/* ---------- Contactgegevens ---------- */}
        <Col lg={5}>
          <AnimatedSection delay={0.1}>
            <Card className="mb-4">
              <Card.Body className="p-4">
                <Card.Title as="h2" className="h5 mb-4">
                  Contactgegevens
                </Card.Title>
                <ul className="list-unstyled d-grid gap-3 mb-4">
                  {contactInfo.map((item) => (
                    <li key={item.label} className="d-flex align-items-center gap-3">
                      <span className="icon-circle rounded-circle bg-primary-subtle text-primary d-inline-flex align-items-center justify-content-center">
                        <i className={`bi ${item.icoon}`} aria-hidden="true" />
                      </span>
                      <span className="text-break">
                        <small className="text-body-secondary d-block">{item.label}</small>
                        {item.href ? (
                          <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                            {item.waarde}
                          </a>
                        ) : (
                          item.waarde
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
                <SocialLinks size="md" />
              </Card.Body>
            </Card>

            {profile.beschikbaarheid && (
              <Card className="bg-success-subtle">
                <Card.Body className="p-4">
                  <Card.Title as="h2" className="h5 text-success-emphasis">
                    <i className="bi bi-briefcase me-2" aria-hidden="true" />
                    Beschikbaarheid
                  </Card.Title>
                  <Card.Text className="text-success-emphasis mb-0">{profile.beschikbaarheid}.</Card.Text>
                </Card.Body>
              </Card>
            )}
          </AnimatedSection>
        </Col>
      </Row>

      {/* ---------- Melding na versturen ---------- */}
      <ToastContainer position="bottom-end" className="p-3 position-fixed">
        <Toast bg="success" show={toonMelding} onClose={() => setToonMelding(false)} delay={6000} autohide>
          <Toast.Header>
            <i className="bi bi-check-circle-fill text-success me-2" aria-hidden="true" />
            <strong className="me-auto">Bijna klaar!</strong>
          </Toast.Header>
          <Toast.Body className="text-white">
            Je mailprogramma is geopend met je bericht. Druk daar op versturen.
          </Toast.Body>
        </Toast>
      </ToastContainer>
    </Container>
  )
}

export default Contact
